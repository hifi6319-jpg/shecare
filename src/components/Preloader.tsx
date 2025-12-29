import React, { useEffect, useState } from 'react';
import logo from '../assets/logo.jpg';

const Preloader: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        // Animation sequence
        const timer = setTimeout(() => {
            setLoading(false);
            // Allow time for the exit animation to play before completely unmounting
            setTimeout(() => setVisible(false), 800);
        }, 2200);

        return () => clearTimeout(timer);
    }, []);

    if (!visible) return null;

    return (
        <div
            className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-opacity duration-700 ease-out ${loading ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
        >
            <div className={`relative transition-all duration-1000 ease-out transform ${loading ? 'scale-100 opacity-100' : 'scale-150 opacity-0'
                }`}>
                {/* Logo Container */}
                <div className="relative w-32 h-32 md:w-48 md:h-48 mb-6">
                    <div className="absolute inset-0 rounded-full border-2 border-gray-100 animate-[spin_10s_linear_infinite]"></div>
                    <div className="absolute inset-2 rounded-full border-t-2 border-primary animate-spin-slow"></div>
                    <div className="absolute inset-4 rounded-full overflow-hidden shadow-2xl">
                        <img
                            src={logo}
                            alt="SHE CARE"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Text Content */}
                <div className="text-center overflow-hidden">
                    <h2 className={`text-4xl md:text-5xl font-black text-dark tracking-tighter mb-2 transition-transform duration-700 delay-100 ${loading ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                        }`}>
                        SHE <span className="text-primary">CARE</span>
                    </h2>
                    <p className={`text-sm font-bold text-gray-400 tracking-[0.4em] uppercase transition-transform duration-700 delay-200 ${loading ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                        }`}>
                        Premium Uniforms
                    </p>
                </div>
            </div>

            {/* Progress Bar */}
            <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-secondary transition-all duration-[2000ms] ease-out ${loading ? 'w-full' : 'w-full opacity-0'
                }`} />
        </div>
    );
};

export default Preloader;
