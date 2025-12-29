import React from 'react';
import { Building2, GraduationCap, Shirt, Ruler } from 'lucide-react';

const services = [
    {
        icon: Building2,
        title: 'Corporate & Retail Apparel',
        description: 'Professional uniforms that represent your brand with style and sophistication.',
        color: 'from-blue-500 to-primary',
    },
    {
        icon: GraduationCap,
        title: 'School & Sports Uniforms',
        description: 'Durable, comfortable uniforms designed for active students and athletes.',
        color: 'from-orange-500 to-secondary',
    },
    {
        icon: Shirt,
        title: 'Custom Embroidery & Printing',
        description: 'High-quality branding solutions for your garments with precision embroidery.',
        color: 'from-purple-500 to-pink-500',
    },
    {
        icon: Ruler,
        title: 'Tailored Sizing & Bulk Orders',
        description: 'Perfect fit for everyone with bulk order efficiency and consistency.',
        color: 'from-green-500 to-primary',
    },
];

const Services: React.FC = () => {
    return (
        <section id="services" className="section-padding bg-light relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
                    <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                    <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
                        We offer comprehensive garment solutions tailored to your specific requirements with a focus on quality and durability.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="premium-card p-8 group h-full"
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                                <service.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {service.description}
                            </p>
                            <div className="mt-6 w-10 h-1 bg-primary/20 group-hover:w-full transition-all duration-500 rounded-full"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
