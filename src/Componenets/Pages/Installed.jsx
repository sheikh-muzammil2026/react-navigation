import React, { useContext } from 'react';
import { InstalledAppContext } from '../../Componenets/Context/InstalledAppContext';
import { toast } from 'react-toastify';

const Installed = () => {

     const {installedApps, setInstalledApps} = useContext(InstalledAppContext);
     
     
    const handleunInstallApp = (expectedApp) => {
        // console.log(expectedApp);
     const restApps = installedApps.filter((app)=> app.id != expectedApp.id);
    // console.log(restApps);
         setInstalledApps(restApps);
         toast.success(`${expectedApp.title} uninstalled.`)
    }
    return (
        <>
        {
            installedApps.map((expectedApp, index) => {

      return  <div key={index} className='container mx-auto shadow-md bg-base-100 flex justify-between items-center gap-3 p-3 mb-2'>
            <div className="flex justify-between items-center gap-3 ">
               <img className='w-15 h-15' src={expectedApp.image} alt={expectedApp.title} />
            <p>{expectedApp.title}</p>
            </div>
           <button onClick={()=> handleunInstallApp(expectedApp)} className="btn btn-primary rounded">uninstall</button>
        </div>
            })
        }
        </>
    );
};

export default Installed;