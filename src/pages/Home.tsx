import React, { Suspense, lazy } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';

// Lazy load heavy/below-the-fold components
const Testimonials = lazy(() => import('../components/Testimonials'));
const YouTubeSection = lazy(() => import('../components/YouTubeSection'));
const Video = lazy(() => import('../components/Video'));
const Achievements = lazy(() => import('../components/Achievements'));
const Catalogue = lazy(() => import('../components/Catalogue'));

const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <About />
            <Services />

            <Suspense fallback={<div className="h-96 flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>}>
                <YouTubeSection />
            </Suspense>

            <Suspense fallback={null}>
                <Achievements />
            </Suspense>

            <Suspense fallback={<div className="h-96 bg-gray-50" />}>
                <Video />
            </Suspense>

            <Suspense fallback={null}>
                <Testimonials />
            </Suspense>

            <Suspense fallback={null}>
                <Catalogue />
            </Suspense>
        </>
    );
};

export default Home;
