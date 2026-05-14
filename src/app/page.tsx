'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Monitor, Smartphone, ChevronDown, Download, Loader2 } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import EmailPreview from '@/components/EmailPreview';
import ExportModal from '@/components/ExportModal';
import { DesignTokens, defaultTokens } from '@/lib/tokens';
import { EMAIL_TEMPLATES, EmailTemplate } from '@/lib/templates';
import { applyTokens } from '@/lib/applyTokens';
import { mockLiquid } from '@/lib/mockLiquid';

export default function EditorPage() {
  const [tokens, setTokens] = useState<DesignTokens>(defaultTokens);
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate>(EMAIL_TEMPLATES[0]);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [rawHtml, setRawHtml] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [showExport, setShowExport] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(selectedTemplate.file)
      .then((r) => r.text())
      .then((html) => { setRawHtml(html); setLoading(false); })
      .catch(() => setLoading(false));
  }, [selectedTemplate]);

  const handleTokenChange = useCallback((updates: Partial<DesignTokens>) => {
    setTokens((prev) => ({ ...prev, ...updates }));
  }, []);

  const previewHtml = useMemo(() => {
    if (!rawHtml) return '';
    const withTokens = applyTokens(rawHtml, tokens);
    return mockLiquid(withTokens);
  }, [rawHtml, tokens]);

  const exportHtml = useMemo(() => {
    if (!rawHtml) return '';
    return applyTokens(rawHtml, tokens);
  }, [rawHtml, tokens]);

  return (
    <div className="flex flex-col h-screen bg-gray-100 overflow-hidden">
      {/* Top bar */}
      <header className="flex items-center justify-between h-12 px-4 bg-white border-b border-gray-200 shrink-0 z-10">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-900">Orderify</span>
          <span className="text-xs text-gray-400 hidden sm:inline">Email Template Editor</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Template dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1.5 text-xs font-medium text-gray-700 border border-gray-300 rounded px-3 py-1.5 hover:bg-gray-50 transition-colors bg-white max-w-52"
            >
              <span className="truncate">{selectedTemplate.label}</span>
              <ChevronDown size={14} className="shrink-0 text-gray-400" />
            </button>
            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
                  {EMAIL_TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => { setSelectedTemplate(t); setDropdownOpen(false); }}
                      className={`w-full text-left px-3 py-2.5 text-xs hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 ${
                        t.id === selectedTemplate.id ? 'bg-gray-50 font-medium' : ''
                      }`}
                    >
                      <div className="font-medium text-gray-800">{t.label}</div>
                      <div className="text-gray-400 mt-0.5">{t.description}</div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Device toggle */}
          <div className="flex border border-gray-300 rounded overflow-hidden">
            <button
              onClick={() => setDevice('desktop')}
              className={`p-1.5 transition-colors ${device === 'desktop' ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
              title="Desktop preview"
            >
              <Monitor size={15} />
            </button>
            <button
              onClick={() => setDevice('mobile')}
              className={`p-1.5 transition-colors ${device === 'mobile' ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
              title="Mobile preview"
            >
              <Smartphone size={15} />
            </button>
          </div>
        </div>

        <button
          onClick={() => setShowExport(true)}
          disabled={loading}
          className="flex items-center gap-1.5 text-xs font-medium bg-gray-900 text-white px-3 py-1.5 rounded hover:bg-gray-700 transition-colors disabled:opacity-50"
        >
          <Download size={13} />
          Export to Shopify
        </button>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-72 bg-white border-r border-gray-200 shrink-0 overflow-hidden flex flex-col">
          <Sidebar tokens={tokens} onChange={handleTokenChange} />
        </aside>

        <main className="flex-1 overflow-auto bg-gray-200">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="animate-spin text-gray-400" size={32} />
            </div>
          ) : (
            <EmailPreview html={previewHtml} device={device} />
          )}
        </main>
      </div>

      {showExport && (
        <ExportModal
          html={exportHtml}
          template={selectedTemplate}
          onClose={() => setShowExport(false)}
        />
      )}
    </div>
  );
}
