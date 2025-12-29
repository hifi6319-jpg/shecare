import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subTitleRef = useRef<HTMLParagraphElement>(null);
    const btnRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from(titleRef.current, {
                y: 120,
                opacity: 0,
                duration: 1.2,
                ease: 'power4.out',
                skewY: 7,
            })
                .from(subTitleRef.current, {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                }, '-=0.8')
                .from(btnRef.current, {
                    y: 30,
                    opacity: 0,
                    duration: 1,
                    ease: 'back.out(1.7)',
                }, '-=0.6');

            // Floating animation for background blobs
            gsap.to('.hero-blob', {
                y: 'random(-50, 50)',
                x: 'random(-50, 50)',
                duration: 'random(3, 5)',
                repeat: -1,
                yoyo: true,
                ease: 'none',
                stagger: 0.2
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-white"
        >
            {/* Background Animated Elements */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div className="hero-blob absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[80px]"></div>
                <div className="hero-blob absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-[80px]"></div>
            </div>

            <div className="container mx-auto px-4 text-center z-10">
                <h1
                    ref={titleRef}
                    className="text-5xl md:text-8xl font-black mb-8 tracking-tighter text-dark leading-[0.9]"
                >
                    Your Trusted <br />
                    <span className="gradient-text">Garment Partner</span>
                </h1>
                <p
                    ref={subTitleRef}
                    className="text-lg md:text-2xl text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
                >
                    Delivering <span className="text-primary font-bold">premium quality</span>, customized garments with precision since 2011.
                </p>

                <div ref={btnRef} className="flex flex-col md:flex-row items-center justify-center gap-4">
                    <button
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="group bg-primary text-white px-10 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-primary-dark transition shadow-xl hover:shadow-2xl transform active:scale-95"
                    >
                        Get in Touch
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                        onClick={() => document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-10 py-4 rounded-full font-bold text-lg text-primary border-2 border-primary hover:bg-primary/5 transition active:scale-95"
                    >
                        View Catalogue
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-40">
                <span className="text-xs font-bold uppercase tracking-widest mb-2">Scroll Down</span>
                <div className="w-1 h-12 bg-gradient-to-b from-primary to-transparent rounded-full animate-bounce"></div>
            </div>
        </section>
    );
};

export default Hero;
