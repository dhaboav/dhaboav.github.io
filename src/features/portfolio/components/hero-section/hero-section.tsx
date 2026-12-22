import { ArrowRightIcon, BookOpenIcon, FileTextIcon } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';

import { buttonVariants } from '@/components/ui/button';
import appConfig from '@/config/app-config';
import { getSkillsAction } from '@/features/portfolio/portfolio-actions';

import { TerminalCard } from './terminal-card';

export function HeroSection() {
  return (
    <section id="home" className="section-container md:pt-28 lg:pt-48">
      <div
        className="grid-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
        aria-label="background"
      />

      <div className="content-container layout relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-0">
        <div className="space-y-4">
          <p className="text-primary font-mono text-xs tracking-[0.2em] uppercase">
            Software Developer · Indonesia
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl">
            {appConfig.personal.name}.
          </h1>

          <p className="text-muted-foreground max-w-xl text-base leading-relaxed lg:text-lg">
            Focused on solving real-world problems by building functional applications that bridge
            user needs and business logic.
          </p>

          <div className="flex flex-col gap-2 md:flex-row">
            <Link href="/#projects" className={buttonVariants({ className: 'h-12 px-6' })}>
              View Work
              <ArrowRightIcon />
            </Link>
            <a
              href="/assets/resume-en.pdf"
              download={`Resume-${appConfig.personal.name}`}
              className={buttonVariants({
                variant: 'secondary',
                className: 'bg-input hover:bg-input/80 h-12 px-6',
              })}
            >
              <FileTextIcon className="h-4 w-4" /> Resume
            </a>
            <Link
              href="/blogs"
              className={buttonVariants({
                variant: 'outline',
                className: 'hover:border-border h-12 px-6',
              })}
            >
              <BookOpenIcon /> Read Blog
            </Link>
          </div>
        </div>

        <Suspense fallback={'loading...'}>
          <TerminalCardSection />
        </Suspense>
      </div>
    </section>
  );
}

async function TerminalCardSection() {
  const skills = await getSkillsAction();
  return <TerminalCard initialData={skills} />;
}
