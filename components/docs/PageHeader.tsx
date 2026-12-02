'use client';

import { useEffect, useState } from 'react';

/**
 * 文档页面头部装饰组件
 * 添加优雅的渐变装饰线和动画效果
 */
export function PageHeaderDecoration() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none absolute left-0 right-0 top-0 h-1 overflow-hidden">
      <div
        className="h-full w-full animate-shimmer bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-[length:200%_100%]"
        style={{
          animation: 'shimmer 3s linear infinite'
        }}
      />
    </div>
  );
}

/**
 * 优雅的面包屑导航装饰
 */
export function BreadcrumbDecoration() {
  return (
    <div className="mb-6 flex items-center gap-2 text-sm text-fd-muted-foreground">
      <div className="h-1 w-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
      <div className="h-1 w-1 rounded-full bg-gradient-to-r from-pink-500 to-blue-500" />
      <div className="h-1 w-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
    </div>
  );
}

/**
 * 页面底部装饰波浪
 */
export function PageFooterWave() {
  return (
    <div className="pointer-events-none mt-16 w-full overflow-hidden">
      <svg
        className="h-24 w-full text-fd-muted/30"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 C300,80 600,80 900,40 C1050,20 1150,30 1200,40 L1200,120 L0,120 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
