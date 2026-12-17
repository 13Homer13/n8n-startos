import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangelogUrl =
  'https://github.com/n8n-io/n8n/blob/n8n%403.6.6/CHANGELOG.md'

export const current = VersionInfo.of({
  version: '3.6.6:0',
  releaseNotes: {
    en_US: `Updated n8n to 3.6.6. Users who can share credentials can now reveal executions that used a since-deleted credential. [Upstream changelog](${upstreamChangelogUrl})`,
    es_ES: `n8n actualizado a 3.6.6. Los usuarios que pueden compartir credenciales ahora pueden mostrar las ejecuciones que usaron una credencial ya eliminada. [Registro de cambios de n8n](${upstreamChangelogUrl})`,
    de_DE: `n8n auf 3.6.6 aktualisiert. Benutzer, die Zugangsdaten teilen dürfen, können jetzt Ausführungen anzeigen, die inzwischen gelöschte Zugangsdaten verwendet haben. [Änderungsprotokoll von n8n](${upstreamChangelogUrl})`,
    pl_PL: `Zaktualizowano n8n do wersji 3.6.6. Użytkownicy, którzy mogą udostępniać dane uwierzytelniające, mogą teraz wyświetlać wykonania korzystające z usuniętych już danych uwierzytelniających. [Lista zmian w n8n](${upstreamChangelogUrl})`,
    fr_FR: `n8n mis à jour vers la version 3.6.6. Les utilisateurs autorisés à partager des identifiants peuvent désormais afficher les exécutions ayant utilisé un identifiant depuis supprimé. [Historique des changements de n8n](${upstreamChangelogUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
