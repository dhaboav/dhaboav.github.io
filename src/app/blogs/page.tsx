import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getBlogsAction } from '@/features/blog/blog-action';
import { BlogList } from '@/features/blog/components/blog-list';
import { BlogListSkeleton } from '@/features/blog/components/blog-list-skeleton';

export const metadata: Metadata = {
  title: 'Dhaboav · Blogs',
  description: 'List of all personal blogs',
};

export default function BlogsPage() {
  return (
    <main className="min-h-screen relative px-4 pt-20 md:pt-30 lg:pt-48">
      <div
        className="grid-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
        aria-label="background"
      />

      <header className="relative mx-auto max-w-6xl">
        <div className="text-foreground/80 absolute -top-20 left-[55%] hidden font-sans text-9xl font-black tracking-tighter select-none lg:block">
          {/* {t.blogPage.headerTag} */}te
        </div>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            {/* {t.blogPage.headerTag} */}
            <span className="text-primary font-mono text-xs font-bold tracking-[0.3em] uppercase">
              //
            </span>
            <h1 className="font-display text-4xl leading-[0.9] font-extrabold tracking-tighter uppercase md:text-6xl">
              <span>w</span> {/*{t.blogPage.headerTitle.part1} */}
              <span className="block font-serif font-normal normal-case italic lg:ml-[0.25em] lg:inline">
                {/* {t.blogPage.headerTitle.part2} */}2
              </span>
            </h1>
          </div>
        </div>
      </header>

      <section className="relative mx-auto mt-4 max-w-6xl md:mt-6">
        <Suspense fallback={<BlogListSkeleton />}>
          <BlogSection />
        </Suspense>
      </section>
    </main>
  );
}

async function BlogSection() {
  const blogs = await getBlogsAction();
  return <BlogList initialData={blogs} />;
}
