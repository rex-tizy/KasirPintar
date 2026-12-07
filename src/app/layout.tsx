import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ErpProvider } from '@/context/ErpContext';
import { DesktopShell } from '@/components/DesktopShell';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Keuangan.online — Enterprise & UMKM Desktop Web SaaS ERP',
  description: 'Platform pencatatan keuangan double-entry & ERP modular untuk UMKM hingga Enterprise.',
};

export const viewport: Viewport = {
  width: 1280,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <ErpProvider>
          <DesktopShell>{children}</DesktopShell>
        </ErpProvider>
      </body>
    </html>
  );
}
