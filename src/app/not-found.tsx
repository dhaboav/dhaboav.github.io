import type { Metadata } from 'next';
import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button';
import appConfig from '@/config/app-config';

export const metadata: Metadata = {
  title: `${appConfig.brand.name} · Not Found`,
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <div className="bg-surface flex h-screen items-center justify-center">
      <div className="mx-auto max-w-screen-sm px-6 py-16 text-center">
        <h1 className="text-destructive mb-4 text-8xl font-bold tracking-tight">404</h1>
        <p className="mb-4 text-4xl font-bold tracking-tight text-white">Page not found.</p>
        <p className="text-minor mb-4 text-lg font-light text-white">
          Oops! Page not found. We cant seem to find the page you are looking for. Go back to home.
        </p>
        <Link href="/" className={buttonVariants({ size: 'lg' })}>
          Back to Homepage
        </Link>
      </div>
    </div>
  );
}
