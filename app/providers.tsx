'use client';

import { ThemeProvider as ThemeCtx } from '@/context/ThemeContext';
import { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
    return (
        <ThemeCtx>
            {children}
        </ThemeCtx>
    );
}
