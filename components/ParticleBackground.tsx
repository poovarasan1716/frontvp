"use client";

import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface ParticleBackgroundProps {
    variant?: 'matrix' | 'network';
}

export default function ParticleBackground({ variant = 'matrix' }: ParticleBackgroundProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { theme, themeName } = useTheme();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: any[] = [];
        let width = window.innerWidth;
        let height = window.innerHeight;

        // Resize handler
        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            initParticles();
        };

        // Initialize particles based on variant
        const initParticles = () => {
            particles = [];

            if (variant === 'matrix') {
                const fontSize = 14;
                const columns = Math.ceil(width / fontSize);

                for (let i = 0; i < columns; i++) {
                    particles.push({
                        x: i * fontSize,
                        y: Math.random() * -height,
                        speed: Math.random() * 2 + 1,
                        chars: '01', // Binary
                        value: Math.random() > 0.5 ? '1' : '0'
                    });
                }
            } else {
                // Network nodes
                const nodeCount = Math.floor((width * height) / 15000);
                for (let i = 0; i < nodeCount; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.5,
                        vy: (Math.random() - 0.5) * 0.5,
                        size: Math.random() * 1.5 + 0.5
                    });
                }
            }
        };

        // Draw Matrix Rain
        const drawMatrix = () => {
            ctx.fillStyle = `${theme.background}10`; // Fade effect
            ctx.fillRect(0, 0, width, height);

            ctx.font = '14px monospace';
            ctx.fillStyle = theme.primary;

            particles.forEach((p) => {
                // Occasionally flip bit
                if (Math.random() > 0.95) {
                    p.value = Math.random() > 0.5 ? '1' : '0';
                }

                const alpha = Math.random() * 0.5 + 0.5;
                ctx.fillStyle = `${theme.primary}${Math.floor(alpha * 255).toString(16).padStart(2, '0')}`;
                ctx.fillText(p.value, p.x, p.y);

                p.y += p.speed;

                if (p.y > height) {
                    p.y = Math.random() * -50;
                    p.speed = Math.random() * 2 + 1;
                }
            });
        };

        // Draw Network Nodes
        const drawNetwork = () => {
            ctx.clearRect(0, 0, width, height);

            // Draw connections
            ctx.strokeStyle = `${theme.primary}15`;
            ctx.lineWidth = 0.5;

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Draw nodes
            ctx.fillStyle = `${theme.primary}40`;
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                p.x += p.vx;
                p.y += p.vy;

                // Bounce off edges
                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;
            });
        };

        const render = () => {
            if (variant === 'matrix') {
                drawMatrix();
            } else {
                drawNetwork();
            }
            animationFrameId = requestAnimationFrame(render);
        };

        // Setup
        resize();
        window.addEventListener('resize', resize);
        render();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [theme, variant]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none opacity-40 mix-blend-screen"
        />
    );
}
