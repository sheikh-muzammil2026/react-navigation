import { useState } from 'react';
import { InstalledAppContext } from './InstalledAppContext';

const InstalledContextProvider = ({children}) => {
    const [installedApps, setInstalledApps] = useState([]);
   
    
    return (
        <InstalledAppContext.Provider value={{installedApps, setInstalledApps}}>
                {children}
        </InstalledAppContext.Provider>
    );
};

export default InstalledContextProvider;