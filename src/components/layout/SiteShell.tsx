'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { useNavHeight } from '../../hooks/useNavHeight';
import { useScrolled } from '../../hooks/useScrolled';
import { useTheme } from '../../hooks/useTheme';
import { pathCommitted } from '../../lib/navigation';
import { startHoverSounds } from '../../lib/sound';
import { CodeRain } from '../ui/CodeRain';
import { Navbar } from './Navbar';

/**
 * Everything around the page itself, kept mounted across page changes: the code
 * rain, the navbar, the theme and the hover sounds. Rendered by the root layout.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { toggleTheme } = useTheme();
  const scrolled = useScrolled(pathname);
  const navRef = useRef<HTMLElement | null>(null);
  useNavHeight(navRef, pathname);

  useEffect(() => startHoverSounds(), []);

  // Tell a waiting TransitionLink that the new page has committed.
  useLayoutEffect(() => pathCommitted(pathname), [pathname]);

  return (
    <div className="font-display min-h-screen text-zinc-900 dark:text-zinc-100">
      {/* One rain for the whole site, so it keeps falling across page changes.
          The contact page's is brighter: it sits behind blurred glass. */}
      <CodeRain
        mode={pathname === '/' ? 'hero' : 'page'}
        strength={pathname === '/contact' ? 2.4 : 1}
      />
      <Navbar ref={navRef} onToggleTheme={toggleTheme} scrolled={scrolled} />
      {children}
    </div>
  );
}
