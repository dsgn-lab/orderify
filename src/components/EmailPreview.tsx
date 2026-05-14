'use client';

import { useEffect, useRef } from 'react';

interface Props {
  html: string;
  device: 'desktop' | 'mobile';
}

export default function EmailPreview({ html, device }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;
    doc.open();
    doc.write(html);
    doc.close();
  }, [html]);

  return (
    <div className="flex flex-col items-center justify-start min-h-full py-6">
      <div
        className="bg-white shadow-lg transition-all duration-300"
        style={{ width: device === 'mobile' ? '375px' : '640px' }}
      >
        <iframe
          ref={iframeRef}
          title="Email preview"
          className="w-full border-0"
          style={{ minHeight: '800px', display: 'block' }}
          sandbox="allow-same-origin"
        />
      </div>
    </div>
  );
}
