import React from 'react';
const Catalogue: React.FC = () => {
    const pdfUrl = '/catalogue.pdf';
    return (
        <section id="catalogue" className="section-padding bg-light">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Product Catalogue</h2>
                    <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                    <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
                        Explore our comprehensive collection of uniforms, corporate wear, and custom garments.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto">
                    <div className="premium-card bg-white p-2 md:p-4 shadow-2xl relative group">
                        {/* Glossy overlay effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent pointer-events-none"></div>

                        <iframe
                            src={pdfUrl}
                            className="w-full h-[600px] md:h-[800px] rounded-lg border-none"
                            title="SHE CARE Product Catalogue"
                            loading="lazy"
                        ></iframe>
                    </div>

                    <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-8 rounded-2xl shadow-xl border-l-8 border-primary">
                        <div>
                            <h4 className="text-2xl font-bold text-dark">Need a physical copy?</h4>
                            <p className="text-gray-600">Contact us to request a printed catalogue for your organization.</p>
                        </div>
                        <a
                            href={pdfUrl}
                            download="SHE-CARE-Catalogue.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary-dark transition shadow-lg active:scale-95 flex items-center gap-2"
                        >
                            Download PDF
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Catalogue;
