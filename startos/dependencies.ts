import { T } from '@start9labs/start-sdk'
import { KNOWN_BACKENDS } from './backends'
import { configJson } from './fileModels/config.json'
import { sdk } from './sdk'

const description = (title: string): T.LocaleString => ({
  en_US: `Optional: local models through ${title}. Connect it with the Connect Model Servers action.`,
  es_ES: `Opcional: modelos locales a través de ${title}. Conéctalo con la acción Conectar servidores de modelos.`,
  de_DE: `Optional: lokale Modelle über ${title}. Verbinden Sie es mit der Aktion „Modellserver verbinden“.`,
  pl_PL: `Opcjonalnie: lokalne modele przez ${title}. Połącz akcją Połącz serwery modeli.`,
  fr_FR: `Optionnel : des modèles locaux via ${title}. Connectez-le avec l’action Connecter des serveurs de modèles.`,
})

// Each model server is a dependency only while Connect Model Servers has it
// connected.
const backend = <const Id extends string>(id: Id) => {
  const b = KNOWN_BACKENDS.find((k) => k.id === id)!
  return sdk.Dependency.optional(id, {
    description: description(b.title),
    metadata: { title: b.title, icon: b.icon },
    versionRange: b.versionRange,
    kind: 'running',
    healthChecks: ['primary'],
    enabled: async ({ effects }) =>
      !!(await configJson
        .read((c) => c.modelServers.includes(id))
        .const(effects)),
  })
}

export const dependencies = sdk.Dependencies.of()
  .addDependency(backend('strata'))
  .addDependency(backend('llama-cpp'))
  .addDependency(backend('vllm'))
  .addDependency(backend('ollama'))
