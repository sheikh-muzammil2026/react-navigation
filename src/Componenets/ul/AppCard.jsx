import React from 'react';
import { Link } from 'react-router';

const AppCard = ({app}) => {
    return (
     
        <div className='shadow-md bg-base-100 flex flex-col justify-center items-center gap-3 p-3'>
            <img className='w-50 h-50' src={app.image} alt={app.title} />
            <p>{app.title}</p>
           <Link  to={`/${app.id}`}><button  className="btn btn-accent">View Details</button></Link> 
        </div>
       
    );
};

export default AppCard;