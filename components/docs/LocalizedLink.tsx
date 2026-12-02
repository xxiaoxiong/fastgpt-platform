'use client';

import Link from 'next/link';
import { useCurrentLang, useLocalizedPath } from '@/lib/localized-navigation';
import type { ComponentProps, FC } from 'react';

/**
 * Localized Link component that automatically adds language prefix
 * Use this in MDX or React components for internal links
 */
export function LocalizedLink({ href, ...props }: ComponentProps<typeof Link>) {
  const lang = useCurrentLang();
  const localizedPath = useLocalizedPath;

  // Only localize internal links (starting with /)
  const finalHref =
    typeof href === 'string' && href.startsWith('/') && !href.startsWith(`/${lang}`)
      ? localizedPath(href)
      : href;

  return <Link href={finalHref} {...props} />;
}

/**
 * MDX 的 a 组件包装：类型与 fumadocs createRelativeLink 的 OverrideLink 一致。
 * 相对链接先由 createRelativeLink 解析，绝对路径再由 LocalizedLink 补语言前缀。
 */
export const MdxLink: FC<ComponentProps<'a'>> = (props) => (
  <LocalizedLink {...(props as ComponentProps<typeof Link>)} />
);
