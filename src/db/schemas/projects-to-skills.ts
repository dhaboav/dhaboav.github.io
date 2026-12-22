import * as t from 'drizzle-orm/pg-core';

import { projects } from './projects';
import { skills } from './skills';

export const projectsToSkills = t.snakeCase.table(
  'projects_to_skills',
  {
    projectId: t
      .integer()
      .notNull()
      .references(() => projects.id, { onDelete: 'cascade' }),

    skillId: t
      .integer()
      .notNull()
      .references(() => skills.id, { onDelete: 'cascade' }),
  },
  (table) => [t.primaryKey({ columns: [table.projectId, table.skillId] })],
);
