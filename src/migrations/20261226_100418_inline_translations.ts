import { type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    LOCK TABLE products, _products_v, series, media, products_gallery, _products_v_version_gallery,
      products_specifications, _products_v_version_specifications, products_locales, _products_v_locales,
      products_gallery_locales, _products_v_version_gallery_locales, products_specifications_locales,
      _products_v_version_specifications_locales, series_locales, media_locales IN ACCESS EXCLUSIVE MODE;

    ALTER TABLE products
      ADD COLUMN title varchar,
      ADD COLUMN material varchar,
      ADD COLUMN short_description varchar,
      ADD COLUMN description jsonb,
      ADD COLUMN ro_title varchar,
      ADD COLUMN ro_short_description varchar,
      ADD COLUMN ro_description jsonb,
      ADD COLUMN ro_material varchar,
      ADD COLUMN en_title varchar,
      ADD COLUMN en_short_description varchar,
      ADD COLUMN en_description jsonb,
      ADD COLUMN en_material varchar;

    UPDATE products AS dest SET
      title = src.title, short_description = src.short_description, description = src.description, material = src.material
    FROM products_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ru';
    UPDATE products AS dest SET
      ro_title = src.title, ro_short_description = src.short_description, ro_description = src.description, ro_material = src.material
    FROM products_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ro';
    UPDATE products AS dest SET
      en_title = src.title, en_short_description = src.short_description, en_description = src.description, en_material = src.material
    FROM products_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'en';

    ALTER TABLE _products_v
      ADD COLUMN version_title varchar,
      ADD COLUMN version_material varchar,
      ADD COLUMN version_short_description varchar,
      ADD COLUMN version_description jsonb,
      ADD COLUMN version_ro_title varchar,
      ADD COLUMN version_ro_short_description varchar,
      ADD COLUMN version_ro_description jsonb,
      ADD COLUMN version_ro_material varchar,
      ADD COLUMN version_en_title varchar,
      ADD COLUMN version_en_short_description varchar,
      ADD COLUMN version_en_description jsonb,
      ADD COLUMN version_en_material varchar;

    UPDATE _products_v AS dest SET
      version_title = src.version_title, version_short_description = src.version_short_description, version_description = src.version_description, version_material = src.version_material
    FROM _products_v_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ru';
    UPDATE _products_v AS dest SET
      version_ro_title = src.version_title, version_ro_short_description = src.version_short_description, version_ro_description = src.version_description, version_ro_material = src.version_material
    FROM _products_v_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ro';
    UPDATE _products_v AS dest SET
      version_en_title = src.version_title, version_en_short_description = src.version_short_description, version_en_description = src.version_description, version_en_material = src.version_material
    FROM _products_v_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'en';

    ALTER TABLE series
      ADD COLUMN title varchar,
      ADD COLUMN description varchar,
      ADD COLUMN ro_title varchar,
      ADD COLUMN ro_description varchar,
      ADD COLUMN en_title varchar,
      ADD COLUMN en_description varchar;

    UPDATE series AS dest SET
      title = src.title, description = src.description
    FROM series_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ru';
    UPDATE series AS dest SET
      ro_title = src.title, ro_description = src.description
    FROM series_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ro';
    UPDATE series AS dest SET
      en_title = src.title, en_description = src.description
    FROM series_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'en';

    ALTER TABLE media
      ADD COLUMN alt varchar,
      ADD COLUMN ro_alt varchar,
      ADD COLUMN en_alt varchar;

    UPDATE media AS dest SET
      alt = src.alt
    FROM media_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ru';
    UPDATE media AS dest SET
      ro_alt = src.alt
    FROM media_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ro';
    UPDATE media AS dest SET
      en_alt = src.alt
    FROM media_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'en';

    ALTER TABLE products_gallery
      ADD COLUMN caption varchar,
      ADD COLUMN ro_caption varchar,
      ADD COLUMN en_caption varchar;

    UPDATE products_gallery AS dest SET
      caption = src.caption
    FROM products_gallery_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ru';
    UPDATE products_gallery AS dest SET
      ro_caption = src.caption
    FROM products_gallery_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ro';
    UPDATE products_gallery AS dest SET
      en_caption = src.caption
    FROM products_gallery_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'en';

    ALTER TABLE _products_v_version_gallery
      ADD COLUMN caption varchar,
      ADD COLUMN ro_caption varchar,
      ADD COLUMN en_caption varchar;

    UPDATE _products_v_version_gallery AS dest SET
      caption = src.caption
    FROM _products_v_version_gallery_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ru';
    UPDATE _products_v_version_gallery AS dest SET
      ro_caption = src.caption
    FROM _products_v_version_gallery_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ro';
    UPDATE _products_v_version_gallery AS dest SET
      en_caption = src.caption
    FROM _products_v_version_gallery_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'en';

    ALTER TABLE products_specifications
      ADD COLUMN label varchar,
      ADD COLUMN value varchar,
      ADD COLUMN ro_label varchar,
      ADD COLUMN ro_value varchar,
      ADD COLUMN en_label varchar,
      ADD COLUMN en_value varchar;

    UPDATE products_specifications AS dest SET
      label = src.label, value = src.value
    FROM products_specifications_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ru';
    UPDATE products_specifications AS dest SET
      ro_label = src.label, ro_value = src.value
    FROM products_specifications_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ro';
    UPDATE products_specifications AS dest SET
      en_label = src.label, en_value = src.value
    FROM products_specifications_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'en';

    ALTER TABLE _products_v_version_specifications
      ADD COLUMN label varchar,
      ADD COLUMN value varchar,
      ADD COLUMN ro_label varchar,
      ADD COLUMN ro_value varchar,
      ADD COLUMN en_label varchar,
      ADD COLUMN en_value varchar;

    UPDATE _products_v_version_specifications AS dest SET
      label = src.label, value = src.value
    FROM _products_v_version_specifications_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ru';
    UPDATE _products_v_version_specifications AS dest SET
      ro_label = src.label, ro_value = src.value
    FROM _products_v_version_specifications_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'ro';
    UPDATE _products_v_version_specifications AS dest SET
      en_label = src.label, en_value = src.value
    FROM _products_v_version_specifications_locales AS src WHERE src._parent_id = dest.id AND src._locale = 'en';

    ALTER TABLE series ALTER COLUMN title SET NOT NULL;
  `)
}

export async function down(): Promise<void> {
  throw new Error('Restore a pre-migration backup to roll back inline translations without losing edits.')
}
