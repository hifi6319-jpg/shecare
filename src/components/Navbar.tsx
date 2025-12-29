import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import logo from '../assets/logo.jpg';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path: string) => {
        if (path === '/' && location.pathname !== '/') return false;
        return location.pathname.startsWith(path);
    };

    return (
        <nav
            className={`fixed w-full z-[100] transition-all duration-300 ${scrolled ? 'bg-white py-2 shadow-lg border-b border-gray-100' : 'bg-white py-4'
                } pt-[env(safe-area-inset-top,0px)]`}
        >
            <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary group-hover:scale-105 transition-transform">
                        <img src={logo} alt="SHE CARE Logo" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <div className={`text-xl font-bold transition-colors ${scrolled || isActive('/') ? 'text-primary' : 'text-primary-dark'}`}>
                            SHE CARE
                        </div>
                        <div className="text-[10px] uppercase tracking-widest text-secondary font-semibold">
                            Sree Alagar Enterprises
                        </div>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`font-medium transition-all duration-300 hover:text-primary relative group ${isActive(link.path) ? 'text-primary' : 'text-dark'
                                }`}
                        >
                            {link.name}
                            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${isActive(link.path) ? 'w-full' : ''
                                }`}></span>
                        </Link>
                    ))}
                    <Link
                        to="/contact"
                        className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-primary-dark transition shadow-md hover:shadow-lg active:scale-95"
                    >
                        Enquiry
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-primary focus:outline-none p-2"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-primary z-50 transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    } md:hidden flex flex-col items-center justify-center`}
            >
                <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center border-b border-white/20">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-white">
                            <img src={logo} alt="SHE CARE Logo" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-white font-bold text-lg">SHE CARE</span>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                        aria-label="Close menu"
                    >
                        <X size={32} />
                    </button>
                </div>

                <div className="flex flex-col items-center space-y-8 w-full px-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={`text-3xl font-bold transition-all duration-300 ${isActive(link.path)
                                ? 'text-white scale-110'
                                : 'text-white/70 hover:text-white hover:scale-105'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="/contact"
                        onClick={() => setIsOpen(false)}
                        className="bg-white text-primary px-10 py-4 rounded-full font-bold text-xl hover:bg-light transition shadow-2xl active:scale-95 w-full max-w-xs text-center"
                    >
                        Enquiry Now
                    </Link>

                    <div className="flex space-x-8 pt-8">
                        <a href="tel:9442190903" className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center text-white border border-white/20 hover:bg-white/20 transition-colors">
                            <Phone size={24} />
                        </a>
                        <a href="https://wa.me/919442190903" className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center text-white border border-white/20 hover:bg-white/20 transition-colors">
                            <MessageSquare size={24} />
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
