import React from 'react';
import videoSrc from '../assets/videoplayback.mp4';

const Video: React.FC = () => {
    return (
        <section id="video" className="section-padding bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Production Process</h2>
                    <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                    <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
                        Go behind the scenes and see how we bring your vision to life with precision and care.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto relative group">
                    {/* Decorative elements */}
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-colors"></div>

                    <div className="premium-card p-2 md:p-4 bg-white/50 backdrop-blur-sm border-white animate-reveal">
                        <video
                            controls
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-auto rounded-xl shadow-2xl"
                        >
                            <source src={videoSrc} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    <div className="mt-12 text-center">
                        <div className="inline-flex items-center space-x-2 bg-light px-6 py-3 rounded-full border border-primary/10 text-primary font-bold">
                            <span className="w-2 h-2 bg-primary rounded-full animate-ping"></span>
                            <span>Watch our team in action</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Video;
