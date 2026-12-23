import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './polish.css';
import { academy } from '../lib/content';

// Fonts ship with the site: no request to another server, and the fallback is sized to match so text never jumps.
const sans = localFont({ src: './fonts/dm-sans-latin-wght-normal.woff2', weight: '100 1000', variable: '--font-sans', adjustFontFallback: 'Arial' });
const display = localFont({
  src: [
    { path: './fonts/fraunces-latin-wght-normal.woff2', style: 'normal' },
    { path: './fonts/fraunces-latin-wght-italic.woff2', style: 'italic' },
  ],
  weight: '100 900', variable: '--font-display', adjustFontFallback: 'Times New Roman',
});

export const metadata: Metadata = {
  title: 'Masterpiece Chess Academy | A Community to Grow Through Chess',
  description: 'Find a welcoming chess community to help your child learn, build confidence, and reach their potential.',
  icons: { icon: '/icon.svg' },
  openGraph: {
    title: 'Masterpiece Chess Academy | A Community to Grow Through Chess',
    description: 'Find a community to help your child reach their potential!',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var saved=localStorage.getItem('masterpiece-theme');var dark=saved==='dark'||(!saved&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=dark?'dark':'light';}catch(e){document.documentElement.dataset.theme='light';}})();` }} />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: '{"prerender":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}' }} />
      </head>
      <body>
        {children}
        <footer className="site-footer">
          <div className="footer-upper">
            <div className="footer-brand-block">
              <a href="/" className="footer-brand"><span aria-hidden="true">♞</span> MASTERPIECE <small>CHESS ACADEMY</small></a>
            </div>
            <div className="footer-right">
              <div className="footer-links" aria-label="Footer navigation">
                <a href="/academy">Our Academy</a>
                <a href="/privacy">Privacy Policy</a>
                <a href="/terms">Terms of Service</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {academy.name}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
