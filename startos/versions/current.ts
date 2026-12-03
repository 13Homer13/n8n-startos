import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.4.3:0',
  releaseNotes: {
    en_US:
      "Updated n8n to 3.4.3. Fixed target URL validation for outgoing requests covered by n8n's optional SSRF protection. Full notes: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.3",
    es_ES:
      'n8n actualizado a 3.4.3. Se corrigió la validación de las URL de destino de las solicitudes salientes cubiertas por la protección opcional de n8n contra SSRF. Notas completas: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.3',
    de_DE:
      'n8n auf 3.4.3 aktualisiert. Die Prüfung der Ziel-URL wurde für ausgehende Anfragen korrigiert, die unter den optionalen SSRF-Schutz von n8n fallen. Vollständige Hinweise: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.3',
    pl_PL:
      'Zaktualizowano n8n do wersji 3.4.3. Poprawiono sprawdzanie docelowych adresów URL żądań wychodzących objętych opcjonalną ochroną n8n przed SSRF. Pełne informacje: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.3',
    fr_FR:
      'n8n mis à jour vers 3.4.3. Correction de la validation des URL de destination pour les requêtes sortantes couvertes par la protection facultative de n8n contre les attaques SSRF. Notes complètes : https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.3',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
