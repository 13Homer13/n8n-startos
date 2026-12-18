import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangelogUrl =
  'https://github.com/n8n-io/n8n/blob/n8n%403.6.8/CHANGELOG.md'

export const current = VersionInfo.of({
  version: '3.6.8:0',
  releaseNotes: {
    en_US: `Updated n8n to 3.6.8. Fixes stuck Postgres connections, scheduler delays between runs, binary data in waiting sub-workflows, and Formstack Trigger webhook registration. [Upstream changelog](${upstreamChangelogUrl})`,
    es_ES: `n8n actualizado a 3.6.8. Corrige conexiones de Postgres bloqueadas, retrasos del programador entre ejecuciones, los datos binarios en subflujos en espera y el registro de webhooks del disparador de Formstack. [Registro de cambios de n8n](${upstreamChangelogUrl})`,
    de_DE: `n8n auf 3.6.8 aktualisiert. Behebt hängende Postgres-Verbindungen, Verzögerungen des Schedulers zwischen Ausführungen, Binärdaten in wartenden Sub-Workflows und die Webhook-Registrierung des Formstack-Triggers. [Änderungsprotokoll von n8n](${upstreamChangelogUrl})`,
    pl_PL: `Zaktualizowano n8n do wersji 3.6.8. Naprawia zablokowane połączenia z Postgres, opóźnienia harmonogramu między uruchomieniami, dane binarne w oczekujących podprzepływach oraz rejestrację webhooków wyzwalacza Formstack. [Lista zmian w n8n](${upstreamChangelogUrl})`,
    fr_FR: `n8n mis à jour vers la version 3.6.8. Corrige les connexions Postgres bloquées, les délais du planificateur entre les exécutions, les données binaires des sous-workflows en attente et l'enregistrement des webhooks du déclencheur Formstack. [Historique des changements de n8n](${upstreamChangelogUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
