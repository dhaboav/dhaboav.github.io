import { ArrowRightIcon, BookOpenIcon, FileTextIcon } from 'lucide-react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { TerminalCard } from './terminal-card';

const skillsData = [
  {
    category: 'Web',
    stack: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS'],
  },
  {
    category: 'Database',
    stack: ['PostgreSQL', 'MySQL'],
  },
  {
    category: 'Tools',
    stack: ['Git', 'Docker'],
  },
  {
    category: 'Languages',
    stack: ['Indonesian (Native)', 'English (Mid)', 'Japanese (Basic)'],
  },
];

export function HeroSection() {
  const skills = skillsData.filter((item) => item.category !== 'Languages');
  const langs = skillsData.filter((item) => item.category === 'Languages');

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
            Dhammiko Bodhi Avatara.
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
              download="Resume-Dhammiko-Bodhi-Avatara"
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

        <TerminalCard skills={skills} languanges={langs} />
      </div>
    </section>
  );
}
