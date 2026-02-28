import React from 'react';
import { Outlet } from 'react-router';

const Adminlayout = () => {
    return (
        <div>
            <Outlet/>
        </div>
    );
};

export default Adminlayout;