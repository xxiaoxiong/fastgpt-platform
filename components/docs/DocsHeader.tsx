'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { useSidebar } from 'fumadocs-ui/provider';
import { Menu, Search, X } from 'lucide-react';
import { LanguageSwitcher } from './languageSwitcher';
import { DocsThemeToggle } from './DocsThemeToggle';

export type DocsNavItem = {
  key: string;
  label: string;
  href: string;
  path: string;
};

export type DocsHeaderProps = {
  lang: string;
  homeHref: string;
  quickStartHref: string;
  navItems: DocsNavItem[];
};

function BrandMark() {
  return (
    <svg className="docs-brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M23.2 4.3a16 16 0 1 0 8.6 25.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="square"
      />
      <path d="m22 12 10-5 7 4-2 8-11 5 2-8Z" fill="#C7161D" />
    </svg>
  );
}

export function DocsHeader({ lang, homeHref, quickStartHref, navItems }: DocsHeaderProps) {
  const pathname = usePathname();
  const { setOpenSearch } = useSearchContext();
  const { open, setOpen } = useSidebar();
  const normalizedPath = pathname.replace(/^\/(zh-CN|en)/, '') || '/';
  const activeItem = navItems.find(
    (item) => normalizedPath === item.path || normalizedPath.startsWith(`${item.path}/`)
  );
  const isZh = lang === 'zh-CN';

  return (
    <header className="docs-header">
      <div className="docs-topbar">
        <div className="docs-brand-area">
          <Link href={homeHref} className="docs-brand">
            <BrandMark />
            <span className="docs-brand-name">Ceprei</span>
            <span className="docs-brand-badge">文档</span>
          </Link>
          <div className="docs-language-wrap">
            <LanguageSwitcher
              showIcon={false}
              buttonClassName="docs-language-trigger"
              menuClassName="min-w-[9.5rem]"
            />
          </div>
        </div>

        <div className="docs-header-search">
          <button
            type="button"
            className="docs-search-trigger"
            aria-label={isZh ? '搜索文档' : 'Search docs'}
            onClick={() => setOpenSearch(true)}
          >
            <Search size={17} strokeWidth={1.8} />
            <span>{isZh ? '搜索文档' : 'Search docs'}</span>
            <kbd className="docs-key">Ctrl K</kbd>
          </button>
        </div>

        <div className="docs-header-actions">
          <button
            type="button"
            className="docs-icon-button docs-mobile-only"
            aria-label={open ? '关闭目录' : '打开目录'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
          </button>
          <button
            type="button"
            className="docs-icon-button docs-mobile-only"
            aria-label={isZh ? '搜索' : 'Search'}
            onClick={() => setOpenSearch(true)}
          >
            <Search size={18} strokeWidth={1.8} />
          </button>
          <Link href={quickStartHref} className="docs-primary-button">
            {isZh ? '快速上手' : 'Quick Start'}
          </Link>
          <DocsThemeToggle />
        </div>
      </div>

      <nav className="docs-product-nav" aria-label={isZh ? '文档栏目' : 'Documentation sections'}>
        {navItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`docs-nav-item${activeItem?.key === item.key ? ' active' : ''}`}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
