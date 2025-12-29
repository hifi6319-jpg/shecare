import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import logo from '../assets/logo.jpg';

const About: React.FC = () => {
    const features = [
        'Premium Materials',
        'Timely Delivery',
        'Custom Designs',
        'Precision Craftsmanship',
    ];

    return (
        <section id="about" className="section-padding bg-white relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">About Us</h2>
                    <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </div>

                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="md:w-1/2 relative">
                        <div className="premium-card p-4 group">
                            <img
                                src={logo}
                                alt="About SHE CARE"
                                className="w-full h-auto object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl z-[-1]"></div>
                        </div>
                        {/* Experience badge */}
                        <div className="absolute -top-6 -left-6 bg-white shadow-2xl rounded-2xl p-6 glass-effect border border-primary/20">
                            <div className="text-4xl font-bold text-primary">16+</div>
                            <div className="text-xs font-bold text-dark uppercase tracking-widest">Years of Excellence</div>
                        </div>
                    </div>

                    <div className="md:w-1/2">
                        <h3 className="text-2xl md:text-3xl font-bold mb-6 text-dark">
                            Crafting Excellence Since 2011
                        </h3>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            SHE CARE – Sree Alagar Enterprises is your go-to for custom-made garments designed to fit exactly what you need—whether it's stylish uniforms, branded clothing, or everyday wear.
                        </p>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            We mix quality craftsmanship with smart design and a close eye for detail to make sure every piece truly represents your brand. We're all about getting your order right and on time, with friendly, personalized service along the way.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {features.map((feature) => (
                                <div key={feature} className="flex items-center space-x-3 p-4 bg-light rounded-xl border border-primary/5 transition-hover hover:border-primary/20 hover:shadow-md transform hover:-translate-y-1">
                                    <CheckCircle2 className="text-primary shrink-0" size={24} />
                                    <span className="font-semibold text-dark">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
