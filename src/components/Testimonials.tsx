import React, { useState, useEffect } from 'react';
import { Quote, User, UserCircle2 } from 'lucide-react';

const testimonials = [
    {
        name: 'Arjun R',
        location: 'Trichy',
        text: 'Fantastic tailoring service with attention to detail and timely delivery. The team at SHE CARE understood our requirements perfectly and delivered beyond expectations. Highly recommend!',
        gender: 'male',
    },
    {
        name: 'Priya M',
        location: 'School Admin',
        text: 'We ordered our entire school uniforms from SHE CARE. The stitching quality and fabric were excellent! They handled our bulk order efficiently and delivered on time. Will definitely work with them again.',
        gender: 'female',
    },
    {
        name: 'Karthik',
        location: 'Business Owner',
        text: "Highly professional team and affordable custom embroidery. My clients loved the finish on the corporate uniforms we ordered. SHE CARE's attention to detail is impressive.",
        gender: 'male',
    },
];

const Testimonials: React.FC = () => {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="testimonials" className="section-padding bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Client Testimonials</h2>
                    <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    <Quote className="absolute -top-10 -left-6 text-primary/10 w-24 h-24 md:w-32 md:h-32 -z-10" />

                    <div className="relative min-h-[400px] md:min-h-[300px] flex items-center justify-center">
                        {testimonials.map((t, i) => (
                            <div
                                key={i}
                                className={`absolute inset-0 transition-all duration-700 transform flex flex-col items-center justify-center p-4 text-center ${i === active
                                    ? 'opacity-100 translate-x-0 scale-100'
                                    : 'opacity-0 translate-x-12 scale-95 pointer-events-none'
                                    }`}
                            >
                                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-primary/20 flex items-center justify-center p-1 mb-6 md:mb-8 bg-light shadow-inner shrink-0 text-primary/60">
                                    {t.gender === 'male' ? (
                                        <User className="w-12 h-12 md:w-16 md:h-16" />
                                    ) : (
                                        <UserCircle2 className="w-12 h-12 md:w-16 md:h-16" />
                                    )}
                                </div>
                                <div className="flex-grow flex flex-col justify-center">
                                    <p className="text-lg md:text-2xl text-dark italic leading-relaxed mb-6 md:mb-8 line-clamp-6 md:line-clamp-none">
                                        "{t.text}"
                                    </p>
                                    <div>
                                        <h4 className="text-lg md:text-xl font-bold text-primary">{t.name}</h4>
                                        <p className="text-gray-500 text-sm md:text-base font-medium">{t.location}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center space-x-3 mt-12">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActive(i)}
                                className={`transition-all duration-300 rounded-full ${i === active ? 'w-10 h-3 bg-primary' : 'w-3 h-3 bg-gray-200 hover:bg-primary/30'
                                    }`}
                                aria-label={`Go to slide ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
