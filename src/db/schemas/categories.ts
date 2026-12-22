import * as t from 'drizzle-orm/pg-core';

export const categories = t.snakeCase.table('categories', {
  id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
  name: t.varchar({ length: 120 }).notNull().unique(),
});
