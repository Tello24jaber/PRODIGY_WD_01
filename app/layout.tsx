import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ProdigyTech - Modern Solutions for Modern Problems',
  description: 'Transform your business with cutting-edge technology solutions. Fast, secure, and built for scale.',
  keywords: 'technology, SaaS, solutions, innovation, digital transformation',
  authors: [{ name: 'ProdigyTech' }],
  openGraph: {
    title: 'ProdigyTech - Modern Solutions for Modern Problems',
    description: 'Transform your business with cutting-edge technology solutions.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProdigyTech - Modern Solutions for Modern Problems',
    description: 'Transform your business with cutting-edge technology solutions.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme') || 'light';
                  document.documentElement.classList.toggle('dark', theme === 'dark');
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}