import * as migration_20261219_020807_initial from './20261219_020807_initial';
import * as migration_20261219_024031_media_storage_fields from './20261219_024031_media_storage_fields';

export const migrations = [
  {
    up: migration_20261219_020807_initial.up,
    down: migration_20261219_020807_initial.down,
    name: '20261219_020807_initial',
  },
  {
    up: migration_20261219_024031_media_storage_fields.up,
    down: migration_20261219_024031_media_storage_fields.down,
    name: '20261219_024031_media_storage_fields'
  },
];
