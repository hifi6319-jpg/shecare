import React from 'react';

const YouTubeSection: React.FC = () => {
    return (
        <section id="youtube" className="section-padding bg-light">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">From Our YouTube</h2>
                <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-10"></div>

                <p className="text-gray-600 max-w-2xl mx-auto mb-16 text-lg">
                    Quick peeks, tips, and behind-the-scenes moments from our YouTube Shorts — right here.
                </p>

                <div className="max-w-sm mx-auto group">
                    <div className="premium-card overflow-hidden bg-white hover:shadow-2xl transition-all duration-500">
                        <div className="aspect-[9/16] relative overflow-hidden">
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube.com/embed/GqpIGQp5VX4"
                                title="Behind the Scenes"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                        <div className="p-6 text-left">
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                Behind the Scenes
                            </h3>
                            <p className="text-gray-600">
                                Watch how our team brings your vision step by step — quick and vertical.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-16">
                    <a
                        href="https://www.youtube.com/@YourChannel"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-primary text-white py-4 px-10 rounded-full font-bold hover:bg-primary-dark transition shadow-lg hover:scale-105 transform"
                    >
                        Visit Our YouTube Channel →
                    </a>
                </div>
            </div>
        </section>
    );
};

export default YouTubeSection;
