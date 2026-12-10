import {
  bridgeAddress,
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

const connectedIds = async () =>
  (await configJson.read((c) => c.modelServers).once()) ?? []

const inputSpec = InputSpec.of({
  servers: Value.dynamicMultiselect(async ({ effects }) => {
    const installed = await detectInstalled(effects)
    const connected = await connectedIds()
    return {
      name: i18n('Model servers'),
      description: installed.length
        ? i18n(
            'Model servers installed on this server. Checking one adds its credential to n8n; unchecking one removes it. A server must be running, with a model ready, when you connect it.',
          )
        : i18n(
            'No supported model server is installed. Install Strata, llama.cpp, vLLM, or Ollama first.',
          ),
      values: Object.fromEntries(installed.map((b) => [b.id, b.title])),
      // Every default must be one of the values.
      default: installed
        .map((b) => b.id)
        .filter((id) => connected.includes(id)),
    }
  }),
})

export const connectModelServers = sdk.Action.withInput(
  'connect-model-servers',

  {
    name: i18n('Connect Model Servers'),
    description: i18n(
      'Let n8n use the models served by Strata, llama.cpp, vLLM, or Ollama on this server, with no address or API key to type.',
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
        b.keySource === 'public'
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
      const models = await discoverModels(address, key).catch(() => {
        throw new Error(
          i18n(
            '${title} is not reachable. Start it, wait until it is ready, then run this again.',
            { title },
          ),
        )
      })
      if (!models.length) {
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
        description:
          b.credentialType === 'ollamaApi'
            ? 'Ollama Chat Model'
            : 'OpenAI Chat Model',
        value: models.join(', '),
        masked: false,
        copyable: false,
        qr: false,
        launchable: false,
      })
    }

    await configJson.merge(effects, {
      modelServers: chosen.map((b) => b.id),
    })

    if (!results.length) {
      return {
        version: '1' as const,
        title: i18n('Model Servers Disconnected'),
        message: i18n('n8n no longer uses a model server on this server.'),
        result: null,
      }
    }
    return {
      version: '1' as const,
      title: i18n('Model Servers Connected'),
      message: i18n(
        'n8n applies this when it next starts; if it is running, it restarts now. Then add the model node shown for each server to a workflow and select its credential.',
      ),
      result: { type: 'group' as const, value: results },
    }
  },
)
