'use client';

import { useEffect, useState } from 'react';
import { Sparkles, Zap, BookOpen, Code, Rocket, Heart } from 'lucide-react';

/**
 * 文档站欢迎 Hero 组件
 * 优雅的渐变背景、动画效果、艺术化排版
 */
export function WelcomeHero({ lang }: { lang: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isZh = lang === 'zh-CN';

  const features = [
    {
      icon: <BookOpen className="size-6" />,
      title: isZh ? '完整指南' : 'Complete Guide',
      description: isZh ? '从入门到精通的完整文档' : 'From beginner to expert',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Zap className="size-6" />,
      title: isZh ? '快速上手' : 'Quick Start',
      description: isZh ? '5 分钟快速部署使用' : 'Deploy in 5 minutes',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Code className="size-6" />,
      title: isZh ? 'API 参考' : 'API Reference',
      description: isZh ? '完整的 API 接口文档' : 'Complete API documentation',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Rocket className="size-6" />,
      title: isZh ? '最佳实践' : 'Best Practices',
      description: isZh ? '生产环境部署建议' : 'Production deployment tips',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-purple-950/20 dark:via-pink-950/20 dark:to-blue-950/20" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-30 dark:opacity-10" />
      
      {/* 浮动装饰元素 */}
      <div className="absolute left-10 top-10 size-20 animate-float rounded-full bg-gradient-to-br from-purple-400/20 to-pink-400/20 blur-3xl" />
      <div className="absolute right-10 top-20 size-32 animate-float-delayed rounded-full bg-gradient-to-br from-blue-400/20 to-cyan-400/20 blur-3xl" />
      <div className="absolute bottom-10 left-1/3 size-24 animate-float-slow rounded-full bg-gradient-to-br from-pink-400/20 to-orange-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        {/* 主标题区域 */}
        <div className="mx-auto max-w-3xl text-center">
          {/* 徽章 */}
          <div
            className={`mb-8 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-2 text-sm font-medium text-purple-700 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-300 ${
              mounted ? 'animate-fade-in-down' : 'opacity-0'
            }`}
          >
            <Sparkles className="size-4 animate-pulse" />
            <span>{isZh ? '欢迎来到 FastGPT 文档' : 'Welcome to FastGPT Docs'}</span>
          </div>

          {/* 主标题 */}
          <h1
            className={`mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl lg:text-7xl dark:from-purple-400 dark:via-pink-400 dark:to-blue-400 ${
              mounted ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{
              animationDelay: '0.1s'
            }}
          >
            {isZh ? '构建 AI 应用' : 'Build AI Apps'}
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-green-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-400 dark:to-green-400">
              {isZh ? '从未如此简单' : 'Never Been Easier'}
            </span>
          </h1>

          {/* 副标题 */}
          <p
            className={`mx-auto mb-10 max-w-2xl text-lg leading-8 text-fd-muted-foreground sm:text-xl ${
              mounted ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{
              animationDelay: '0.2s'
            }}
          >
            {isZh
              ? 'FastGPT 是一个基于大语言模型的知识库问答系统，提供开箱即用的数据处理、模型调用和可视化工作流编排能力。'
              : 'FastGPT is a knowledge base Q&A system built on LLMs, providing out-of-the-box data processing, model invocation, and visual workflow orchestration.'}
          </p>

          {/* CTA 按钮组 */}
          <div
            className={`flex flex-wrap items-center justify-center gap-4 ${
              mounted ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{
              animationDelay: '0.3s'
            }}
          >
            <a
              href={`/${lang}/docs/guide`}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl dark:from-purple-500 dark:to-pink-500"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <Rocket className="relative size-5" />
              <span className="relative">{isZh ? '快速开始' : 'Get Started'}</span>
            </a>

            <a
              href={`/${lang}/docs/openapi`}
              className="group inline-flex items-center gap-2 rounded-xl border-2 border-purple-200 bg-white/80 px-8 py-4 text-base font-semibold text-purple-700 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-purple-300 hover:bg-white hover:shadow-lg dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-300 dark:hover:border-purple-700 dark:hover:bg-purple-950/80"
            >
              <Code className="size-5" />
              <span>{isZh ? 'API 文档' : 'API Docs'}</span>
            </a>
          </div>
        </div>

        {/* 特性卡片 */}
        <div
          className={`mx-auto mt-20 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 ${
            mounted ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{
            animationDelay: '0.4s'
          }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-fd-border bg-white/80 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl dark:bg-fd-card/80"
              style={{
                animationDelay: `${0.5 + index * 0.1}s`
              }}
            >
              {/* 渐变背景 */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-10`}
              />
              
              {/* 图标 */}
              <div
                className={`mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
              >
                {feature.icon}
              </div>

              {/* 内容 */}
              <h3 className="mb-2 text-lg font-semibold text-fd-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-fd-muted-foreground">
                {feature.description}
              </p>

              {/* 装饰线 */}
              <div
                className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${feature.gradient} transition-all duration-300 group-hover:w-full`}
              />
            </div>
          ))}
        </div>

        {/* 底部装饰 */}
        <div
          className={`mt-20 text-center ${mounted ? 'animate-fade-in' : 'opacity-0'}`}
          style={{
            animationDelay: '0.9s'
          }}
        >
          <div className="inline-flex items-center gap-2 text-sm text-fd-muted-foreground">
            <Heart className="size-4 animate-pulse text-red-500" />
            <span>
              {isZh ? '由 FastGPT 团队用心打造' : 'Crafted with love by FastGPT Team'}
            </span>
          </div>
        </div>
      </div>

      {/* 自定义动画样式 */}
      <style jsx>{`
        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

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

        .animate-fade-in-down {
          animation: fade-in-down 0.6s ease-out forwards;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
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
      `}</style>
    </div>
  );
}
