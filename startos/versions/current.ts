import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.49.9:0',
  releaseNotes: {
    en_US: `Updated n8n to 2.49.9. Credentials whose OAuth2 refresh token is rejected now ask you to reconnect, AI nodes stop retrying errors from the model provider that cannot succeed, evaluations store each test case's outputs correctly, and expressions load faster. [Full release notes](https://github.com/n8n-io/n8n/releases/tag/n8n%402.49.9)`,
    es_ES: `n8n actualizado a 2.49.9. Las credenciales cuyo token de actualización OAuth2 es rechazado ahora piden volver a conectarse, los nodos de IA dejan de reintentar errores del proveedor del modelo que no pueden resolverse, las evaluaciones guardan correctamente las salidas de cada caso de prueba y las expresiones cargan más rápido. [Notas completas de la versión](https://github.com/n8n-io/n8n/releases/tag/n8n%402.49.9)`,
    de_DE: `n8n auf 2.49.9 aktualisiert. Zugangsdaten, deren OAuth2-Refresh-Token abgelehnt wird, fordern jetzt zur erneuten Verbindung auf, KI-Knoten wiederholen keine aussichtslosen Fehler des Modellanbieters mehr, Evaluierungen speichern die Ausgaben jedes Testfalls korrekt, und Ausdrücke laden schneller. [Vollständige Versionshinweise](https://github.com/n8n-io/n8n/releases/tag/n8n%402.49.9)`,
    pl_PL: `Zaktualizowano n8n do wersji 2.49.9. Poświadczenia, których token odświeżania OAuth2 zostanie odrzucony, proszą teraz o ponowne połączenie, węzły AI nie ponawiają już błędów dostawcy modelu, których nie da się naprawić ponowieniem, ewaluacje poprawnie zapisują wyniki każdego przypadku testowego, a wyrażenia ładują się szybciej. [Pełne informacje o wydaniu](https://github.com/n8n-io/n8n/releases/tag/n8n%402.49.9)`,
    fr_FR: `n8n mis à jour vers 2.49.9. Les identifiants dont le jeton d’actualisation OAuth2 est refusé demandent désormais une reconnexion, les nœuds d’IA cessent de relancer les erreurs du fournisseur de modèle qui ne peuvent pas aboutir, les évaluations enregistrent correctement les sorties de chaque cas de test, et les expressions se chargent plus vite. [Notes de version complètes](https://github.com/n8n-io/n8n/releases/tag/n8n%402.49.9)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
