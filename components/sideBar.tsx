'use client';

import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, type FC, type ReactNode } from 'react';
import {
  SidebarItem,
  SidebarFolder,
  SidebarFolderTrigger,
  SidebarFolderContent
} from 'fumadocs-ui/components/layout/sidebar';
import { type SidebarComponents } from 'fumadocs-ui/components/layout/sidebar';
import { type PageTree } from 'fumadocs-core/server';
import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/cn';

const VIRTUAL_SECTION_ID_SUFFIX = '#virtual-section';
const NestingLevelContext = createContext(0);

type TaggedPageTreeItem = PageTree.Item & {
  sidebarTag?: string;
};

const getSidebarItemTag = (item: PageTree.Item) => (item as TaggedPageTreeItem).sidebarTag;

const isInFolder = (folder: PageTree.Folder, pathname: string): boolean => {
  const check = (item: PageTree.Item | PageTree.Folder): boolean => {
    if ('children' in item) {
      return item.children
        .filter(
          (child): child is PageTree.Item | PageTree.Folder => 'url' in child || 'children' in child
        )
        .some(check);
    }
    return 'url' in item && item.url === pathname;
  };
  return check(folder);
};

const CustomItem: FC<{ item: PageTree.Item }> = ({ item }) => {
  const pathname = usePathname();
  const level = useContext(NestingLevelContext);
  const tag = getSidebarItemTag(item);
  const indent = 10 + Math.max(0, level - 2) * 12;

  useEffect(() => {
    if (pathname !== item.url) return;

    const anchor = document.querySelector(`a[href='${item.url}']`);
    if (!anchor) return;

    const timer = window.setTimeout(() => {
      const viewport = anchor.closest('[data-radix-scroll-area-viewport]');
      const itemRect = anchor.getBoundingClientRect();
      const viewportRect = viewport?.getBoundingClientRect();

      // 仅在当前项不可见时滚动，避免切换页面时把分组标题挤出视口。
      if (
        !viewportRect ||
        itemRect.top < viewportRect.top + 8 ||
        itemRect.bottom > viewportRect.bottom - 8
      ) {
        anchor.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 100);

    return () => window.clearTimeout(timer);
  }, [pathname, item.url]);

  return (
    <SidebarItem
      href={item.url}
      className="docs-side-item"
      style={{ paddingInlineStart: indent }}
    >
      {item.icon}
      <span className="inline-flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
        <span className="min-w-0 break-words leading-5">{item.name}</span>
        {tag && <span className="docs-side-tag">{tag}</span>}
        {item.external && (
          <ExternalLink
            aria-label="外部链接"
            className="!size-3 shrink-0 opacity-40"
          />
        )}
      </span>
    </SidebarItem>
  );
};

const CustomFolder: FC<{ item: PageTree.Folder; level: number; children: ReactNode }> = ({
  item,
  level,
  children
}) => {
  const pathname = usePathname();
  const isSectionFolder = level === 1;
  const isVirtualSection = item.$id?.endsWith(VIRTUAL_SECTION_ID_SUFFIX);
  const shouldExpand = isInFolder(item, pathname);

  return (
    <NestingLevelContext.Provider value={level + 1}>
      <div className={cn(isSectionFolder && 'docs-side-group')}>
        <SidebarFolder defaultOpen={isSectionFolder || item.defaultOpen || shouldExpand}>
          {isSectionFolder ? (
            <div className={cn('docs-side-group-title', isVirtualSection && 'docs-side-separator')}>
              {item.name}
            </div>
          ) : (
            <SidebarFolderTrigger
              className="docs-side-folder-trigger"
              style={{ paddingInlineStart: 10 + Math.max(0, level - 2) * 12 }}
            >
              <span className="min-w-0 flex-1 break-words text-left leading-5">{item.name}</span>
            </SidebarFolderTrigger>
          )}
          <SidebarFolderContent>{children}</SidebarFolderContent>
        </SidebarFolder>
      </div>
    </NestingLevelContext.Provider>
  );
};

const CustomSeparator: FC<{ item: PageTree.Separator }> = ({ item }) => {
  const level = useContext(NestingLevelContext);
  return (
    <div
      className={cn('docs-side-separator', level > 0 ? 'pl-6' : 'px-3', 'pr-2 pb-2 pt-6 first:pt-2')}
    >
      {item.name}
    </div>
  );
};

export const CustomSidebarComponents: SidebarComponents = {
  Item: CustomItem,
  Folder: CustomFolder,
  Separator: CustomSeparator
};
