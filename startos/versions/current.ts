import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.5:1',
  releaseNotes: {
    en_US:
      'Added the **Connect Model Servers** action. It connects n8n to Strata, llama.cpp, vLLM, or Ollama on the same server and creates the n8n credential for you, with no address or API key to type.',
    es_ES:
      'Se ha añadido la acción **Conectar servidores de modelos**. Conecta n8n a Strata, llama.cpp, vLLM u Ollama en el mismo servidor y crea la credencial de n8n por ti, sin escribir ninguna dirección ni clave de API.',
    de_DE:
      'Neue Aktion **Modellserver verbinden**. Sie verbindet n8n mit Strata, llama.cpp, vLLM oder Ollama auf demselben Server und legt die n8n-Zugangsdaten für Sie an, ohne dass Sie eine Adresse oder einen API-Schlüssel eingeben müssen.',
    pl_PL:
      'Dodano akcję **Połącz serwery modeli**. Łączy ona n8n ze Strata, llama.cpp, vLLM lub Ollama na tym samym serwerze i tworzy poświadczenie n8n bez wpisywania adresu ani klucza API.',
    fr_FR:
      'Ajout de l’action **Connecter des serveurs de modèles**. Elle connecte n8n à Strata, llama.cpp, vLLM ou Ollama sur le même serveur et crée l’identifiant n8n pour vous, sans adresse ni clé API à saisir.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
