import { useMemo, useState } from 'react';

import { blogData } from '@/shared/data/index';

const sortedBlogData = [...blogData].sort((a, b) => Number(b.id) - Number(a.id));

export function useBlogList(page: number = 1, size: number = 8) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    if (!query) return sortedBlogData;

    return sortedBlogData.filter(
      (blog) => blog.title.toLowerCase().includes(query) || blog.tag.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / size));

  const safePage = Math.min(Math.max(1, page), totalPages);

  const start = (safePage - 1) * size;

  const paginatedData = filteredData.slice(start, start + size);

  return {
    data: paginatedData,
    metadata: {
      current_page: safePage,
      total_page: totalPages,
      size,
    },
    search: {
      query: searchQuery,
      setQuery: setSearchQuery,
    },
  };
}
