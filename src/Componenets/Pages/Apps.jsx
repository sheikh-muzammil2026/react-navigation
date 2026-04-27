import React from 'react';
import useApps from '../Hooks/useApps';
import AppCard from '../ul/AppCard';
import { Link } from 'react-router';

const Apps = () => {
     const {apps, loader} = useApps();
    // console.log(apps, loader)
    if(loader){
        <h1 className='text-center'>Loading...</h1>
    }
    return (
         <div className="apps-container text-center">
            <p>Total apps: {apps.length}</p>
            <div className='grid grid-cols-4 gap-2 mt-2'>
            {
                apps.map((app)=> (<AppCard key={app.id} app={app}></AppCard>))
            }
        </div>
        <Link to='/apps'><button className="btn btn-primary mt-3">View Details</button></Link>
        </div>
    );
};

export default Apps;