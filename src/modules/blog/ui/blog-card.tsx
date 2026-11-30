import { type VariantProps, cva } from 'class-variance-authority';
import { cn } from 'cn';
import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

import { formatDate } from '@/modules/blog/util/format-date';
import type { BlogItem } from '@/shared/data/types';
import { useI18n } from '@/shared/i18n/useI18n';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';

const blogCardVariants = cva(
  'hover:border-primary group border-border flex h-full flex-col rounded-lg border p-4 transition-all',
  {
    variants: {
      variant: {
        hero: 'lift border-primary bg-primary/10 rounded-xl md:p-12',
        wide: '',
        side: '',
        default: '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

interface BlogCardProps {
  blog: BlogItem;
  variant?: VariantProps<typeof blogCardVariants>['variant'];
}

export function BlogCard({ blog, variant = 'default' }: BlogCardProps) {
  const { ui, lang } = useI18n();
  const { readButton, latestBadge } = ui.blogPage;
  const isHero = variant === 'hero';
  const formattedDate = formatDate(blog.dateISO, lang);

  return (
    <div data-variant={variant} className={cn(blogCardVariants({ variant: variant }))}>
      <div className="flex-1" aria-label="tag-and-title">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 font-mono text-xs font-bold">
            <span className="text-foreground/70">/0{blog.id}</span>
            <span className="bg-foreground group-hover:bg-primary h-px w-8 transition-all duration-300 group-hover:w-12" />
            <span className="text-primary tracking-widest">{blog.tag}</span>
          </div>

          {isHero && <Badge className="flex uppercase md:p-4">{latestBadge}</Badge>}
        </div>

        <h2
          className={cn(
            'mt-2 line-clamp-3 text-lg leading-tight font-semibold',
            'md:group-data-[variant=default]:text-base',
            'md:group-data-[variant=side]:text-2xl',
            'md:group-data-[variant=wide]:text-3xl',
            'group-data-[variant=hero]:text-2xl group-data-[variant=hero]:font-bold md:group-data-[variant=hero]:text-4xl',
          )}
        >
          {blog.title}
        </h2>

        {isHero && (
          <p className="text-foreground/80 my-2 line-clamp-4 text-xs md:mt-2 md:mb-0 md:text-base">
            {blog.excerpt}
          </p>
        )}
      </div>

      <div
        className="mt-1 flex flex-col justify-between overflow-hidden"
        aria-label="date-and-footer"
      >
        <div className={cn('flex-1', isHero ? 'mb-0' : 'mb-6')}>
          {!isHero && (
            <>
              <span className="text-muted-foreground font-mono text-xs">{formattedDate}</span>
              <p
                className={cn(
                  'text-foreground/60 mt-2 line-clamp-2 text-xs md:text-sm',
                  'group-data-[variant=default]:text-xs group-data-[variant=default]:font-light',
                )}
              >
                {blog.excerpt}
              </p>
            </>
          )}
        </div>

        <div
          className={cn(
            'flex',
            isHero &&
              'border-border flex-col border-t py-3 md:flex-row md:items-center md:justify-between md:py-0',
          )}
        >
          {isHero && (
            <span className="text-muted-foreground inline-flex font-mono text-xs">
              {formattedDate}
            </span>
          )}

          <Link
            to={`/blog/${blog.slug}`}
            className="group/btn text-muted-foreground mt-0 inline-flex items-center gap-1 font-mono text-xs font-black tracking-widest uppercase"
          >
            <span className="link-underline group-hover/btn:text-primary transition-colors">
              {readButton}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              className="group-hover/btn:bg-primary rounded-full group-hover/btn:text-white"
            >
              <span className="transform transition-transform duration-300 group-hover/btn:rotate-45">
                <ArrowRightIcon />
              </span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
