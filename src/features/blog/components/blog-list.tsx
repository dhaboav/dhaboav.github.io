'use client';

import { useQuery } from '@tanstack/react-query';
import { type SortingState, useTable } from '@tanstack/react-table';
import { cva } from 'class-variance-authority';
import { cn } from 'cn';
import { ListXIcon, SearchIcon, XIcon } from 'lucide-react';
import { useState } from 'react';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group';
import { getBlogsAction } from '@/features/blog/blog-action';
import type { Blogs } from '@/features/blog/blog-types';
import { columns } from '@/features/blog/table/blog-table-columns';
import { features } from '@/features/blog/table/blog-table-features';

import { BlogCard } from './blog-card';

// Function style helper
const blogGridVariants = cva('h-full', {
  variants: {
    variant: {
      hero: 'md:col-span-7 md:row-span-2',
      side: 'md:col-span-5',
      wide: 'md:col-span-6',
      default: 'md:col-span-4',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const getGridVariant = (page: number, index: number, query?: string) => {
  if (query?.trim()) return 'default';
  if (page !== 1) return 'default';

  if (index === 0) return 'hero';
  if (index === 1 || index === 2) return 'side';
  if (index === 6 || index === 7) return 'wide';
  return 'default';
};

export function BlogList({ initialData }: { initialData: Blogs[] }) {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'date', desc: true }]);

  const { data } = useQuery({
    queryKey: ['blogs'],
    queryFn: getBlogsAction,
    initialData,
    staleTime: 5 * 60 * 1000,
  });

  const table = useTable({
    features,
    columns,
    data,
    onSortingChange: setSorting,
    globalFilterFn: 'includesString',
    state: { sorting },
  });

  const rows = table.getRowModel().rows;

  return (
    <div>
      <InputGroup className="neo-brutalism bg-input! w-full rounded-full md:w-sm">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput
          value={table.state.globalFilter ?? ''}
          onChange={(e) => table.setGlobalFilter(e.target.value)}
          placeholder="Search..."
          className="text-muted-foreground font-mono text-sm"
        />

        <InputGroupAddon align="inline-end">
          <InputGroupButton
            onClick={() => table.setGlobalFilter('')}
            className={cn('hidden', table.state.globalFilter && 'flex')}
          >
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>

        <InputGroupAddon align="inline-end">
          <span className="text-primary font-mono text-xs font-bold">{rows.length} PTS</span>
        </InputGroupAddon>
      </InputGroup>

      {rows.length === 0 ? (
        <div className="p-12 text-center">
          <ListXIcon className="text-muted-foreground mx-auto mb-3" />
          <h3 className="font-semibold">No blogs found</h3>
          <p className="text-muted-foreground mt-1 text-sm">Try searching for another blog.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-12">
          {rows.map((row, index) => {
            const variant = getGridVariant(1, index, table.state.globalFilter);
            return (
              <div key={row.original.id} className={blogGridVariants({ variant })}>
                <BlogCard blog={row.original} variant={variant} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
