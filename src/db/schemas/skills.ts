import * as t from 'drizzle-orm/pg-core';

import { categories } from './categories';

export const skills = t.snakeCase.table('skills', {
  id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
  name: t.varchar({ length: 120 }).notNull().unique(),
  categoryId: t
    .integer()
    .references(() => categories.id)
    .notNull(),
});
