import {
  bridgeAddress,
  checkSearxng,
  credentialName,
  detectInstalled,
  discoverModels,
  KNOWN_BACKENDS,
  readPublicApiKey,
} from '../backends'
import { configJson } from '../fileModels/config.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

const nodeNames = {
  openAiApi: 'OpenAI Chat Model',
  ollamaApi: 'Ollama Chat Model',
  searXngApi: 'SearXNG',
}

const connectedIds = async () =>
  (await configJson.read((c) => c.connectedServices).once()) ?? []

const inputSpec = InputSpec.of({
  servers: Value.dynamicMultiselect(async ({ effects }) => {
    const installed = await detectInstalled(effects)
    const connected = await connectedIds()
    return {
      name: i18n('Services'),
      description: installed.length
        ? i18n(
            'Supported services installed on this server. Checking one adds its credential to n8n; unchecking one removes it. A service must be running when you connect it, and a model server needs a model ready.',
          )
        : i18n(
            'No supported service is installed. Install Strata, llama.cpp, vLLM, Ollama, or SearXNG first.',
          ),
      values: Object.fromEntries(
        installed.map((b) => [
          b.id,
          b.credentialType === 'searXngApi'
            ? i18n('${title} (web search)', { title: b.title })
            : i18n('${title} (AI model)', { title: b.title }),
        ]),
      ),
      // Every default must be one of the values.
      default: installed
        .map((b) => b.id)
        .filter((id) => connected.includes(id)),
    }
  }),
})

export const connectLocalServices = sdk.Action.withInput(
  'connect-local-services',

  {
    name: i18n('Connect Local Services'),
    description: i18n(
      'Let n8n use Strata, llama.cpp, vLLM, Ollama, or SearXNG on this server, with no address or API key to type.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  inputSpec,

  async ({ effects }) => {
    const connected = await connectedIds()
    return {
      servers: (await detectInstalled(effects))
        .map((b) => b.id)
        .filter((id) => connected.includes(id)),
    }
  },

  async ({ effects, input }) => {
    const chosen = KNOWN_BACKENDS.filter((b) => input.servers.includes(b.id))
    const results = []
    for (const b of chosen) {
      const title = b.title
      const address = await bridgeAddress(effects, b, 'once')
      if (!address) {
        throw new Error(i18n('${title} is not installed.', { title }))
      }
      const key =
        b.keySource !== 'none'
          ? await readPublicApiKey(effects, b, address, 'once')
          : null
      if (b.keySource === 'public' && !key) {
        throw new Error(
          i18n(
            '${title} has not published its API key yet. Start it, run its API Key action if it has one, then run this again.',
            { title },
          ),
        )
      }
      const isSearch = b.credentialType === 'searXngApi'
      const models = await (
        isSearch
          ? checkSearxng(address, key).then(() => [])
          : discoverModels(address, key)
      ).catch(() => {
        throw new Error(
          i18n(
            '${title} is not reachable. Start it, wait until it is ready, then run this again.',
            { title },
          ),
        )
      })
      if (!isSearch && !models.length) {
        throw new Error(
          i18n(
            '${title} is not serving a model yet. Set one up in ${title}, then run this again.',
            { title },
          ),
        )
      }
      results.push({
        type: 'single' as const,
        name: credentialName(b),
        // The name of the n8n node that uses it.
        description: nodeNames[b.credentialType],
        value: isSearch ? i18n('Web search') : models.join(', '),
        masked: false,
        copyable: false,
        qr: false,
        launchable: false,
      })
    }

    await configJson.merge(effects, {
      connectedServices: chosen.map((b) => b.id),
    })

    if (!results.length) {
      return {
        version: '1' as const,
        title: i18n('Services Disconnected'),
        message: i18n('n8n no longer uses a service on this server.'),
        result: null,
      }
    }
    return {
      version: '1' as const,
      title: i18n('Services Connected'),
      message: i18n(
        'n8n applies this when it next starts; if it is running, it restarts now. Then add the node shown for each service to a workflow and select its credential.',
      ),
      result: { type: 'group' as const, value: results },
    }
  },
)
