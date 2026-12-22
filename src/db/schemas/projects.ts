import * as t from 'drizzle-orm/pg-core';

import { timestamps } from '@/db/utils/helper';

export const projects = t.snakeCase.table('projects', {
  id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
  title: t.varchar({ length: 256 }).notNull(),
  description: t.text().notNull(),
  repoURL: t.text('repo_url'),
  demoURL: t.text('demo_url'),
  ...timestamps,
});
