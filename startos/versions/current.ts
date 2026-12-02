import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.4.2:0',
  releaseNotes: {
    en_US:
      'Updated n8n to 3.4.2. Workflows pulled from source control can no longer keep a looser execution-data redaction setting than the instance requires. Full notes: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.2',
    es_ES:
      'n8n actualizado a 3.4.2. Los flujos de trabajo obtenidos del control de versiones ya no pueden conservar una configuración de ocultación de datos de ejecución menos estricta que la exigida por la instancia. Notas completas: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.2',
    de_DE:
      'n8n auf 3.4.2 aktualisiert. Aus der Versionsverwaltung gezogene Workflows können keine lockerere Schwärzung von Ausführungsdaten mehr behalten, als die Instanz vorschreibt. Vollständige Hinweise: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.2',
    pl_PL:
      'Zaktualizowano n8n do wersji 3.4.2. Przepływy pracy pobrane z kontroli wersji nie mogą już zachować łagodniejszego ukrywania danych wykonania, niż wymaga instancja. Pełne informacje: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.2',
    fr_FR:
      "n8n mis à jour vers 3.4.2. Les workflows récupérés depuis le contrôle de version ne peuvent plus conserver un masquage des données d'exécution moins strict que celui exigé par l'instance. Notes complètes : https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.2",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
