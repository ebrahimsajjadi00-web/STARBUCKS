import '@/app/globals.css'
import Links from 'next/link';

import type { ReactNode } from "react";
import Header from './components/Header';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header/>
        {children}
        
      </body>
    </html>
  );
}
