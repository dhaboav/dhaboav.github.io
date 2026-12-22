import appConfig from '@/config/app-config';

export function Footer() {
  return (
    <footer className="bg-background border-border border-t">
      <div className="content-container nav grid gap-3 text-sm md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div>
          <h1 className="font-mono text-base font-bold">
            <span className="text-primary">~/</span>
            {appConfig.brand.name}
            <span className="blink-cursor text-primary">_</span>
          </h1>
          <p className="text-muted-foreground text-xs">
            © 2025 {appConfig.personal.name}. All rights reserved.
          </p>
        </div>

        <div className="text-foreground/80 flex gap-6">
          {appConfig.snsLink.map(({ logo: Logo, ...props }) => (
            <a href={props.href} key={props.name} className="hover:text-primary text-2xl">
              <Logo />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
