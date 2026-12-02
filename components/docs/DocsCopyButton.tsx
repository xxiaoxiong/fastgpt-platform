'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/**
 * 复制当前文档页面链接。
 * 原型中的「复制页面」入口，正式版先复制当前 URL，避免读取渲染后的正文。
 */
export function DocsCopyButton() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    // 内网 http 部署没有 Clipboard API，或浏览器拒绝权限时，退回 execCommand。
    const fallbackCopy = () => {
      const textarea = document.createElement('textarea');
      textarea.value = window.location.href;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    };

    try {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(window.location.href);
        } catch {
          fallbackCopy();
        }
      } else {
        fallbackCopy();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // 浏览器完全禁用剪贴板时保持静默，避免打断阅读。
    }
  };

  return (
    <button type="button" className="docs-copy-button" onClick={copy}>
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {copied ? '已复制' : '复制页面'}
    </button>
  );
}
