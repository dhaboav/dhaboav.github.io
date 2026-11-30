import { cva } from 'class-variance-authority';
import { cn } from 'cn';
import { useSearchParams } from 'react-router-dom';

import { useBlogList } from '@/modules/blog/hook/use-blog-list';
import { BlogCard } from '@/modules/blog/ui/blog-card';
import { BlogPagination } from '@/modules/blog/ui/blog-pagination';
import { useI18n } from '@/shared/i18n/useI18n';
import { Input } from '@/shared/ui/input';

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

const getGridVariant = (page: number, index: number) => {
  if (page !== 1) return 'default';

  if (index === 0) return 'hero';
  if (index === 1 || index === 2) return 'side';
  if (index === 6 || index === 7) return 'wide';
  return 'default';
};

export function BlogListPage() {
  const [searchParams] = useSearchParams();
  const queryConfig = {
    page: Number(searchParams.get('page')) || 1,
    size: Number(searchParams.get('size')) || 8,
  };
  const { data, metadata, search } = useBlogList(queryConfig.page, queryConfig.size);

  const { ui } = useI18n();
  const { headerTag, headerTitle, searchPlaceholder, emptyState } = ui.blogPage;

  return (
    <section id="blogs" className="section-container pt-20 md:pt-30 lg:pt-48">
      <header className="mx-auto max-w-6xl px-4">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <div className="text-foreground/80 absolute -top-20 left-[55%] hidden font-sans text-9xl font-black tracking-tighter select-none lg:block">
            {headerTag}
          </div>

          <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="text-primary font-mono text-xs font-bold tracking-[0.3em] uppercase">
                // {headerTag}
              </span>
              <h1 className="font-display text-4xl leading-[0.9] font-extrabold tracking-tighter uppercase md:text-6xl">
                <span>{headerTitle.part1}</span>
                <span className="block font-serif font-normal normal-case italic lg:ml-[0.25em] lg:inline">
                  {headerTitle.part2}
                </span>
              </h1>
            </div>

            <div className="w-full md:max-w-80">
              <div className="border-border neo-brutalism relative overflow-hidden rounded-full border">
                <Input
                  name="search-query"
                  placeholder={`${searchPlaceholder}...`}
                  value={search.query}
                  onChange={(e) => search.setQuery(e.target.value)}
                  className="text-muted-foreground bg-border! border-none font-mono text-sm backdrop-blur-md"
                />
                <span className="text-primary absolute top-1/2 right-4 -translate-y-1/2 font-mono text-xs font-bold">
                  {data.length} PTS
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl pt-12">
        {data.length === 0 ? (
          <div className="border-border overflow-hidden border-4 border-dashed p-12 text-center font-mono text-slate-400">
            {emptyState} <span className="text-foreground font-bold">"{search.query}"</span>
          </div>
        ) : (
          <div className="grid gap-4 p-4 md:grid-cols-12">
            {data.map((item, index) => {
              const variant = getGridVariant(metadata.current_page, index);
              return (
                <div key={item.id} className={cn(blogGridVariants({ variant }))}>
                  <BlogCard blog={item} variant={variant} />
                </div>
              );
            })}
          </div>
        )}
        {metadata.total_page > 1 && (
          <BlogPagination
            currentPage={metadata.current_page}
            totalPages={metadata.total_page}
            className="py-4"
          />
        )}
      </main>
    </section>
  );
}
