import React, { useEffect, useState } from 'react';

const useApps = () => {

        const [apps, setApps] = useState([]);
        const [loader, setLoader] = useState();

        useEffect(()=> {
            const appsPromises =  async() => {
                const res = await fetch('/data.json');
                const data = await res.json()
                // console.log(data);
                setApps(data)
                setLoader(false)
               
              
            }
            appsPromises();
            
            
             
            
        }, [])
    return {apps, loader};
};

export default useApps;