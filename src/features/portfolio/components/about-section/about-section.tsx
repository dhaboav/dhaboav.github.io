import Image from 'next/image';

import appConfig from '@/config/app-config';
import { SectionHeader } from '@/features/portfolio/components/section-header';

import { EditorCard } from './editor-card';

export function AboutSection() {
  return (
    <section id="about" className="section-container">
      <div className="content-container layout">
        <SectionHeader index="01" title="About me" note="who is behind the commits" />
        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:items-start">
          <div aria-label="profile">
            <Image
              src="/assets/profile.avif"
              alt={appConfig.personal.name}
              width={640}
              height={480}
              className="border-border mx-auto h-full w-full overflow-hidden rounded-lg border object-cover md:max-w-xs"
            />

            <p className="text-muted-foreground mt-3 font-mono text-xs">
              <span className="text-primary">$</span> whoami — {appConfig.personal.name}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-3xl font-medium tracking-tight">
              Building practical software
            </h2>

            <div className="text-muted-foreground mb-4 text-base leading-relaxed">
              <p>
                I&apos;m a software developer who enjoys building practical software and solving
                real-world problems. I value clean, maintainable code and continuous learning.
                Outside of programming, I enjoy reading, watching anime, and playing games.
              </p>
            </div>

            <EditorCard />
          </div>
        </div>
      </div>
    </section>
  );
}
