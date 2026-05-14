import { DesignTokens, DEFAULT_LOGO_URL } from './tokens';

function buildSocialLinksHtml(tokens: DesignTokens): string {
  const links: { url: string; label: string }[] = [
    { url: tokens.instagramUrl, label: 'Instagram' },
    { url: tokens.facebookUrl, label: 'Facebook' },
    { url: tokens.twitterUrl, label: 'X / Twitter' },
    { url: tokens.tiktokUrl, label: 'TikTok' },
    { url: tokens.pinterestUrl, label: 'Pinterest' },
    { url: tokens.youtubeUrl, label: 'YouTube' },
  ].filter((l) => l.url.trim() !== '');

  if (links.length === 0) return '';

  const anchors = links
    .map(
      (l) =>
        `<a href="${l.url}" target="_blank" style="color: ${tokens.footerText}; text-decoration: none; font-family: Verdana,sans-serif,'${tokens.fontName}'; font-size: 13px; margin: 0 6px;">${l.label}</a>`
    )
    .join('');

  return `<tr><td align="center" style="padding: 0 0 12px; font-family: Verdana,sans-serif,'${tokens.fontName}';">${anchors}</td></tr>`;
}

export function applyTokens(html: string, tokens: DesignTokens): string {
  let r = html;

  // --- Unique accent color (do first — most specific) ---
  r = r.replaceAll('#ffeca4', tokens.accentColor);

  // --- Header / footer background ---
  r = r.replaceAll('#1e1e1e', tokens.headerBg);

  // --- Outer body background ---
  r = r.replaceAll('#f7f7f7', tokens.bodyBg);

  // --- Divider ---
  r = r.replaceAll('#e5e5e5', tokens.dividerColor);

  // --- Muted text ---
  r = r.replaceAll('#999999', tokens.mutedText);

  // --- Header link color ---
  r = r.replaceAll('#a7a7a7', tokens.headerLinkColor);

  // --- Near-black link color ---
  r = r.replaceAll('#0c0c09', tokens.linkColor);

  // --- Button / accent text (must come before general primaryText) ---
  r = r.replaceAll('color: #000000 !important', `color: ${tokens.accentText} !important`);

  // --- Main content background (bgcolor attribute) ---
  r = r.replaceAll('bgcolor="#ffffff"', `bgcolor="${tokens.mainBg}"`);
  r = r.replaceAll('background-color: #ffffff', `background-color: ${tokens.mainBg}`);

  // --- Footer text color ---
  r = r.replaceAll('color: #ffffff', `color: ${tokens.footerText}`);

  // --- Primary body text ---
  r = r.replaceAll('color: #000000', `color: ${tokens.primaryText}`);

  // --- Font: Google Fonts import URL ---
  r = r.replace(
    /family=Montserrat[^"&]*/g,
    `family=${encodeURIComponent(tokens.fontName)}:400,700`
  );

  // --- Font: CSS font-family declarations ---
  const currentFont = 'Montserrat';
  r = r.replaceAll(
    `'${currentFont}',Verdana,sans-serif`,
    `'${tokens.fontName}',Verdana,sans-serif`
  );
  r = r.replaceAll(
    `Verdana,san-serif,'${currentFont}'`,
    `Verdana,sans-serif,'${tokens.fontName}'`
  );
  r = r.replaceAll(
    `[style*="${currentFont}"]`,
    `[style*="${tokens.fontName}"]`
  );

  // --- Logo URL ---
  r = r.replaceAll(DEFAULT_LOGO_URL, tokens.logoUrl);

  // --- Logo width ---
  r = r.replace(
    /(<img[^>]*class="logo[^"]*"[^>]*)\bwidth="300"/,
    `$1width="${tokens.logoWidth}"`
  );
  r = r.replace(
    /(<img[^>]*class="logo[^"]*"[^>]*)width:\s*300px/,
    `$1width: ${tokens.logoWidth}px`
  );
  // Fallback: global 300 width on logo img (safe — no other element uses exactly 300)
  r = r.replace(/(<img[^>]+class="logo[^"]*"[^>]+style="width:\s*)300px/, `$1${tokens.logoWidth}px`);

  // --- Logo alignment ---
  r = r.replace(
    /class="logo logo-\w+ logo-mobile-\w+(\s*)"/,
    `class="logo logo-${tokens.logoAlign} logo-mobile-${tokens.logoAlign}$1"`
  );

  // --- Store name in footer link ---
  r = r.replace(
    /(data-key="section_shop_block1"[^>]*>)[^<]*/,
    `$1${tokens.storeName}`
  );

  // --- Store address + copyright in footer paragraph ---
  r = r.replace(
    /(data-key="section_shop_block2"[\s\S]*?<p[^>]*>)([\s\S]*?)(<\/p>)/,
    (_, open, _content, close) =>
      `${open}${tokens.storeAddress}<br style="text-align: center;">\nCopyright&#169; ${tokens.copyrightYear}<br style="text-align: center;">\n${close}`
  );

  // --- Social links injection ---
  const socialHtml = buildSocialLinksHtml(tokens);
  r = r.replace(
    /(<th class="column_social"[^>]*>[\s\S]*?<table[^>]*>)([\s\S]*?)(<\/table>[\s\S]*?<\/th>)/,
    (_, open, _inner, close) => `${open}${socialHtml}${close}`
  );

  return r;
}
