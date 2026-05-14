'use client';

import { Image, Type, Palette, Share2, Store } from 'lucide-react';
import SectionAccordion from './SectionAccordion';
import LogoSection from './sections/LogoSection';
import TypographySection from './sections/TypographySection';
import ColorsSection from './sections/ColorsSection';
import SocialSection from './sections/SocialSection';
import FooterSection from './sections/FooterSection';
import { DesignTokens, defaultTokens } from '@/lib/tokens';

interface Props {
  tokens: DesignTokens;
  onChange: (updates: Partial<DesignTokens>) => void;
}

export default function Sidebar({ tokens, onChange }: Props) {
  const handleReset = () => {
    if (confirm('Reset all settings to defaults?')) onChange(defaultTokens);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="flex gap-1">
          <button className="flex-1 text-xs font-medium py-1.5 rounded bg-gray-900 text-white">
            Theme settings
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <SectionAccordion label="Logo" icon={<Image size={16} />} defaultOpen>
          <LogoSection tokens={tokens} onChange={onChange} />
        </SectionAccordion>

        <SectionAccordion label="Typography" icon={<Type size={16} />}>
          <TypographySection tokens={tokens} onChange={onChange} />
        </SectionAccordion>

        <SectionAccordion label="Colors and styling" icon={<Palette size={16} />}>
          <ColorsSection tokens={tokens} onChange={onChange} />
        </SectionAccordion>

        <SectionAccordion label="Social" icon={<Share2 size={16} />}>
          <SocialSection tokens={tokens} onChange={onChange} />
        </SectionAccordion>

        <SectionAccordion label="Store info / footer" icon={<Store size={16} />}>
          <FooterSection tokens={tokens} onChange={onChange} />
        </SectionAccordion>
      </div>

      <div className="px-4 py-3 border-t border-gray-200">
        <button
          onClick={handleReset}
          className="w-full text-xs text-gray-500 hover:text-gray-800 py-1.5 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
        >
          Reset theme style
        </button>
      </div>
    </div>
  );
}
