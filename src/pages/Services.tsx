import React from 'react';
import Services from '../components/Services';
import YouTubeSection from '../components/YouTubeSection';
import Video from '../components/Video';

const ServicesPage: React.FC = () => {
    return (
        <div className="pt-20">
            <Services />
            <Video />
            <YouTubeSection />
        </div>
    );
};

export default ServicesPage;
