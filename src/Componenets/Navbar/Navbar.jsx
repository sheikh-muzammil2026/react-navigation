import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='shadow-md'>
            <div className='container mx-auto flex justify-between items-center p-2 mb-4'>
                <h1 className='btn btn-primary'>logo</h1>
                <ul className='flex gap-2 justify-center items-center'>
                    <NavLink to='/'>Home</NavLink>
                    {/* <NavLink to='/apps'>Apps</NavLink> */}
                    <NavLink to='/installation'>installation</NavLink>
                    <NavLink to='/Dashboard'>Dashboard</NavLink>
                </ul>

                <button className="btn btn-primary">login</button>
            </div>
            
        </div>
    );
};

export default Navbar;