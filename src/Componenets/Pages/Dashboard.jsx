import React, { useContext } from 'react';
import { Legend, Pie, PieChart, Tooltip } from 'recharts';
import useApps from '../../Componenets/Hooks/useApps';
import { InstalledAppContext } from '../../Componenets/Context/InstalledAppContext';

const Dashboard = () => {
    const {apps} = useApps();
    const {installedApps} = useContext(InstalledAppContext);
    const unInstalledApps = apps.length - installedApps.length;
    
    const data = [
        {name: "Installed", value: installedApps.length},
        {name: "Uninstalled", value: unInstalledApps}
    ];
    return (
       <div>
        <h1 className='text-center text-2xl mb-3'>Installed and Unistalled apps</h1>
        <PieChart style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1, margin: 'auto' }} responsive>
      <Pie
        data={data}
        innerRadius="80%"
        outerRadius="100%"
        // Corner radius is the rounded edge of each pie slice
        cornerRadius="50%"
        fill="#8884d8"
        // padding angle is the gap between each pie slice
        paddingAngle={5}
        dataKey="value"
        isAnimationActive={true}
      />
     <Legend/>
     <Tooltip/>
    </PieChart>
       </div>
    );
};

export default Dashboard;