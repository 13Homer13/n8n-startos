import * as fs from 'node:fs/promises'
import { FileHelper, T, z } from '@start9labs/start-sdk'
import {
  apiKeyHostId as llamaCppHostId,
  apiPort as llamaCppPort,
} from 'llama-cpp-startos/startos/utils'
import {
  apiHostId as ollamaHostId,
  port as ollamaPort,
} from 'ollama-startos/startos/utils'
import {
  apiHostId as strataHostId,
  apiPort as strataPort,
} from 'strata-startos/startos/utils'
import {
  apiHostId as vllmHostId,
  apiPort as vllmPort,
} from 'vllm-startos/startos/utils'
import { sdk } from './sdk'

type ReadMode = 'const' | 'once'

/** A model server the Connect Model Servers action can give n8n. */
export type KnownBackend = {
  /** StartOS package id */
  id: string
  title: string
  icon: string
  /** The dependency's host id and the internal port of the binding we dial. */
  hostId: string
  internalPort: number
  /** Lowest version whose bridge address and key work the way we use them. */
  versionRange: string
  /**
   * `public`: requires the API key it publishes at
   * `<id>:public/credentials.json`. `none`: takes no key.
   */
  keySource: 'public' | 'none'
  /**
   * Id of the n8n credential this package owns. Workflows refer to credentials
   * by id, so changing one breaks every workflow that uses it.
   */
  credentialId: string
  credentialType: 'openAiApi' | 'ollamaApi'
}

export const KNOWN_BACKENDS: readonly KnownBackend[] = [
  {
    id: 'strata',
    title: 'Strata',
    icon: 'https://raw.githubusercontent.com/Start9-Community/strata-startos/master/icon.svg',
    hostId: strataHostId,
    internalPort: strataPort,
    versionRange: '>=0.2.13:0',
    keySource: 'public',
    credentialId: 'startosStrata',
    credentialType: 'openAiApi',
  },
  {
    id: 'llama-cpp',
    title: 'llama.cpp',
    icon: 'https://raw.githubusercontent.com/Start9Labs/llama-cpp-startos/master/icon.png',
    hostId: llamaCppHostId,
    internalPort: llamaCppPort,
    // First release with the Bearer-gated API host and a published key.
    versionRange: '>=11960:1',
    keySource: 'public',
    credentialId: 'startosLlamaCpp',
    credentialType: 'openAiApi',
  },
  {
    id: 'vllm',
    title: 'vLLM',
    icon: 'https://raw.githubusercontent.com/Start9Labs/vllm-startos/master/icon.svg',
    hostId: vllmHostId,
    internalPort: vllmPort,
    versionRange: '>=0.23.1-rc.0:13',
    keySource: 'public',
    credentialId: 'startosVllm',
    credentialType: 'openAiApi',
  },
  {
    id: 'ollama',
    title: 'Ollama',
    icon: 'https://raw.githubusercontent.com/Start9Labs/ollama-startos/master/icon.svg',
    hostId: ollamaHostId,
    internalPort: ollamaPort,
    versionRange: '>=0.31.2:2',
    keySource: 'none',
    credentialId: 'startosOllama',
    credentialType: 'ollamaApi',
  },
]

export const credentialName = (b: KnownBackend) => `${b.title} (StartOS)`

/** The installed known backends, in registry order. */
export async function detectInstalled(
  effects: T.Effects,
): Promise<KnownBackend[]> {
  const installed = new Set(await effects.getInstalledPackages())
  return KNOWN_BACKENDS.filter((b) => installed.has(b.id))
}

/** `<ip>:<port>` on the service bridge, or null while it isn't installed. */
export const bridgeAddress = (
  effects: T.Effects,
  b: KnownBackend,
  mode: ReadMode,
): Promise<string | null> =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId: b.id,
      hostId: b.hostId,
      internalPort: b.internalPort,
      ssl: false,
    })
    [mode]()

// The bridge address each backend's `public` volume was mounted for. Mounting
// again would pull the file out from under main's watcher, but a reinstall
// replaces the volume, so it has to be mounted again then.
const mountedFor = new Map<string, string>()

export const forgetMount = (b: KnownBackend) => mountedFor.delete(b.id)

/**
 * The API key a backend publishes, or null if there is none to read. Mounted
 * under the `startos` volume, which is not backed up.
 */
export async function readPublicApiKey(
  effects: T.Effects,
  b: KnownBackend,
  address: string,
  mode: ReadMode,
): Promise<string | null> {
  const publishes = await sdk
    .getServiceManifest(
      effects,
      b.id,
      (m) => m?.volumes.includes('public') ?? false,
    )
    [mode]()
  if (!publishes) {
    forgetMount(b)
    return null
  }
  try {
    const location = sdk.volumes.startos.subpath(`${b.id}-public`)
    if (mountedFor.get(b.id) !== address) {
      await fs.mkdir(location, { recursive: true })
      await sdk.mount(effects, {
        location,
        target: {
          packageId: b.id,
          volumeId: 'public',
          subpath: null,
          readonly: true,
          idmap: [],
        },
      })
      mountedFor.set(b.id, address)
    }
    const read = FileHelper.json(
      `${location}/credentials.json`,
      z.looseObject({ apiKey: z.string().catch('') }),
    ).read((c) => c.apiKey)
    return (
      (await (mode === 'const' ? read.const(effects) : read.once())) || null
    )
  } catch {
    return null
  }
}

/** The ids of the models a backend serves right now. */
export async function discoverModels(
  address: string,
  key: string | null,
): Promise<string[]> {
  const res = await fetch(`http://${address}/v1/models`, {
    headers: key ? { Authorization: `Bearer ${key}` } : {},
    signal: AbortSignal.timeout(10_000),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const body = (await res.json()) as { data?: unknown }
  const rows = Array.isArray(body.data) ? body.data : []
  // Strata lists each alias as a copy of its model.
  return rows
    .filter((r) => typeof r?.id === 'string' && !r.alias_of)
    .map((r) => r.id)
}
