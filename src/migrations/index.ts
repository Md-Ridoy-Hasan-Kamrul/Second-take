import * as migration_20261206_033213_initial from './20261206_033213_initial';

export const migrations = [
  {
    up: migration_20261206_033213_initial.up,
    down: migration_20261206_033213_initial.down,
    name: '20261206_033213_initial'
  },
];
