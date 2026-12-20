import { Skeleton } from '@/components/ui/skeleton';

export function BlogListSkeleton() {
  return (
    <div>
      <Skeleton className="w-full md:w-sm rounded-full h-8" />

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Hero */}
        <div className="space-y-4 md:col-span-7 md:row-span-2">
          <Skeleton className="h-64 w-full rounded-xl md:h-80" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-1/4" />
        </div>

        {/* Side */}
        {[1, 2].map((item) => (
          <div key={item} className="space-y-3 md:col-span-5">
            <Skeleton className="h-40 w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}

        {/* Default */}
        {[1, 2, 3].map((item) => (
          <div key={item} className="space-y-3 md:col-span-4">
            <Skeleton className="h-44 w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}

        {/* Wide */}
        {[1, 2].map((item) => (
          <div key={item} className="space-y-3 md:col-span-6">
            <Skeleton className="h-52 w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-1/4" />
          </div>
        ))}
      </div>
    </div>
  );
}
