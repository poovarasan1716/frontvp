"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import AnimatedBackground from '@/components/AnimatedBackground';
import NavHeader from '@/components/NavHeader';
import { motion, AnimatePresence } from 'framer-motion';
import DecryptionText from '@/components/DecryptionText';

export default function ArenaPage() {
    const { theme } = useTheme();
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    const [terminalLines, setTerminalLines] = useState<string[]>([]);
    const [showButton, setShowButton] = useState(false);
    const [mounted, setMounted] = useState(false);

    const logLines = [
        "Connecting to secure game server...",
        "Establishing encrypted link...",
        "Team Wallet Loaded: ₹1000",
        "Game Mode: ACTIVE",
        "Aura Level: MAXIMUM",
        "Ready for commands."
    ];

    useEffect(() => {
        setMounted(true);

        // Redirect to login if not authenticated
        if (!isLoading && !isAuthenticated) {
            router.replace('/login');
        }

        // Reset animation state when theme changes
        // Reset animation state when theme changes
        setTerminalLines([]);
        setShowButton(false);

        let lineIndex = 0;
        let interval: ReturnType<typeof setInterval>;
        let timeout: NodeJS.Timeout;

        const runAnimation = () => {
            // Delay terminal logs to let title decrypt first
            timeout = setTimeout(() => {
                interval = setInterval(() => {
                    if (lineIndex < logLines.length) {
                        setTerminalLines(prev => [...prev, logLines[lineIndex]]);
                        lineIndex++;
                    } else {
                        clearInterval(interval);
                        setTimeout(() => setShowButton(true), 800);
                    }
                }, 50);
            }, 1200);
        };

        runAnimation();

        return () => {
            if (interval) clearInterval(interval);
            if (timeout) clearTimeout(timeout);
        };

    }, [theme, isAuthenticated, isLoading, router]);

    if (isLoading || !mounted || !theme) {
        return (
            <div
                className="flex flex-1 min-h-screen"
                style={{ backgroundColor: theme?.background || '#000' }}
            />
        );
    }

    return (
        <AnimatedBackground>
            <NavHeader showAuthButtons={false} />

            <div className="flex-1 flex flex-col items-center justify-center w-full px-6 py-12 md:py-20">
                <motion.div
                    key={theme.name}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-3xl px-8 py-10 md:px-12 md:py-14 rounded-[2rem] border bg-[#010409]/85 backdrop-blur-2xl overflow-hidden relative"
                    style={{
                        borderColor: `${theme.primary}20`,
                        boxShadow: `0 0 40px -10px ${theme.primary}20, inset 0 0 20px -10px ${theme.primary}10`
                    }}
                >
                    {/* Header Section */}
                    <div className="w-full mb-10 text-center md:text-left relative z-10">
                        <h1
                            className="text-3xl italic font-black leading-tight tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl mb-2"
                            style={{
                                textShadow: `0 0 20px ${theme.primary}40`
                            }}
                        >
                            <DecryptionText
                                text="INTELLICONZ"
                                speed={30}
                                animateOnHover
                                useOriginalColors
                            />
                        </h1>

                        <h2
                            className="flex items-center justify-center mt-2 text-lg italic font-bold tracking-wide md:justify-start sm:text-xl md:text-3xl"
                            style={{ color: `${theme.primary}` }}
                        >

                            <DecryptionText
                                text="PROMPT WARS"
                                speed={40}
                                animateOnHover
                                useOriginalColors
                            />
                            <span
                                className="inline-block w-2 h-6 ml-3 bg-white md:h-8 animate-pulse"
                                style={{ boxShadow: '0 0 10px white' }}
                            />
                        </h2>
                    </div>

                    {/* Terminal Section */}
                    <div
                        className="font-mono text-[11px] sm:text-xs md:text-sm space-y-3 min-h-[180px] border-l-2 pl-5 md:pl-6 relative z-10"
                        style={{
                            borderColor: `${theme.primary}40`,
                            background: `linear-gradient(to right, ${theme.primary}05, transparent)`
                        }}
                    >
                        {terminalLines.map((line, i) => (
                            <motion.p
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                style={{ color: theme.textSecondary }}
                                className="flex items-start tracking-tight"
                            >
                                <span className="mr-3 font-bold opacity-50" style={{ color: theme.primary }}>
                                    {`>`}
                                </span>
                                <span className="uppercase break-words font-medium" style={{
                                    color: (line && (line.includes('MAXIMUM') || line.includes('ACTIVE'))) ? theme.primary : theme.text
                                }}>
                                    {line || ''}
                                </span>
                            </motion.p>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="flex justify-center mt-12 h-16 md:mt-16 relative z-10">
                        <AnimatePresence>
                            {showButton && (
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => router.push('/chat')}
                                    style={{
                                        backgroundColor: theme.primary,
                                        color: theme.background,
                                        boxShadow: `0 0 20px ${theme.primary}40`
                                    }}
                                    className="w-full md:w-auto px-16 py-4 rounded-xl font-black uppercase tracking-[0.25em] text-sm transition-all hover:shadow-[0_0_40px_rgba(0,0,0,0.3)]"
                                >
                                    ENTER SYSTEM
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Background decoration */}
                    <div
                        className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full opacity-10 blur-[80px] pointer-events-none"
                        style={{ backgroundColor: theme.primary }}
                    />
                    <div
                        className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full opacity-5 blur-[60px] pointer-events-none"
                        style={{ backgroundColor: theme.text }}
                    />
                </motion.div>

                <p className="mt-10 font-mono text-[9px] uppercase tracking-[0.5em] text-white/20 text-center">
                    SYMPOSIUM :: CHENNAI_NODE
                </p>
            </div>
        </AnimatedBackground>
    );
}
