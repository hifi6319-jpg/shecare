import React from 'react';
import proprietorImg from '../assets/gallery.jpg';

const Proprietor: React.FC = () => {
    return (
        <section id="proprietor" className="section-padding bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto">
                    <div className="md:w-1/3 flex justify-center">
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-gradient-to-tr from-primary to-secondary opacity-20 group-hover:opacity-30 blur-2xl transition-opacity rounded-full"></div>
                            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl z-10">
                                <img
                                    src={proprietorImg}
                                    alt="Ms. Thilagavathi S - Proprietor"
                                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="absolute -bottom-4 right-0 bg-primary text-white py-3 px-6 rounded-2xl shadow-xl z-20 font-bold">
                                16+ Years Experience
                            </div>
                        </div>
                    </div>

                    <div className="md:w-2/3">
                        <div className="mb-6">
                            <span className="text-primary font-bold tracking-widest uppercase text-sm">Leadership</span>
                            <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-4">Meet Our Proprietor</h2>
                            <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                        </div>

                        <h3 className="text-2xl font-bold text-dark mb-4">Ms. Thilagavathi S</h3>

                        <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                            <p>
                                With over 16 years of experience in the garment industry, Ms. Thilagavathi ensures each project reflects the highest standards of quality and commitment. Her passion for craftsmanship and dedication to customer satisfaction have made SHE CARE a trusted name in Trichy's garment industry.
                            </p>
                            <p>
                                Under her leadership, SHE CARE has evolved from a small tailoring unit to a premier uniform manufacturing enterprise, serving industrial, educational, and corporate clients across Tamil Nadu. Her vision is to provide every client with garments that not only fit perfectly but also empower their professional identity.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10">
                            {[
                                { icon: 'fa-award', text: 'Quality Assurance' },
                                { icon: 'fa-users', text: 'Client Focused' },
                                { icon: 'fa-lightbulb', text: 'Innovative Designs' }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                    <i className={`fas ${item.icon} text-primary text-xl`}></i>
                                    <span className="font-semibold text-sm">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Proprietor;
