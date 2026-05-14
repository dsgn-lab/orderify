'use client';

import { DesignTokens } from '@/lib/tokens';

interface Props {
  tokens: DesignTokens;
  onChange: (updates: Partial<DesignTokens>) => void;
}

interface ColorRowProps {
  label: string;
  value: string;
  tokenKey: keyof DesignTokens;
  onChange: (updates: Partial<DesignTokens>) => void;
  hint?: string;
}

function ColorRow({ label, value, tokenKey, onChange, hint }: ColorRowProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-gray-700 truncate">{label}</p>
        {hint && <p className="text-xs text-gray-400">{hint}</p>}
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-xs text-gray-400 font-mono w-16 text-right">{String(value).toUpperCase()}</span>
        <div className="relative w-8 h-8 rounded border border-gray-300 overflow-hidden shrink-0">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange({ [tokenKey]: e.target.value } as Partial<DesignTokens>)}
            className="absolute inset-0 w-[200%] h-[200%] -translate-x-1/4 -translate-y-1/4 cursor-pointer border-none bg-transparent"
          />
        </div>
      </div>
    </div>
  );
}

export default function ColorsSection({ tokens, onChange }: Props) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Header &amp; Footer</p>
      <ColorRow label="Background" value={tokens.headerBg} tokenKey="headerBg" onChange={onChange} hint="Header + footer" />
      <ColorRow label="Text / links" value={tokens.footerText} tokenKey="footerText" onChange={onChange} hint="Footer text colour" />
      <ColorRow label="Header link" value={tokens.headerLinkColor} tokenKey="headerLinkColor" onChange={onChange} />

      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide pt-2">Body</p>
      <ColorRow label="Outer background" value={tokens.bodyBg} tokenKey="bodyBg" onChange={onChange} />
      <ColorRow label="Content background" value={tokens.mainBg} tokenKey="mainBg" onChange={onChange} />
      <ColorRow label="Primary text" value={tokens.primaryText} tokenKey="primaryText" onChange={onChange} />
      <ColorRow label="Muted text" value={tokens.mutedText} tokenKey="mutedText" onChange={onChange} />
      <ColorRow label="Dividers" value={tokens.dividerColor} tokenKey="dividerColor" onChange={onChange} />
      <ColorRow label="Link colour" value={tokens.linkColor} tokenKey="linkColor" onChange={onChange} />

      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide pt-2">Button</p>
      <ColorRow label="Button background" value={tokens.accentColor} tokenKey="accentColor" onChange={onChange} />
      <ColorRow label="Button text" value={tokens.accentText} tokenKey="accentText" onChange={onChange} />
    </div>
  );
}
