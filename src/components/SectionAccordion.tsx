'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface Props {
  label: string;
  icon: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export default function SectionAccordion({ label, icon, defaultOpen = false, children }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors"
      >
        <span className="flex items-center gap-3">
          <span className="text-gray-500">{icon}</span>
          {label}
        </span>
        <ChevronRight
          size={16}
          className={`text-gray-400 transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 pt-1 space-y-4">
          {children}
        </div>
      )}
    </div>
  );
}
