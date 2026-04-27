import React from 'react';
import useApps from '../Hooks/useApps';
import AppCard from '../ul/AppCard';
import { Link } from 'react-router';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Apps from './Apps';

const Home = () => {
    const {apps, loader} = useApps();
    // console.log(apps, loader)
    if(loader){
       return <h1 className='text-center'>Loading...</h1>
    }
    return (
        <div className="apps-container">
             <Tabs>
    <TabList>
      <Tab>Some Apps</Tab>
      <Tab>Total Apps</Tab>
    </TabList>

    <TabPanel>
         <p className='text-center'>Total apps: 8</p>
            <div className='grid grid-cols-4 gap-2 mt-2'>
            {
                apps.slice(0,8).map((app)=> (<AppCard key={app.id} app={app}></AppCard>))
            }
        </div>
        <Link to='/apps'><button className="btn btn-primary mt-3">View Details</button></Link>

    </TabPanel>
    <TabPanel>
     <Apps/>
    </TabPanel>
  </Tabs>

          
        </div>
    );
};

export default Home;