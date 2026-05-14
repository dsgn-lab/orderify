'use client';

import { useState, useEffect } from 'react';
import { X, Copy, Check, ExternalLink } from 'lucide-react';
import { EmailTemplate } from '@/lib/templates';

interface Props {
  html: string;
  template: EmailTemplate;
  onClose: () => void;
}

export default function ExportModal({ html, template, onClose }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const copy = async () => {
    await navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const shopifyUrl = `https://admin.shopify.com/store/your-store/settings/notifications`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h2 className="text-base font-semibold text-gray-900">Export to Shopify</h2>
            <p className="text-xs text-gray-500 mt-0.5">{template.label}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Steps */}
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <ol className="text-xs text-gray-600 space-y-1.5 list-decimal list-inside">
            <li><strong>Copy</strong> the email code below</li>
            <li>Open <strong>Shopify Admin → Settings → Notifications</strong></li>
            <li>Find <strong>&ldquo;{template.label}&rdquo;</strong> and click to edit</li>
            <li>Replace all existing <strong>Email body (HTML)</strong> with the copied code</li>
            <li>Send yourself a test email to verify</li>
          </ol>
          <a
            href={shopifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-3 text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            Open Shopify Notifications <ExternalLink size={11} />
          </a>
        </div>

        {/* Code */}
        <div className="flex-1 overflow-hidden flex flex-col px-6 py-4 gap-3 min-h-0">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-600">Email body (HTML)</span>
            <button
              onClick={copy}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded transition-colors ${
                copied
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-900 text-white hover:bg-gray-700'
              }`}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? 'Copied!' : 'Copy code'}
            </button>
          </div>
          <div className="flex-1 overflow-auto border border-gray-200 rounded-lg bg-gray-950 min-h-0">
            <pre className="text-xs text-gray-300 p-4 whitespace-pre-wrap font-mono leading-relaxed">
              {html}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
