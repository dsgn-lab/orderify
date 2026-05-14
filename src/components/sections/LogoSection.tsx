'use client';

import { DesignTokens } from '@/lib/tokens';

interface Props {
  tokens: DesignTokens;
  onChange: (updates: Partial<DesignTokens>) => void;
}

export default function LogoSection({ tokens, onChange }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Logo URL</label>
        <input
          type="url"
          value={tokens.logoUrl}
          onChange={(e) => onChange({ logoUrl: e.target.value })}
          placeholder="https://your-store.com/logo.png"
          className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-400"
        />
        {tokens.logoUrl && (
          <div className="mt-2 border border-gray-200 rounded p-2 bg-gray-50 flex items-center justify-center min-h-[60px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={tokens.logoUrl}
              alt="Logo preview"
              className="max-h-16 max-w-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          </div>
        )}
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">
          Width: {tokens.logoWidth}px
        </label>
        <input
          type="range"
          min={80}
          max={500}
          step={10}
          value={tokens.logoWidth}
          onChange={(e) => onChange({ logoWidth: Number(e.target.value) })}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-0.5">
          <span>80px</span><span>500px</span>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-2">Alignment</label>
        <div className="flex gap-2">
          {(['left', 'center', 'right'] as const).map((align) => (
            <button
              key={align}
              onClick={() => onChange({ logoAlign: align })}
              className={`flex-1 text-xs py-1.5 rounded border capitalize transition-colors ${
                tokens.logoAlign === align
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {align}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
