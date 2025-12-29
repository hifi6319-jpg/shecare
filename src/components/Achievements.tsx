import React, { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

interface CounterProps {
    end: number;
    label: string;
    suffix?: string;
}

const Counter: React.FC<CounterProps> = ({ end, label, suffix = '+' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    useEffect(() => {
        if (isInView) {
            let startTime: number;
            const duration = 2000; // 2 seconds

            const animate = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
                setCount(Math.floor(progress * end));

                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            };

            requestAnimationFrame(animate);
        }
    }, [isInView, end]);

    return (
        <div ref={ref} className="premium-card p-10 text-center flex flex-col items-center justify-center">
            <div className="text-5xl md:text-6xl font-black text-primary mb-3">
                {count}{suffix}
            </div>
            <div className="text-lg md:text-xl font-bold text-gray-500 uppercase tracking-widest">
                {label}
            </div>
            <div className="mt-4 w-12 h-1.5 bg-secondary/20 rounded-full"></div>
        </div>
    );
};

const Achievements: React.FC = () => {
    const stats = [
        { id: 'clients', end: 400, label: 'Satisfied Clients' },
        { id: 'orders', end: 3000, label: 'Completed Orders' },
        { id: 'years', end: 16, label: 'Years of Excellence' },
    ];

    return (
        <section id="achievements" className="section-padding bg-white relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Achievements</h2>
                    <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {stats.map((stat) => (
                        <Counter key={stat.id} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
