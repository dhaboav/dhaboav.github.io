import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import appConfig from '@/config/app-config';
import { getBlogContentAction } from '@/features/blog/blog-action';
import { BlogContent } from '@/features/blog/components/blog-content';
import { BlogContentSkeleton } from '@/features/blog/components/blog-content-skeleton';

export const metadata: Metadata = {
  title: `${appConfig.brand.name} · Blog Content`,
  description: 'Content',
};

export default function BlogDetail({ params }: PageProps<'/blogs/[id]'>) {
  return (
    <main className="section-container pt-28">
      <Suspense fallback={<BlogContentSkeleton />}>
        <ReaderSection params={params} />
      </Suspense>
    </main>
  );
}

async function ReaderSection({ params }: { params: PageProps<'/blogs/[id]'>['params'] }) {
  const { id } = await params;
  const blog = await getBlogContentAction(Number(id));
  if (!blog) notFound();

  return <BlogContent initialData={blog} />;
}
