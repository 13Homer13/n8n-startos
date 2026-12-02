import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { configJson } from '../fileModels/config.json'

export const v_3_4_1_0 = VersionInfo.of({
  version: '3.4.1:0',
  releaseNotes: {
    en_US: `Updated n8n to 3.4.1, the first stable release of n8n 3.

**Before you update**

- Open **Settings → Migration report** in n8n to see which workflows need changes for version 3.
- This update cannot be rolled back to n8n 2.

**Breaking changes**

- n8n has deprecated the **Chat** section and removes it in n8n 4. It stays on after this update; turn it off with the **Disable Chat** action.
- Code nodes can no longer call \`$evaluateExpression()\`. Evaluate the expression in a node field instead.
- The Execute Sub-workflow node no longer loads sub-workflows from a local file or a URL. Save the sub-workflow in n8n, or paste its JSON into the node.

**Fixes and features**

- Stopping a workflow also stops the sub-workflows it is waiting on.
- Many fixes to AI agents, the MCP server trigger, and the Email (IMAP), Snowflake, Splunk, Nextcloud and Microsoft SQL nodes.

[Breaking changes](https://github.com/n8n-io/n8n/blob/n8n%403.4.1/packages/cli/BREAKING-CHANGES.md) · [Full release notes](https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.1)`,
    es_ES: `n8n actualizado a 3.4.1, la primera versión estable de n8n 3.

**Antes de actualizar**

- Abra **Settings → Migration report** en n8n para ver qué flujos de trabajo necesitan cambios para la versión 3.
- Esta actualización no se puede revertir a n8n 2.

**Cambios incompatibles**

- n8n ha declarado obsoleta la sección **Chat** y la elimina en n8n 4. Sigue activada tras esta actualización; desactívela con la acción **Desactivar Chat**.
- Los nodos Code ya no pueden llamar a \`$evaluateExpression()\`. Evalúe la expresión en un campo del nodo.
- El nodo Execute Sub-workflow ya no carga subflujos desde un archivo local ni desde una URL. Guarde el subflujo en n8n o pegue su JSON en el nodo.

**Correcciones y novedades**

- Detener un flujo de trabajo también detiene los subflujos que está esperando.
- Muchas correcciones en agentes de IA, el disparador del servidor MCP y los nodos Email (IMAP), Snowflake, Splunk, Nextcloud y Microsoft SQL.

[Cambios incompatibles](https://github.com/n8n-io/n8n/blob/n8n%403.4.1/packages/cli/BREAKING-CHANGES.md) · [Notas completas de la versión](https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.1)`,
    de_DE: `n8n auf 3.4.1 aktualisiert, die erste stabile Version von n8n 3.

**Vor dem Update**

- Öffnen Sie in n8n **Settings → Migration report**, um zu sehen, welche Workflows für Version 3 angepasst werden müssen.
- Dieses Update lässt sich nicht auf n8n 2 zurücksetzen.

**Inkompatible Änderungen**

- n8n hat den Bereich **Chat** als veraltet markiert und entfernt ihn in n8n 4. Nach diesem Update bleibt er eingeschaltet; schalten Sie ihn mit der Aktion **Chat deaktivieren** aus.
- Code-Knoten können \`$evaluateExpression()\` nicht mehr aufrufen. Werten Sie den Ausdruck stattdessen in einem Knotenfeld aus.
- Der Knoten Execute Sub-workflow lädt keine Sub-Workflows mehr aus einer lokalen Datei oder einer URL. Speichern Sie den Sub-Workflow in n8n oder fügen Sie sein JSON in den Knoten ein.

**Fehlerbehebungen und Neuerungen**

- Das Stoppen eines Workflows stoppt auch die Sub-Workflows, auf die er wartet.
- Viele Korrekturen an KI-Agenten, am MCP-Server-Trigger und an den Knoten Email (IMAP), Snowflake, Splunk, Nextcloud und Microsoft SQL.

[Inkompatible Änderungen](https://github.com/n8n-io/n8n/blob/n8n%403.4.1/packages/cli/BREAKING-CHANGES.md) · [Vollständige Versionshinweise](https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.1)`,
    pl_PL: `Zaktualizowano n8n do wersji 3.4.1, pierwszego stabilnego wydania n8n 3.

**Przed aktualizacją**

- Otwórz w n8n **Settings → Migration report**, aby zobaczyć, które przepływy pracy wymagają zmian dla wersji 3.
- Tej aktualizacji nie można cofnąć do n8n 2.

**Zmiany niezgodne wstecz**

- n8n oznaczył sekcję **Chat** jako przestarzałą i usuwa ją w n8n 4. Po tej aktualizacji pozostaje włączona; wyłącz ją akcją **Wyłącz Chat**.
- Węzły Code nie mogą już wywoływać \`$evaluateExpression()\`. Oblicz wyrażenie w polu węzła.
- Węzeł Execute Sub-workflow nie wczytuje już podprzepływów z pliku lokalnego ani z adresu URL. Zapisz podprzepływ w n8n lub wklej jego JSON do węzła.

**Poprawki i nowości**

- Zatrzymanie przepływu pracy zatrzymuje też podprzepływy, na które czeka.
- Wiele poprawek agentów AI, wyzwalacza serwera MCP oraz węzłów Email (IMAP), Snowflake, Splunk, Nextcloud i Microsoft SQL.

[Zmiany niezgodne wstecz](https://github.com/n8n-io/n8n/blob/n8n%403.4.1/packages/cli/BREAKING-CHANGES.md) · [Pełne informacje o wydaniu](https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.1)`,
    fr_FR: `n8n mis à jour vers 3.4.1, la première version stable de n8n 3.

**Avant la mise à jour**

- Ouvrez **Settings → Migration report** dans n8n pour voir quels workflows doivent être modifiés pour la version 3.
- Cette mise à jour ne peut pas être annulée pour revenir à n8n 2.

**Changements incompatibles**

- n8n a déprécié la section **Chat** et la supprime dans n8n 4. Elle reste activée après cette mise à jour ; désactivez-la avec l'action **Désactiver le Chat**.
- Les nœuds Code ne peuvent plus appeler \`$evaluateExpression()\`. Évaluez l’expression dans un champ du nœud.
- Le nœud Execute Sub-workflow ne charge plus de sous-workflows depuis un fichier local ou une URL. Enregistrez le sous-workflow dans n8n ou collez son JSON dans le nœud.

**Corrections et nouveautés**

- Arrêter un workflow arrête aussi les sous-workflows qu’il attend.
- De nombreuses corrections des agents IA, du déclencheur de serveur MCP et des nœuds Email (IMAP), Snowflake, Splunk, Nextcloud et Microsoft SQL.

[Changements incompatibles](https://github.com/n8n-io/n8n/blob/n8n%403.4.1/packages/cli/BREAKING-CHANGES.md) · [Notes de version complètes](https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.1)`,
  },
  migrations: {
    up: async ({ effects }) => {
      await configJson.merge(effects, { chatHub: true })
    },
    down: IMPOSSIBLE,
  },
})
