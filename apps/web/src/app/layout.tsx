import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'OpenRouter Clone – AI Model Gateway',
  description:
    'Access the best AI models through a single unified API. Route between OpenAI, Anthropic, Google, and more.',
  keywords: ['AI', 'LLM', 'API', 'OpenRouter', 'ChatGPT', 'Claude', 'Gemini'],
  openGraph: {
    title: 'OpenRouter Clone',
    description: 'The unified AI model gateway',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
