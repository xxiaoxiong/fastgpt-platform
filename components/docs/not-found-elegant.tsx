'use client';

import { useEffect, useState } from 'react';
import { useCurrentLang } from '@/lib/localized-navigation';
import { defaultHomePath, getLocalizedPath } from '@/lib/i18n';
import { Home, Search, ArrowLeft, Compass } from 'lucide-react';

/**
 * 优雅的 404 页面
 * 艺术化设计，提供友好的导航体验
 */
export default function ElegantNotFound() {
  const lang = useCurrentLang();
  const [countdown, setCountdown] = useState(5);
  const isZh = lang === 'zh-CN';

  useEffect(() => {
    // 倒计时重定向
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          window.location.replace(getLocalizedPath(defaultHomePath, lang));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [lang]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-purple-950/20 dark:via-pink-950/20 dark:to-blue-950/20">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-30 dark:opacity-10" />
      
      {/* 浮动装饰元素 */}
      <div className="absolute left-10 top-10 size-32 animate-float rounded-full bg-gradient-to-br from-purple-400/20 to-pink-400/20 blur-3xl" />
      <div className="absolute right-10 top-20 size-40 animate-float-delayed rounded-full bg-gradient-to-br from-blue-400/20 to-cyan-400/20 blur-3xl" />
      <div className="absolute bottom-10 left-1/3 size-36 animate-float-slow rounded-full bg-gradient-to-br from-pink-400/20 to-orange-400/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        {/* 404 数字 */}
        <div className="mb-8 animate-bounce-slow">
          <h1 className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-9xl font-bold text-transparent dark:from-purple-400 dark:via-pink-400 dark:to-blue-400">
            404
          </h1>
        </div>

        {/* 标题 */}
        <h2 className="mb-4 text-3xl font-bold text-fd-foreground sm:text-4xl">
          {isZh ? '页面走丢了' : 'Page Not Found'}
        </h2>

        {/* 描述 */}
        <p className="mb-8 text-lg text-fd-muted-foreground">
          {isZh
            ? '抱歉，您访问的页面不存在或已被移动。'
            : 'Sorry, the page you are looking for does not exist or has been moved.'}
        </p>

        {/* 倒计时提示 */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-6 py-3 text-sm font-medium text-purple-700 shadow-lg backdrop-blur-sm dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-300">
          <Compass className="size-4 animate-spin-slow" />
          <span>
            {isZh
              ? `${countdown} 秒后自动返回首页...`
              : `Redirecting to home in ${countdown} seconds...`}
          </span>
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={getLocalizedPath(defaultHomePath, lang)}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl dark:from-purple-500 dark:to-pink-500"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <Home className="relative size-5" />
            <span className="relative">{isZh ? '返回首页' : 'Go Home'}</span>
          </a>

          <button
            onClick={() => window.history.back()}
            className="group inline-flex items-center gap-2 rounded-xl border-2 border-purple-200 bg-white/80 px-8 py-4 text-base font-semibold text-purple-700 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-purple-300 hover:bg-white hover:shadow-lg dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-300 dark:hover:border-purple-700 dark:hover:bg-purple-950/80"
          >
            <ArrowLeft className="size-5" />
            <span>{isZh ? '返回上页' : 'Go Back'}</span>
          </button>
        </div>

        {/* 搜索建议 */}
        <div className="mt-12 rounded-2xl border border-fd-border bg-white/80 p-6 shadow-lg backdrop-blur-sm dark:bg-fd-card/80">
          <div className="mb-4 flex items-center justify-center gap-2 text-fd-muted-foreground">
            <Search className="size-5" />
            <span className="text-sm font-medium">
              {isZh ? '您可能在寻找：' : 'You might be looking for:'}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={getLocalizedPath('/docs/guide', lang)}
              className="rounded-lg bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700 transition-all duration-200 hover:scale-105 hover:bg-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:hover:bg-purple-900/50"
            >
              {isZh ? '快速开始' : 'Quick Start'}
            </a>
            <a
              href={getLocalizedPath('/docs/openapi', lang)}
              className="rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 transition-all duration-200 hover:scale-105 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:hover:bg-blue-900/50"
            >
              {isZh ? 'API 文档' : 'API Docs'}
            </a>
            <a
              href={getLocalizedPath('/docs/self-host', lang)}
              className="rounded-lg bg-green-100 px-4 py-2 text-sm font-medium text-green-700 transition-all duration-200 hover:scale-105 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300 dark:hover:bg-green-900/50"
            >
              {isZh ? '自托管' : 'Self Host'}
            </a>
          </div>
        </div>
      </div>

      {/* 自定义动画样式 */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(20px) translateX(-10px);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-10px) scale(1.1);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
}
