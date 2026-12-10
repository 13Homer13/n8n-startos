import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangelogUrl =
  'https://github.com/n8n-io/n8n/blob/n8n%403.5.6/CHANGELOG.md'

export const current = VersionInfo.of({
  version: '3.5.6:0',
  releaseNotes: {
    en_US:
      'Updated n8n to 3.5.6, a maintenance release with updated runtime components. The AI Assistant shows its prompt suggestions again in the n8n Chat views. Full notes: ' +
      upstreamChangelogUrl,
    es_ES:
      'n8n actualizado a 3.5.6, una versión de mantenimiento con componentes de ejecución actualizados. El asistente de IA vuelve a mostrar sus sugerencias de instrucciones en las vistas de n8n Chat. Notas completas: ' +
      upstreamChangelogUrl,
    de_DE:
      'n8n auf 3.5.6 aktualisiert, eine Wartungsversion mit aktualisierten Laufzeitkomponenten. Der KI-Assistent zeigt in den n8n-Chat-Ansichten wieder seine Prompt-Vorschläge an. Vollständige Hinweise: ' +
      upstreamChangelogUrl,
    pl_PL:
      'Zaktualizowano n8n do wersji 3.5.6 – wydania serwisowego ze zaktualizowanymi komponentami środowiska uruchomieniowego. Asystent AI ponownie wyświetla sugestie promptów w widokach n8n Chat. Pełne informacje: ' +
      upstreamChangelogUrl,
    fr_FR:
      "n8n mis à jour vers 3.5.6, une version de maintenance avec des composants d'exécution mis à jour. L'assistant IA affiche de nouveau ses suggestions de prompts dans les vues n8n Chat. Notes complètes : " +
      upstreamChangelogUrl,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
