import { type ReactNode } from 'react';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { t, getLocalizedPath, i18n } from '@/lib/i18n';
import '@/app/global.css';
import { CustomSidebarComponents } from '@/components/sideBar';
import { SidebarScrollFix } from '@/components/sidebarScrollFix';
import { normalizePageTreeSections } from '@/lib/page-tree';
import { DocsHeader, type DocsNavItem } from '@/components/docs/DocsHeader';

export default async function Layout({
  params,
  children
}: {
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const { lang } = await params;

  const navItems: DocsNavItem[] = [
    {
      key: 'guide',
      label: t('common:guide', lang),
      path: '/guide',
      href: getLocalizedPath('/guide', lang)
    },
    {
      key: 'plugin',
      label: t('common:pluginSystem', lang),
      path: '/plugin',
      href: getLocalizedPath('/plugin', lang)
    },
    {
      key: 'self-host',
      label: t('common:selfHost', lang),
      path: '/self-host',
      href: getLocalizedPath('/self-host', lang)
    },
    {
      key: 'data-tables',
      label: t('common:dataTables', lang),
      path: '/data-tables',
      href: getLocalizedPath('/data-tables', lang)
    },
    {
      key: 'api-reference',
      label: t('common:api_reference', lang),
      path: '/api-reference',
      href: getLocalizedPath('/api-reference', lang)
    },
    {
      key: 'openapi',
      label: t('common:openapi', lang),
      path: '/openapi',
      href: getLocalizedPath('/openapi', lang)
    },
    {
      key: 'faq',
      label: t('common:faq', lang),
      path: '/faq',
      href: getLocalizedPath('/faq', lang)
    }
  ];

  const tree = normalizePageTreeSections(
    source.pageTree[lang] || source.pageTree[i18n.defaultLanguage]
  );

  return (
    <DocsLayout
      tree={tree}
      i18n={false}
      nav={{
        enabled: true,
        component: (
          <DocsHeader
            lang={lang}
            homeHref={getLocalizedPath('/', lang)}
            quickStartHref={getLocalizedPath('/guide/getting-started/quick-start', lang)}
            navItems={navItems}
          />
        )
      }}
      searchToggle={{ enabled: false }}
      themeSwitch={{ enabled: false }}
      sidebar={{
        tabs: false,
        collapsible: false,
        className: 'docs-sidebar',
        components: CustomSidebarComponents
      }}
      containerProps={{ className: 'docs-shell' }}
      links={[]}
    >
      <SidebarScrollFix />
      {children}
    </DocsLayout>
  );
}
