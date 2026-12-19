import * as migration_20261219_020807_initial from './20261219_020807_initial';

export const migrations = [
  {
    up: migration_20261219_020807_initial.up,
    down: migration_20261219_020807_initial.down,
    name: '20261219_020807_initial'
  },
];
