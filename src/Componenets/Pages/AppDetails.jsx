import React, { useContext } from 'react';
import useApps from '../../Componenets/Hooks/useApps';
import {  useParams } from 'react-router';
import { InstalledAppContext } from '../../Componenets/Context/InstalledAppContext';
import { toast } from 'react-toastify';

const AppDetails = () => {
    const {apps, loader} = useApps();
    
    const {id} = useParams();
    const {installedApps, setInstalledApps} = useContext(InstalledAppContext);

   //  console.log(installedApps, setInstalledApps);

    const expectedApp = apps.find((app)=> app.id === Number(id) );


    if(loader){
       return <h2>Loading...</h2>
    }

    if(!expectedApp){
       return <h2>Page not found</h2>
    }
    const handleInstallApp = (expectedApp) => {

      // 1. recieve id from btn.
      // 2. whare i wil store ?
      // 3. isExist ? show alert or toast
      // 4. is not exist , added in installedApps context.
      const isExist = installedApps.find((app)=> app.id === expectedApp.id);
      if(isExist){
         toast.error(`${expectedApp.title} is already installed!`);
      }else{
          setInstalledApps([...installedApps,expectedApp]);
      toast.success(`${expectedApp.title} is installed`);

      } }
   //  console.log(installedApps);
    return (
       <div className='container mx-auto shadow-md bg-base-100 flex justify-between items-center gap-3 p-3'>
            <div className="flex justify-between items-center gap-3">
               <img className='w-15 h-15' src={expectedApp.image} alt={expectedApp.title} />
            <p>{expectedApp.title}</p>
            </div>
           <button onClick={()=> handleInstallApp(expectedApp)} className="btn btn-primary rounded">Install</button>
        </div>
    );
};

export default AppDetails;

/**
 * 1. const something = createContext
 * 2. somthing.provider value={app}
 * 3. use(somthingContext)
 * */ 