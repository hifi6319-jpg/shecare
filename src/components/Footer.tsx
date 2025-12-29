import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ExternalLink, Send, ArrowUp } from 'lucide-react';
import logo from '../assets/logo.jpg';

const Footer: React.FC = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-dark text-white pt-20 pb-10 relative overflow-hidden pb-[env(safe-area-inset-bottom,0px)]">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] z-0"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] z-0"></div>

            <div className="container mx-auto px-4 z-10 relative">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Info */}
                    <div>
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary p-0.5">
                                <img src={logo} alt="SHE CARE Logo" className="w-full h-full object-cover rounded-full" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold tracking-tight">SHE CARE</div>
                                <div className="text-[10px] text-secondary font-black uppercase tracking-widest">
                                    Sree Alagar Enterprises
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-400 leading-relaxed mb-8">
                            Premium garment manufacturer in Trichy delivering high-quality uniforms and custom clothing solutions since 2011.
                        </p>
                        <div className="flex space-x-4">
                            {['facebook-f', 'instagram', 'whatsapp', 'youtube'].map((s) => (
                                <a
                                    key={s}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-all duration-300 border border-white/10"
                                >
                                    <i className={`fab fa-${s}`}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 flex items-center space-x-2">
                            <span className="w-8 h-1 bg-primary rounded-full"></span>
                            <span>Quick Links</span>
                        </h4>
                        <ul className="space-y-4">
                            {['Home', 'About', 'Services', 'Gallery', 'Catalogue', 'Contact'].map((link) => (
                                <li key={link}>
                                    <Link
                                        to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                                        className="text-gray-400 hover:text-primary transition-colors flex items-center group"
                                    >
                                        <ExternalLink size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 flex items-center space-x-2">
                            <span className="w-8 h-1 bg-secondary rounded-full"></span>
                            <span>Contact Info</span>
                        </h4>
                        <ul className="space-y-6">
                            <li className="flex items-start space-x-4">
                                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                                <span className="text-gray-400">GROUND FLOOR, NO.19/20 KEELS, CHATIRAM ROAD, THENNUR, TRICHY-620017</span>
                            </li>
                            <li className="flex items-center space-x-4">
                                <Phone className="text-primary shrink-0" size={20} />
                                <span className="text-gray-400">94421 90903 | 88254 98421</span>
                            </li>
                            <li className="flex items-center space-x-4">
                                <Mail className="text-primary shrink-0" size={20} />
                                <span className="text-gray-400">shecare2011@gmail.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 flex items-center space-x-2">
                            <span className="w-8 h-1 bg-primary rounded-full"></span>
                            <span>Newsletter</span>
                        </h4>
                        <p className="text-gray-400 mb-6">Subscribe to get latest updates and offers.</p>
                        <form onSubmit={handleSubscribe} className="relative">
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-all text-white"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary-dark transition-all active:scale-95"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                        {subscribed && (
                            <p className="text-primary text-sm mt-3 font-bold animate-reveal">Subscribed successfully!</p>
                        )}
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm">
                        © 2025 SHE CARE – Sree Alagar Enterprises. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span>Powered by</span>
                        <a href="https://pixelgridhub.in/" target="_blank" className="font-bold text-gray-300 hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4">Pixelgridhub</a>
                    </div>
                    <button
                        onClick={scrollToTop}
                        className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-all duration-300 group"
                    >
                        <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
