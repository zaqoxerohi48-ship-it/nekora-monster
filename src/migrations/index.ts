import * as migration_20261224_111743_initial from './20261224_111743_initial'

export const migrations = [
  {
    up: migration_20261224_111743_initial.up,
    down: migration_20261224_111743_initial.down,
    name: '20261224_111743_initial'
  }
]
