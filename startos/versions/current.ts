import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.4.4:0',
  releaseNotes: {
    en_US:
      'Updated n8n to 3.4.4. Fixes the AI workflow builder blocking existing credentials and unchanged nodes, and Azure Cosmos DB items whose IDs contain special characters. The editor now evaluates expressions with QuickJS by default. Full notes: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4',
    es_ES:
      'n8n actualizado a 3.4.4. Se corrige que el creador de flujos de trabajo con IA bloqueara credenciales existentes y nodos sin cambios, así como los elementos de Azure Cosmos DB cuyos ID contienen caracteres especiales. El editor ahora evalúa las expresiones con QuickJS de forma predeterminada. Notas completas: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4',
    de_DE:
      'n8n auf 3.4.4 aktualisiert. Behebt, dass der KI-Workflow-Builder vorhandene Zugangsdaten und unveränderte Knoten blockierte, sowie Azure-Cosmos-DB-Elemente, deren IDs Sonderzeichen enthalten. Der Editor wertet Ausdrücke jetzt standardmäßig mit QuickJS aus. Vollständige Hinweise: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4',
    pl_PL:
      'Zaktualizowano n8n do wersji 3.4.4. Naprawiono blokowanie istniejących poświadczeń i niezmienionych węzłów przez kreator przepływów pracy AI oraz obsługę elementów Azure Cosmos DB, których identyfikatory zawierają znaki specjalne. Edytor domyślnie oblicza teraz wyrażenia za pomocą QuickJS. Pełne informacje: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4',
    fr_FR:
      "n8n mis à jour vers 3.4.4. Corrige le blocage des identifiants existants et des nœuds inchangés par le générateur de flux de travail IA, ainsi que les éléments Azure Cosmos DB dont les identifiants contiennent des caractères spéciaux. L'éditeur évalue désormais les expressions avec QuickJS par défaut. Notes complètes : https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
