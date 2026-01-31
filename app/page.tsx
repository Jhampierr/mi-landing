'use client';

import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Stack from '@/components/Stack';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { initWebVitals } from '@/utils/analytics';

export default function Home() {
    useEffect(() => {
        // Initialize Web Vitals tracking
        initWebVitals();
    }, []);

    return (
        <>
            <Header />
            <main>
                <Hero />
                <Stack />
                <Projects />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
