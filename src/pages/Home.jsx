import React from 'react';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import InsuranceEducation from '../components/home/InsuranceEducation';
import ProductsSection from '../components/home/ProductsSection';
import PackagesSection from '../components/home/PackagesSection';
import HeroEmp from '../components/home/HeroEmp';
import CommandEmp from '../components/home/CommandEmp';

const Home = () => {
    return (
        <>
            <HeroSection />
            <AboutSection />
            <WhyChooseUs />
            <InsuranceEducation />
            {/* We keep previews here, but full details are now on separate pages too */}
            <ProductsSection />
            <PackagesSection />
            <HeroEmp />
            <CommandEmp />
        </>
    );
};

export default Home;
