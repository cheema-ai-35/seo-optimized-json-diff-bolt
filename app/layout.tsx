import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'JSON Semantic Diff - Compare JSON Objects Semantically',
  description: 'Beautiful and intuitive tool to compare JSON objects semantically with multi-level nesting support. Visualize differences between JSON data with color-coded highlights for additions, deletions, and modifications.',
  keywords: ['json diff', 'json compare', 'semantic diff', 'json difference', 'compare json', 'json comparison tool', 'nested json diff', 'json visualizer'],
  authors: [{ name: 'JSON Semantic Diff' }],
  openGraph: {
    title: 'JSON Semantic Diff - Compare JSON Objects Semantically',
    description: 'Beautiful and intuitive tool to compare JSON objects semantically with multi-level nesting support.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JSON Semantic Diff - Compare JSON Objects Semantically',
    description: 'Beautiful and intuitive tool to compare JSON objects semantically with multi-level nesting support.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
