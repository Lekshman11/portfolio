import type { Metadata } from 'next';
import './globals.css';
import Header from '../components/Header';
export const metadata: Metadata = {
 metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
 title: 'Lekshman S. — Software Engineer & Applied AI',
 description: 'Explore Lekshman S.’s Java backend, full-stack and applied AI projects, experience and résumé.',
 openGraph: {type:'website',siteName:'Lekshman S. — Portfolio',locale:'en_IN'},
 twitter: {card:'summary_large_image'},
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en" suppressHydrationWarning><body><a className="skip-link" href="#main-content">Skip to content</a><Header/>{children}</body></html>;
}
