import { T } from '@start9labs/start-sdk'
import {
  bridgeAddress,
  credentialName,
  forgetMount,
  KNOWN_BACKENDS,
  KnownBackend,
  readPublicApiKey,
  searxngUrl,
} from './backends'

const credentialData = (
  b: KnownBackend,
  address: string,
  key: string | null,
) => {
  switch (b.credentialType) {
    case 'ollamaApi':
      return { baseUrl: `http://${address}`, apiKey: '' }
    case 'searXngApi':
      return { apiUrl: searxngUrl(address, key) }
    case 'openAiApi':
      return {
        apiKey: key ?? '',
        organizationId: '',
        url: `http://${address}/v1`,
        header: false,
      }
  }
}

/**
 * What the oneshot should do to the credentials this package owns: import one
 * per connected server that can be reached, remove those of servers that are
 * not connected. A connected server with no address, or without a key it needs,
 * is in neither list, so a credential it already has survives, along with how
 * the user shared it.
 */
export async function planCredentialSync(
  effects: T.Effects,
  connected: readonly string[],
) {
  const remove: { id: string; type: string }[] = []
  const upsert: { id: string; name: string; type: string; data: object }[] = []
  for (const b of KNOWN_BACKENDS) {
    if (!connected.includes(b.id)) {
      forgetMount(b)
      remove.push({ id: b.credentialId, type: b.credentialType })
      continue
    }
    const address = await bridgeAddress(effects, b, 'const')
    if (!address) {
      forgetMount(b)
      continue
    }
    const key =
      b.keySource !== 'none'
        ? await readPublicApiKey(effects, b, address, 'const')
        : null
    if (b.keySource === 'public' && !key) continue
    upsert.push({
      id: b.credentialId,
      name: credentialName(b),
      type: b.credentialType,
      data: credentialData(b, address, key),
    })
  }
  return JSON.stringify({ remove, upsert })
}

/** Carries the sync plan, keys included, to {@link SYNC_SCRIPT}. */
export const SYNC_ENV = 'STARTOS_CREDENTIAL_SYNC'

// Runs in the n8n container before n8n starts. n8n's own import command does
// the encryption; it has no delete command, so removal goes through SQLite.
// The plan holds API keys: it goes to the import as a file in the container's
// /tmp, which is on no volume. (Not /dev/stdin: Node gives a child a socket,
// which cannot be opened by path.) It never fails, since n8n must start
// whatever happens here; whatever was missed is retried on the next start.
export const SYNC_SCRIPT = `
const fs = require('fs'), os = require('os'), path = require('path')
const { spawnSync } = require('child_process')
const { remove, upsert } = JSON.parse(process.env.${SYNC_ENV})
delete process.env.${SYNC_ENV}

const attempt = (what, fn) => {
  try { fn() } catch (e) { console.error('Local services: could not ' + what + ': ' + e.message) }
}

const dbFile = process.env.DB_SQLITE_DATABASE
if (remove.length && fs.existsSync(dbFile)) attempt('remove old credentials', () => {
  const { DatabaseSync } = require('node:sqlite')
  const db = new DatabaseSync(dbFile)
  try {
    db.exec('PRAGMA busy_timeout=8000; PRAGMA foreign_keys=ON')
    const del = db.prepare('DELETE FROM credentials_entity WHERE id = ? AND type = ?')
    for (const { id, type } of remove) del.run(id, type)
  } finally { db.close() }
})

if (upsert.length) attempt('import credentials', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sync-'))
  try {
    const file = path.join(dir, 'credentials.json')
    fs.writeFileSync(file, JSON.stringify(upsert), { mode: 0o600 })
    const res = spawnSync('n8n', ['import:credentials', '--input=' + file], {
      stdio: ['ignore', 'inherit', 'inherit'],
      timeout: 600000,
      killSignal: 'SIGKILL',
    })
    if (res.error) throw res.error
    if (res.status !== 0) throw new Error('n8n import:credentials exited with ' + (res.status ?? res.signal))
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})
`
