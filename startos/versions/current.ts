import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.4.3:0',
  releaseNotes: {
    en_US:
      'Updated n8n to 3.4.3. Outgoing requests are now checked against the address they actually resolve to before they are sent. Full notes: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.3',
    es_ES:
      'n8n actualizado a 3.4.3. Las solicitudes salientes ahora se comprueban contra la dirección a la que realmente se resuelven antes de enviarse. Notas completas: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.3',
    de_DE:
      'n8n auf 3.4.3 aktualisiert. Ausgehende Anfragen werden jetzt vor dem Senden anhand der Adresse geprüft, zu der sie tatsächlich aufgelöst werden. Vollständige Hinweise: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.3',
    pl_PL:
      'Zaktualizowano n8n do wersji 3.4.3. Żądania wychodzące są teraz sprawdzane pod kątem adresu, na który faktycznie się rozwiązują, zanim zostaną wysłane. Pełne informacje: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.3',
    fr_FR:
      "n8n mis à jour vers 3.4.3. Les requêtes sortantes sont désormais vérifiées par rapport à l'adresse vers laquelle elles se résolvent réellement avant leur envoi. Notes complètes : https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.3",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
