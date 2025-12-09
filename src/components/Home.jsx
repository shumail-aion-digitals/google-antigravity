import React from 'react';
import Hero from './Hero';
import MenuPreview from './MenuPreview';
import ChefWelcome from './ChefWelcome';
import Testimonials from './Testimonials';

const Home = () => {
    return (
        <>
            <Hero />
            <ChefWelcome />
            <MenuPreview />
            <Testimonials />
        </>
    );
};

export default Home;
