import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import ClientErrorBoundary from '@/components/ClientErrorBoundary';
import Navbar from '@/components/Navbar';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Next.js Labs',
  description: 'ISR, SSR, CRUD, Auth simulation',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ClientErrorBoundary>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="container mx-auto p-4">
              {children}
              <Toaster position="bottom-right" />
            </main>
          </div>
        </ClientErrorBoundary>
      </body>
    </html>
  );
}