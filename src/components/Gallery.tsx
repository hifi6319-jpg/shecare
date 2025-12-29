import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

// Import local images
import g1 from '../assets/gallery1.jpg';
import g2 from '../assets/gallery2.jpg';
import g3 from '../assets/gallery3.jpg';
import g4 from '../assets/gallery4.jpg';
import g5 from '../assets/gallery5.jpg';
import g9 from '../assets/gallery9.jpg';
import g7 from '../assets/gallery7.jpg';
import g11 from '../assets/gallery11.jpg';

const images = [
    { src: g1, title: 'Corporate Uniforms' },
    { src: g2, title: 'School Uniforms' },
    { src: g3, title: 'Embroidery Work' },
    { src: g4, title: 'Custom Uniforms' },
    { src: g5, title: 'Premium Stitching' },
    { src: g9, title: 'Elegant Gowns' },
    { src: g7, title: 'Hospital Apparel' },
    { src: g11, title: 'Tailoring Excellence' },
];

const Gallery: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState<number | null>(null);

    const openLightbox = (index: number) => {
        setCurrentIndex(index);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setCurrentIndex(null);
        document.body.style.overflow = 'auto';
    };

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (currentIndex !== null) {
            setCurrentIndex((currentIndex + 1) % images.length);
        }
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (currentIndex !== null) {
            setCurrentIndex((currentIndex - 1 + images.length) % images.length);
        }
    };

    return (
        <section id="gallery" className="section-padding bg-light">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Work Gallery</h2>
                    <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                    <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
                        A showcase of our precision, quality, and commitment to excellence in every stitch.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {images.map((img, index) => (
                        <div
                            key={index}
                            onClick={() => openLightbox(index)}
                            className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg aspect-[4/5]"
                        >
                            <img
                                src={img.src}
                                alt={img.title}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <div className="flex items-center space-x-2 text-white">
                                    <ZoomIn size={20} className="text-primary" />
                                    <span className="font-bold">{img.title}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {currentIndex !== null && (
                <div
                    className="fixed inset-0 z-[100] bg-dark/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 animate-fade-in"
                    onClick={closeLightbox}
                >
                    <button
                        onClick={closeLightbox}
                        className="absolute top-6 right-6 text-white hover:text-primary transition-colors p-2"
                    >
                        <X size={40} />
                    </button>

                    <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-primary transition-colors p-2 bg-white/5 rounded-full"
                    >
                        <ChevronLeft size={48} />
                    </button>

                    <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-primary transition-colors p-2 bg-white/5 rounded-full"
                    >
                        <ChevronRight size={48} />
                    </button>

                    <div className="max-w-5xl max-h-[85vh] relative" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={images[currentIndex].src}
                            alt={images[currentIndex].title}
                            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
                        />
                        <div className="absolute -bottom-10 left-0 right-0 text-center text-white">
                            <span className="text-xl font-bold tracking-wide">{images[currentIndex].title}</span>
                            <p className="text-sm text-gray-400 mt-1">Image {currentIndex + 1} of {images.length}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Gallery;
