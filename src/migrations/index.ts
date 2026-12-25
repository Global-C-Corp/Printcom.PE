import * as migration_20261219_020807_initial from './20261219_020807_initial';
import * as migration_20261219_024031_media_storage_fields from './20261219_024031_media_storage_fields';
import * as migration_20261219_041456_phase02_content_model from './20261219_041456_phase02_content_model';
import * as migration_20261219_041546_phase02_seed_taxonomy from './20261219_041546_phase02_seed_taxonomy';
import * as migration_20261219_151943_phase03_frontend from './20261219_151943_phase03_frontend';
import * as migration_20261219_174349_phase04_readiness from './20261219_174349_phase04_readiness';
import * as migration_20261220_155553_phase05_legal_pages from './20261220_155553_phase05_legal_pages';
import * as migration_20261222_215729_phase05_goodies_products from './20261222_215729_phase05_goodies_products';
import * as migration_20261222_234952_phase05_rfq_items from './20261222_234952_phase05_rfq_items';
import * as migration_20261223_023146_phase05_product_v51 from './20261223_023146_phase05_product_v51';
import * as migration_20261223_152530_phase05_related_products from './20261223_152530_phase05_related_products';
import * as migration_20261223_181120_phase05_taxonomy_v2 from './20261223_181120_phase05_taxonomy_v2';
import * as migration_20261223_181439_phase05_taxonomy_v2_data from './20261223_181439_phase05_taxonomy_v2_data';
import * as migration_20261223_224448_phase05_campaign_visuals from './20261223_224448_phase05_campaign_visuals';
import * as migration_20261223_230501_phase05_media_rights_note from './20261223_230501_phase05_media_rights_note';
import * as migration_20261225_162820_phase05_rfq_qualification from './20261225_162820_phase05_rfq_qualification';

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
    name: '20261219_041546_phase02_seed_taxonomy',
  },
  {
    up: migration_20261219_151943_phase03_frontend.up,
    down: migration_20261219_151943_phase03_frontend.down,
    name: '20261219_151943_phase03_frontend',
  },
  {
    up: migration_20261219_174349_phase04_readiness.up,
    down: migration_20261219_174349_phase04_readiness.down,
    name: '20261219_174349_phase04_readiness',
  },
  {
    up: migration_20261220_155553_phase05_legal_pages.up,
    down: migration_20261220_155553_phase05_legal_pages.down,
    name: '20261220_155553_phase05_legal_pages',
  },
  {
    up: migration_20261222_215729_phase05_goodies_products.up,
    down: migration_20261222_215729_phase05_goodies_products.down,
    name: '20261222_215729_phase05_goodies_products',
  },
  {
    up: migration_20261222_234952_phase05_rfq_items.up,
    down: migration_20261222_234952_phase05_rfq_items.down,
    name: '20261222_234952_phase05_rfq_items',
  },
  {
    up: migration_20261223_023146_phase05_product_v51.up,
    down: migration_20261223_023146_phase05_product_v51.down,
    name: '20261223_023146_phase05_product_v51',
  },
  {
    up: migration_20261223_152530_phase05_related_products.up,
    down: migration_20261223_152530_phase05_related_products.down,
    name: '20261223_152530_phase05_related_products',
  },
  {
    up: migration_20261223_181120_phase05_taxonomy_v2.up,
    down: migration_20261223_181120_phase05_taxonomy_v2.down,
    name: '20261223_181120_phase05_taxonomy_v2',
  },
  {
    up: migration_20261223_181439_phase05_taxonomy_v2_data.up,
    down: migration_20261223_181439_phase05_taxonomy_v2_data.down,
    name: '20261223_181439_phase05_taxonomy_v2_data',
  },
  {
    up: migration_20261223_224448_phase05_campaign_visuals.up,
    down: migration_20261223_224448_phase05_campaign_visuals.down,
    name: '20261223_224448_phase05_campaign_visuals',
  },
  {
    up: migration_20261223_230501_phase05_media_rights_note.up,
    down: migration_20261223_230501_phase05_media_rights_note.down,
    name: '20261223_230501_phase05_media_rights_note',
  },
  {
    up: migration_20261225_162820_phase05_rfq_qualification.up,
    down: migration_20261225_162820_phase05_rfq_qualification.down,
    name: '20261225_162820_phase05_rfq_qualification'
  },
];
