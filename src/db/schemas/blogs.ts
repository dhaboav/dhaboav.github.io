import * as t from 'drizzle-orm/pg-core';

import { timestamps } from '@/db/utils/helper';

import { tags } from './tags';

export const blogs = t.snakeCase.table('blogs', {
  id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
  tagId: t
    .integer()
    .references(() => tags.id)
    .notNull(),

  title: t.varchar({ length: 256 }).notNull(),
  description: t.varchar({ length: 256 }).notNull(),
  content: t.text(),
  ...timestamps,
});
