import * as migration_20261224_111743_initial from './20261224_111743_initial'
import * as migration_20261224_163200_catalog from './20261224_163200_catalog'
import * as migration_20261226_100418_inline_translations from './20261226_100418_inline_translations'

export const migrations = [
  {
    up: migration_20261224_111743_initial.up,
    down: migration_20261224_111743_initial.down,
    name: '20261224_111743_initial'
  },
  {
    up: migration_20261224_163200_catalog.up,
    down: migration_20261224_163200_catalog.down,
    name: '20261224_163200_catalog'
  },
  {
    up: migration_20261226_100418_inline_translations.up,
    down: migration_20261226_100418_inline_translations.down,
    name: '20261226_100418_inline_translations'
  }
]
