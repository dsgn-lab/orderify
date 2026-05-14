export interface DesignTokens {
  // Colors
  headerBg: string;
  bodyBg: string;
  mainBg: string;
  accentColor: string;
  accentText: string;
  primaryText: string;
  mutedText: string;
  dividerColor: string;
  headerLinkColor: string;
  linkColor: string;
  footerText: string;

  // Typography
  fontName: string;

  // Logo
  logoUrl: string;
  logoWidth: number;
  logoAlign: 'left' | 'center' | 'right';

  // Social
  instagramUrl: string;
  facebookUrl: string;
  twitterUrl: string;
  tiktokUrl: string;
  pinterestUrl: string;
  youtubeUrl: string;

  // Footer
  storeName: string;
  storeAddress: string;
  copyrightYear: string;
}

export const DEFAULT_LOGO_URL =
  'https://cdn.shopify.com/s/files/1/0440/6499/7544/files/dikh4fx5xd5qbl0f4dhhkfbpyyd2_900x900.png?v=1754368512';

export const defaultTokens: DesignTokens = {
  headerBg: '#1e1e1e',
  bodyBg: '#f7f7f7',
  mainBg: '#ffffff',
  accentColor: '#ffeca4',
  accentText: '#000000',
  primaryText: '#000000',
  mutedText: '#999999',
  dividerColor: '#e5e5e5',
  headerLinkColor: '#a7a7a7',
  linkColor: '#0c0c09',
  footerText: '#ffffff',

  fontName: 'Montserrat',

  logoUrl: DEFAULT_LOGO_URL,
  logoWidth: 300,
  logoAlign: 'center',

  instagramUrl: '',
  facebookUrl: '',
  twitterUrl: '',
  tiktokUrl: '',
  pinterestUrl: '',
  youtubeUrl: '',

  storeName: 'My Store',
  storeAddress: 'My Store Inc, 123 Main Street,<br>City, State 00000, Country',
  copyrightYear: new Date().getFullYear().toString(),
};

export const FONT_OPTIONS = [
  { name: 'Montserrat', googleFont: true },
  { name: 'Roboto', googleFont: true },
  { name: 'Open Sans', googleFont: true },
  { name: 'Lato', googleFont: true },
  { name: 'Poppins', googleFont: true },
  { name: 'Raleway', googleFont: true },
  { name: 'Playfair Display', googleFont: true },
  { name: 'Georgia', googleFont: false },
  { name: 'Arial', googleFont: false },
  { name: 'Verdana', googleFont: false },
];
