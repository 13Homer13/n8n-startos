import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangelogUrl =
  'https://github.com/n8n-io/n8n/blob/n8n%403.5.8/CHANGELOG.md'

export const current = VersionInfo.of({
  version: '3.5.8:0',
  releaseNotes: {
    en_US: `Updated n8n to 3.5.8.

- Wait node resume output no longer includes the headers used for built-in authentication.
- The verified Brave Search community node installs again.
- Security fixes for cron expressions and Markdown rendering in the editor.

[Upstream changelog](${upstreamChangelogUrl})`,
    es_ES: `n8n actualizado a 3.5.8.

- La salida de reanudación del nodo Wait ya no incluye las cabeceras usadas por la autenticación integrada.
- El nodo comunitario verificado Brave Search vuelve a instalarse.
- Correcciones de seguridad en las expresiones cron y en la representación de Markdown del editor.

[Registro de cambios de n8n](${upstreamChangelogUrl})`,
    de_DE: `n8n auf 3.5.8 aktualisiert.

- Die Fortsetzungsausgabe des Wait-Knotens enthält nicht mehr die Header der integrierten Authentifizierung.
- Der verifizierte Community-Knoten Brave Search lässt sich wieder installieren.
- Sicherheitskorrekturen für Cron-Ausdrücke und die Markdown-Darstellung im Editor.

[Änderungsprotokoll von n8n](${upstreamChangelogUrl})`,
    pl_PL: `Zaktualizowano n8n do wersji 3.5.8.

- Dane wyjściowe wznowienia węzła Wait nie zawierają już nagłówków używanych przez wbudowane uwierzytelnianie.
- Zweryfikowany węzeł społecznościowy Brave Search znów się instaluje.
- Poprawki bezpieczeństwa dotyczące wyrażeń cron i renderowania Markdown w edytorze.

[Lista zmian w n8n](${upstreamChangelogUrl})`,
    fr_FR: `n8n mis à jour vers la version 3.5.8.

- La sortie de reprise du nœud Wait n’inclut plus les en-têtes utilisés par l’authentification intégrée.
- Le nœud communautaire vérifié Brave Search s’installe de nouveau.
- Correctifs de sécurité pour les expressions cron et le rendu Markdown dans l’éditeur.

[Historique des changements de n8n](${upstreamChangelogUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
