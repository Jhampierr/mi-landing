import type { Metadata } from 'next';
import { Inter, Space_Mono } from 'next/font/google';
import { Providers } from './providers';
import '@/styles/globals.css';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
});

const spaceMono = Space_Mono({
    weight: ['400', '700'],
    subsets: ['latin'],
    variable: '--font-space-mono',
});

export const metadata: Metadata = {
    title: 'Jhampierr Correa - Full Stack Developer',
    description: 'Desarrollador Full Stack especializado en React, Next.js y Node.js. Construyo experiencias web excepcionales con código limpio y arquitecturas escalables.',
    keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'TypeScript', 'Web Development'],
    authors: [{ name: 'Jhampierr Correa' }],
    creator: 'Jhampierr Correa',
    publisher: 'Jhampierr Correa',
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    openGraph: {
        title: 'Jhampierr Correa - Full Stack Developer',
        description: 'Desarrollador Full Stack especializado en React, Next.js y Node.js',
        siteName: 'Jhampierr Correa Portfolio',
        locale: 'es_ES',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Jhampierr Correa - Full Stack Developer',
        description: 'Desarrollador Full Stack especializado en React, Next.js y Node.js',
        creator: '@JhampierrCorrea',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es" suppressHydrationWarning>
            <head>
                <meta name="theme-color" content="#0a0a0a" />
            </head>
            <body className={`${inter.variable} ${spaceMono.variable}`} suppressHydrationWarning>
                <Providers>
                    {children}
                </Providers>
            </body>
        </html>
    );
}
