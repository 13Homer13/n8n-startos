import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.5:1',
  releaseNotes: {
    en_US:
      'Added the **Connect Local Services** action. It connects n8n to Strata, llama.cpp, vLLM, Ollama, or SearXNG (web search) on the same server and creates the n8n credential for you, with no address or API key to type.',
    es_ES:
      'Se ha añadido la acción **Conectar servicios locales**. Conecta n8n a Strata, llama.cpp, vLLM, Ollama o SearXNG (búsqueda web) en el mismo servidor y crea la credencial de n8n por ti, sin escribir ninguna dirección ni clave de API.',
    de_DE:
      'Neue Aktion **Lokale Dienste verbinden**. Sie verbindet n8n mit Strata, llama.cpp, vLLM, Ollama oder SearXNG (Websuche) auf demselben Server und legt die n8n-Zugangsdaten für Sie an, ohne dass Sie eine Adresse oder einen API-Schlüssel eingeben müssen.',
    pl_PL:
      'Dodano akcję **Połącz usługi lokalne**. Łączy ona n8n ze Strata, llama.cpp, vLLM, Ollama lub SearXNG (wyszukiwanie w sieci) na tym samym serwerze i tworzy poświadczenie n8n bez wpisywania adresu ani klucza API.',
    fr_FR:
      'Ajout de l’action **Connecter des services locaux**. Elle connecte n8n à Strata, llama.cpp, vLLM, Ollama ou SearXNG (recherche web) sur le même serveur et crée l’identifiant n8n pour vous, sans adresse ni clé API à saisir.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
