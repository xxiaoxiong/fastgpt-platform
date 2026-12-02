'use client';

import { useTreePath } from 'fumadocs-ui/contexts/tree';

/**
 * 文档页顶部的小分类标签。
 * 取当前页面树中的上一级目录名；顶级页面回退为「文档」。
 */
export function DocsKicker() {
  const path = useTreePath();
  const parent = path.at(-2);
  const label = parent && 'name' in parent ? parent.name : '文档';

  return <div className="docs-kicker">{label}</div>;
}
