import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '#experimental:0.5.1-beta:3',
  releaseNotes: {
    en_US:
      'Add support for SV2, this release is experimental please use it with caution.',
    es_ES:
      'Se ha añadido compatibilidad con SV2. Esta versión es experimental, así que úsala con precaución.',
    de_DE:
      'SV2 wird jetzt unterstützt. Diese Version ist experimentell. Verwenden Sie sie bitte mit Vorsicht.',
    pl_PL:
      'Dodano obsługę SV2. Ta wersja jest eksperymentalna. Zachowaj ostrożność podczas jej używania.',
    fr_FR:
      'Cette version prend désormais en charge SV2. Elle est expérimentale, utilisez-la avec prudence.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
    other: {
      ['*']: {
        up: async () => {},
        down: async () => {},
      },
    },
  },
})
