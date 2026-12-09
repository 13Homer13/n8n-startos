import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.5:0',
  releaseNotes: {
    en_US:
      'Updated n8n to 3.5.5. Agents gain human review of tool approvals and guardrails, custom MCP servers get a tool editor with AI and fixed input modes, and there is a new Custom Model Endpoint node. Postgres can list schemas and tables, and MySQL table operations take a database. Stopping a waiting workflow now also stops its sub-workflows. Full notes: https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.5',
    es_ES:
      'n8n actualizado a 3.5.5. Los agentes incorporan revisión humana de las aprobaciones de herramientas y salvaguardas, los servidores MCP personalizados tienen un editor de herramientas con modos de entrada por IA y fijos, y hay un nuevo nodo Custom Model Endpoint. Postgres puede listar esquemas y tablas, y las operaciones de tabla de MySQL aceptan una base de datos. Detener un flujo de trabajo en espera ahora también detiene sus subflujos. Notas completas: https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.5',
    de_DE:
      'n8n auf 3.5.5 aktualisiert. Agenten erhalten eine menschliche Prüfung von Tool-Freigaben und Schutzregeln, eigene MCP-Server bekommen einen Tool-Editor mit KI- und festen Eingabemodi, und es gibt einen neuen Custom-Model-Endpoint-Knoten. Postgres kann Schemas und Tabellen auflisten, und MySQL-Tabellenoperationen akzeptieren eine Datenbank. Das Stoppen eines wartenden Workflows stoppt jetzt auch seine Unter-Workflows. Vollständige Hinweise: https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.5',
    pl_PL:
      'Zaktualizowano n8n do wersji 3.5.5. Agenci zyskują ręczną weryfikację zatwierdzeń narzędzi i zabezpieczeń, własne serwery MCP otrzymują edytor narzędzi z trybami wejścia AI i stałym, pojawił się też nowy węzeł Custom Model Endpoint. Postgres potrafi wyświetlać schematy i tabele, a operacje na tabelach MySQL przyjmują bazę danych. Zatrzymanie oczekującego przepływu pracy zatrzymuje teraz także jego podprzepływy. Pełne informacje: https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.5',
    fr_FR:
      "n8n mis à jour vers 3.5.5. Les agents bénéficient d'une validation humaine des approbations d'outils et des garde-fous, les serveurs MCP personnalisés disposent d'un éditeur d'outils avec des modes d'entrée IA et fixes, et un nouveau nœud Custom Model Endpoint fait son apparition. Postgres peut lister les schémas et les tables, et les opérations de table MySQL acceptent une base de données. Arrêter un workflow en attente arrête désormais aussi ses sous-workflows. Notes complètes : https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.5",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
