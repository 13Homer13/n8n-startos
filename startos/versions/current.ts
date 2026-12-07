import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.4.5:0',
  releaseNotes: {
    en_US:
      'Updated n8n to 3.4.5. "Always Output Data" now counts only the outputs a node declares. Lazy isolate acquisition, native expression evaluation and the compile cache are now on by default. Full notes: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.5',
    es_ES:
      'n8n actualizado a 3.4.5. «Always Output Data» ahora cuenta solo las salidas que declara un nodo. La adquisición diferida de aislamientos, la evaluación nativa de expresiones y la caché de compilación ahora están activadas de forma predeterminada. Notas completas: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.5',
    de_DE:
      'n8n auf 3.4.5 aktualisiert. „Always Output Data“ zählt jetzt nur die Ausgänge, die ein Knoten deklariert. Verzögerte Isolate-Zuweisung, native Ausdrucksauswertung und der Kompilierungs-Cache sind jetzt standardmäßig aktiviert. Vollständige Hinweise: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.5',
    pl_PL:
      'Zaktualizowano n8n do wersji 3.4.5. Opcja „Always Output Data” uwzględnia teraz tylko wyjścia zadeklarowane przez węzeł. Leniwe pozyskiwanie izolatów, natywne obliczanie wyrażeń i pamięć podręczna kompilacji są teraz domyślnie włączone. Pełne informacje: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.5',
    fr_FR:
      "n8n mis à jour vers 3.4.5. « Always Output Data » ne compte désormais que les sorties déclarées par un nœud. L'acquisition différée des isolats, l'évaluation native des expressions et le cache de compilation sont désormais activés par défaut. Notes complètes : https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.5",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
