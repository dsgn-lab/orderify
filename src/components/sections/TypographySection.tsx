'use client';

import { DesignTokens, FONT_OPTIONS } from '@/lib/tokens';

interface Props {
  tokens: DesignTokens;
  onChange: (updates: Partial<DesignTokens>) => void;
}

export default function TypographySection({ tokens, onChange }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Font Family</label>
        <select
          value={tokens.fontName}
          onChange={(e) => onChange({ fontName: e.target.value })}
          className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-400 bg-white"
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f.name} value={f.name}>
              {f.name} {f.googleFont ? '' : '(system)'}
            </option>
          ))}
        </select>
        <p
          className="mt-2 text-sm text-gray-500"
          style={{ fontFamily: `'${tokens.fontName}', Verdana, sans-serif` }}
        >
          The quick brown fox jumps over the lazy dog.
        </p>
      </div>
    </div>
  );
}
