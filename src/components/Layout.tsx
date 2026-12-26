import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  darkHero?: boolean;
  hideFooter?: boolean;
  hasMobileStickyBar?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  darkHero = false,
  hideFooter = false,
  hasMobileStickyBar = false,
}) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return (
    <div
      className={`theme-surface min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--ink)] ${
        hasMobileStickyBar ? 'pb-16 lg:pb-0' : ''
      }`}
    >
      <Header darkHero={darkHero} />
      <main key={pathname} className="flex-1 animate-page-enter">
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
};
