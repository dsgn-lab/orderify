'use client';

import { DesignTokens } from '@/lib/tokens';

interface Props {
  tokens: DesignTokens;
  onChange: (updates: Partial<DesignTokens>) => void;
}

export default function FooterSection({ tokens, onChange }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Store name</label>
        <input
          type="text"
          value={tokens.storeName}
          onChange={(e) => onChange({ storeName: e.target.value })}
          placeholder="My Store"
          className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-400"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">
          Address <span className="text-gray-400 font-normal">(use &lt;br&gt; for line breaks)</span>
        </label>
        <textarea
          rows={3}
          value={tokens.storeAddress}
          onChange={(e) => onChange({ storeAddress: e.target.value })}
          placeholder="123 Main St<br>City, State 00000, Country"
          className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-400 resize-none font-mono"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Copyright year</label>
        <input
          type="text"
          value={tokens.copyrightYear}
          onChange={(e) => onChange({ copyrightYear: e.target.value })}
          placeholder={new Date().getFullYear().toString()}
          className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-400"
        />
      </div>
    </div>
  );
}
