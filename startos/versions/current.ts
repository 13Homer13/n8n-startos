import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangelogUrl =
  'https://github.com/n8n-io/n8n/blob/n8n%403.6.5/CHANGELOG.md'

export const current = VersionInfo.of({
  version: '3.6.5:0',
  releaseNotes: {
    en_US: `Updated n8n to 3.6.5. Fixes text jumping out of place when you start editing an inline text field in the editor. [Upstream changelog](${upstreamChangelogUrl})`,
    es_ES: `n8n actualizado a 3.6.5. Corrige que el texto se desplace al empezar a editar un campo de texto en línea en el editor. [Registro de cambios de n8n](${upstreamChangelogUrl})`,
    de_DE: `n8n auf 3.6.5 aktualisiert. Behebt, dass Text beim Bearbeiten eines Inline-Textfelds im Editor verrutscht. [Änderungsprotokoll von n8n](${upstreamChangelogUrl})`,
    pl_PL: `Zaktualizowano n8n do wersji 3.6.5. Naprawia przesuwanie się tekstu po rozpoczęciu edycji pola tekstowego w edytorze. [Lista zmian w n8n](${upstreamChangelogUrl})`,
    fr_FR: `n8n mis à jour vers la version 3.6.5. Corrige le déplacement du texte au début de la modification d’un champ de texte en ligne dans l’éditeur. [Historique des changements de n8n](${upstreamChangelogUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
