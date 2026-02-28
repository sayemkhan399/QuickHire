import React from 'react';
import Header from '../components/shared/Header';
import { Outlet } from 'react-router';
import Footer from '../components/shared/Footer';

const Rootlayout = () => {
    return (
        <div>
            <Header/>
            <Outlet/>
            <Footer/>
        </div>
    );
};

export default Rootlayout;