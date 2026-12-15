import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangelogUrl =
  'https://github.com/n8n-io/n8n/blob/n8n%403.6.4/CHANGELOG.md'

export const current = VersionInfo.of({
  version: '3.6.4:0',
  releaseNotes: {
    en_US: `Updated n8n to 3.6.4.

**Features**

- A curated skills catalog, with import of skills from GitHub.
- Expressions run on n8n's faster engine by default, in workflows and in the editor.
- Nextcloud node: Create From Text, File Update and Search operations.
- MySQL node: bulk insert with LOAD DATA.
- Microsoft Teams Trigger node: message filters.
- The executions sidebar shows when each workflow last ran in production.

**Security**

- API key expiration dates are validated, and signing in again is required after MFA is turned on or off.
- OAuth2 token responses that report an error are rejected.

[Upstream changelog](${upstreamChangelogUrl})`,
    es_ES: `n8n actualizado a 3.6.4.

**Funciones**

- Un catálogo seleccionado de skills, con importación de skills desde GitHub.
- Las expresiones se ejecutan por defecto con el motor más rápido de n8n, en los flujos de trabajo y en el editor.
- Nodo Nextcloud: operaciones Create From Text, File Update y Search.
- Nodo MySQL: inserción masiva con LOAD DATA.
- Nodo Microsoft Teams Trigger: filtros de mensajes.
- La barra lateral de ejecuciones muestra cuándo se ejecutó cada flujo por última vez en producción.

**Seguridad**

- Se validan las fechas de caducidad de las claves de API, y hay que volver a iniciar sesión tras activar o desactivar la MFA.
- Se rechazan las respuestas de token OAuth2 que informan de un error.

[Registro de cambios de n8n](${upstreamChangelogUrl})`,
    de_DE: `n8n auf 3.6.4 aktualisiert.

**Funktionen**

- Ein kuratierter Skills-Katalog mit Import von Skills aus GitHub.
- Ausdrücke laufen standardmäßig mit der schnelleren Engine von n8n, in Workflows und im Editor.
- Nextcloud-Knoten: Operationen Create From Text, File Update und Search.
- MySQL-Knoten: Masseneinfügen mit LOAD DATA.
- Microsoft-Teams-Trigger-Knoten: Nachrichtenfilter.
- Die Ausführungsleiste zeigt, wann jeder Workflow zuletzt in Produktion lief.

**Sicherheit**

- Ablaufdaten von API-Schlüsseln werden geprüft, und nach dem Ein- oder Ausschalten der MFA ist eine erneute Anmeldung nötig.
- OAuth2-Token-Antworten, die einen Fehler melden, werden abgelehnt.

[Änderungsprotokoll von n8n](${upstreamChangelogUrl})`,
    pl_PL: `Zaktualizowano n8n do wersji 3.6.4.

**Funkcje**

- Wyselekcjonowany katalog skills z importem skills z GitHub.
- Wyrażenia domyślnie działają na szybszym silniku n8n, w przepływach pracy i w edytorze.
- Węzeł Nextcloud: operacje Create From Text, File Update i Search.
- Węzeł MySQL: masowe wstawianie przez LOAD DATA.
- Węzeł Microsoft Teams Trigger: filtry wiadomości.
- Panel wykonań pokazuje, kiedy każdy przepływ pracy ostatnio działał produkcyjnie.

**Bezpieczeństwo**

- Daty wygaśnięcia kluczy API są sprawdzane, a po włączeniu lub wyłączeniu MFA trzeba zalogować się ponownie.
- Odpowiedzi tokenów OAuth2 zgłaszające błąd są odrzucane.

[Lista zmian w n8n](${upstreamChangelogUrl})`,
    fr_FR: `n8n mis à jour vers la version 3.6.4.

**Fonctionnalités**

- Un catalogue de skills sélectionnés, avec import de skills depuis GitHub.
- Les expressions s’exécutent par défaut avec le moteur plus rapide de n8n, dans les workflows et dans l’éditeur.
- Nœud Nextcloud : opérations Create From Text, File Update et Search.
- Nœud MySQL : insertion en masse avec LOAD DATA.
- Nœud Microsoft Teams Trigger : filtres de messages.
- La barre latérale des exécutions indique quand chaque workflow s’est exécuté pour la dernière fois en production.

**Sécurité**

- Les dates d’expiration des clés d’API sont vérifiées, et une nouvelle connexion est requise après l’activation ou la désactivation de la MFA.
- Les réponses de jeton OAuth2 signalant une erreur sont rejetées.

[Historique des changements de n8n](${upstreamChangelogUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
