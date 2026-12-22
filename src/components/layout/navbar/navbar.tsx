'use client';

import { cn } from 'cn';
import Link from 'next/link';

import appConfig from '@/config/app-config';

import { ThemeToggle } from './theme-toggle';
import { useNavbar } from './use-navbar';

export function Navbar() {
  const { isScrolled } = useNavbar();
  const navLinks = [
    { href: '/#about', label: 'About' },
    { href: '/#experiences', label: 'Experiences' },
    { href: '/#projects', label: 'Projects' },
    { href: '/#contact', label: 'Contact' },
    { href: '/blogs', label: 'Blogs' },
  ];

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors',
        isScrolled
          ? 'border-border bg-background/85 backdrop-blur-md'
          : 'bg-background border-transparent',
      )}
    >
      <div className="content-container nav">
        <nav className="grid grid-cols-[1fr_auto_auto] items-center gap-4" aria-label="desktop-nav">
          <Link href="/#home" aria-label="logo">
            <h1 className="font-mono text-base font-bold">
              <span className="text-primary">~/</span>
              {appConfig.brand.name}
              <span className="blink-cursor text-primary">_</span>
            </h1>
          </Link>

          <div className="hidden items-center gap-4 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="link-underline hover:text-foreground font-mono text-sm text-zinc-400"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
