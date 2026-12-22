'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';

import { getBlogContentAction } from '@/features/blog/blog-action';
import type { BlogContent as BC } from '@/features/blog/blog-types';
import { formatDate } from '@/lib/formatDate';

export function BlogContent({ initialData }: { initialData: BC }) {
  const { data } = useQuery({
    queryKey: ['blogs', initialData.id],
    queryFn: () => getBlogContentAction(initialData.id),
    initialData,
    staleTime: 5 * 60 * 1000,
  });

  return (
    <article className="mx-auto max-w-3xl px-4">
      <header className="border-border mb-10 border-b pb-6">
        <span className="text-primary mb-3 block font-mono text-xs font-bold tracking-widest uppercase">
          {data.tag}
        </span>
        <h1 className="mb-4 text-4xl leading-tight font-extrabold tracking-tight lg:text-5xl">
          {data.title}
        </h1>
        <p className="font-mono text-xs text-slate-400">{formatDate(data.date)}</p>
      </header>

      <div className="prose max-w-none">{data.content}</div>

      <footer className="border-border border-t py-8 pt-6">
        <Link
          href="/blogs"
          className="text-primary link-underline font-mono text-xs transition-colors"
        >
          ← Back to List
        </Link>
      </footer>
    </article>
  );
}
