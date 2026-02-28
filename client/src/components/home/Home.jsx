import React from 'react';
import Hero from './Hero';
import CompanySection from './CompanySection';
import CatagorySection from './CatagorySection';
import BannerSection from './BannerSection';
import FeaturedJobs from './FeaturedJobs';
import LatestJobs from './LatestJobs';

const Home = () => {
    return (
        <div>
            <Hero/>
            <CompanySection/>
            <CatagorySection/>
            <BannerSection/>
            <FeaturedJobs/>
            <LatestJobs/>
        </div>
    );
};

export default Home;