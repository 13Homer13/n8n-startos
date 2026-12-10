import { T } from '@start9labs/start-sdk'
import { KNOWN_BACKENDS } from './backends'
import { configJson } from './fileModels/config.json'
import { sdk } from './sdk'

const modelServer = (title: string): T.LocaleString => ({
  en_US: `Optional: local models through ${title}. Connect it with the Connect Local Services action.`,
  es_ES: `Opcional: modelos locales a través de ${title}. Conéctalo con la acción Conectar servicios locales.`,
  de_DE: `Optional: lokale Modelle über ${title}. Verbinden Sie es mit der Aktion „Lokale Dienste verbinden“.`,
  pl_PL: `Opcjonalnie: lokalne modele przez ${title}. Połącz akcją Połącz usługi lokalne.`,
  fr_FR: `Optionnel : des modèles locaux via ${title}. Connectez-le avec l’action Connecter des services locaux.`,
})

const webSearch: T.LocaleString = {
  en_US:
    'Optional: web search. Connect it with the Connect Local Services action.',
  es_ES:
    'Opcional: búsqueda web. Conéctalo con la acción Conectar servicios locales.',
  de_DE:
    'Optional: Websuche. Verbinden Sie es mit der Aktion „Lokale Dienste verbinden“.',
  pl_PL:
    'Opcjonalnie: wyszukiwanie w sieci. Połącz akcją Połącz usługi lokalne.',
  fr_FR:
    'Optionnel : recherche web. Connectez-le avec l’action Connecter des services locaux.',
}

// Each service is a dependency only while Connect Local Services has it
// connected.
const backend = <const Id extends string>(id: Id) => {
  const b = KNOWN_BACKENDS.find((k) => k.id === id)!
  return sdk.Dependency.optional(id, {
    description:
      b.credentialType === 'searXngApi' ? webSearch : modelServer(b.title),
    metadata: { title: b.title, icon: b.icon },
    versionRange: b.versionRange,
    kind: 'running',
    healthChecks: [b.healthCheck],
    enabled: async ({ effects }) =>
      !!(await configJson
        .read((c) => c.connectedServices.includes(id))
        .const(effects)),
  })
}

export const dependencies = sdk.Dependencies.of()
  .addDependency(backend('strata'))
  .addDependency(backend('llama-cpp'))
  .addDependency(backend('vllm'))
  .addDependency(backend('ollama'))
  .addDependency(backend('searxng'))
