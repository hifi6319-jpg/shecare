import React from 'react';
import About from '../components/About';
import Proprietor from '../components/Proprietor';
import Achievements from '../components/Achievements';

const AboutPage: React.FC = () => {
    return (
        <div className="pt-20">
            <About />
            <Proprietor />
            <Achievements />
        </div>
    );
};

export default AboutPage;
