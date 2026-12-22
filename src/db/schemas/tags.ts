import * as t from 'drizzle-orm/pg-core';

export const tags = t.snakeCase.table('tags', {
  id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
  name: t.varchar({ length: 120 }).notNull().unique(),
});
