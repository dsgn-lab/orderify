'use client';

import { DesignTokens } from '@/lib/tokens';

interface Props {
  tokens: DesignTokens;
  onChange: (updates: Partial<DesignTokens>) => void;
}

const SOCIAL_FIELDS: { key: keyof DesignTokens; label: string; placeholder: string }[] = [
  { key: 'instagramUrl', label: 'Instagram', placeholder: 'https://instagram.com/yourstore' },
  { key: 'facebookUrl', label: 'Facebook', placeholder: 'https://facebook.com/yourstore' },
  { key: 'twitterUrl', label: 'X / Twitter', placeholder: 'https://x.com/yourstore' },
  { key: 'tiktokUrl', label: 'TikTok', placeholder: 'https://tiktok.com/@yourstore' },
  { key: 'pinterestUrl', label: 'Pinterest', placeholder: 'https://pinterest.com/yourstore' },
  { key: 'youtubeUrl', label: 'YouTube', placeholder: 'https://youtube.com/@yourstore' },
];

export default function SocialSection({ tokens, onChange }: Props) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-gray-500">Leave blank to hide from emails.</p>
      {SOCIAL_FIELDS.map(({ key, label, placeholder }) => (
        <div key={key}>
          <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
          <input
            type="url"
            value={String(tokens[key])}
            onChange={(e) => onChange({ [key]: e.target.value } as Partial<DesignTokens>)}
            placeholder={placeholder}
            className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
        </div>
      ))}
    </div>
  );
}
