import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { AppProvider } from '../context/AppContext';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Neupane Gift Collection - High-End Gifting Showroom',
  description: 'Premium curated gift hampers, customized accessories, gourmet platters, fresh flower arrangements, and personalized treasures hand-engraved with love.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-stone-50 text-stone-800 transition-colors duration-300 dark:bg-stone-950 dark:text-stone-100" suppressHydrationWarning>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
