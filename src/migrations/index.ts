import * as migration_20261219_020807_initial from './20261219_020807_initial';
import * as migration_20261219_024031_media_storage_fields from './20261219_024031_media_storage_fields';
import * as migration_20261219_041456_phase02_content_model from './20261219_041456_phase02_content_model';
import * as migration_20261219_041546_phase02_seed_taxonomy from './20261219_041546_phase02_seed_taxonomy';

export const migrations = [
  {
    up: migration_20261219_020807_initial.up,
    down: migration_20261219_020807_initial.down,
    name: '20261219_020807_initial',
  },
  {
    up: migration_20261219_024031_media_storage_fields.up,
    down: migration_20261219_024031_media_storage_fields.down,
    name: '20261219_024031_media_storage_fields',
  },
  {
    up: migration_20261219_041456_phase02_content_model.up,
    down: migration_20261219_041456_phase02_content_model.down,
    name: '20261219_041456_phase02_content_model',
  },
  {
    up: migration_20261219_041546_phase02_seed_taxonomy.up,
    down: migration_20261219_041546_phase02_seed_taxonomy.down,
    name: '20261219_041546_phase02_seed_taxonomy'
  },
];
