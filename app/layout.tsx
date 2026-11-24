import '@/app/globals.css'

import type { ReactNode } from "react";
import Footer from './components/Footer';
import Header from './components/Header';
import Headers from './components/Headers';


export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Headers/>
        {children}
        
        
      </body>
    </html>
  );
}
