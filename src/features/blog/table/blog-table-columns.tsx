import { createColumnHelper } from '@tanstack/react-table';

import type { Blogs } from '@/features/blog/blog-types';

import type { DataTableFeatures } from './blog-table-features';

const columnHelper = createColumnHelper<DataTableFeatures, Blogs>();
export const columns = columnHelper.columns([
  columnHelper.accessor('title', { id: 'title' }),
  columnHelper.accessor('tag', { id: 'tag' }),
  columnHelper.accessor('date', { id: 'date', sortFn: 'datetime' }),
]);
