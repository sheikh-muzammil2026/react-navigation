import Home from "../Pages/Home";
import Apps from "../Pages/Apps";

import RootLayout from "../Layout/RootLayout";
import { createBrowserRouter, Link } from "react-router";
import AppDetails from "../Pages/AppDetails";
import Installed from "../Pages/Installed";
import Dashboard from "../Pages/Dashboard";

export const  routers = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout/>,
        children: [
            {
                path: '/',
                element: <Home/>
            },
            {
                path: '/apps',
                element: <Apps/>
            },
            {
                path: '/:id',
                element: <AppDetails/>
            },

            {
                path: '/installation',
                element: <Installed/>
                
            },
            {
                path: '/Dashboard',
                element: <Dashboard/>
            }
        ],
        errorElement: 
        <div className="text-center flex flex-col gap-3 justify-center items-center"><h2 >this page not found</h2>
                <Link to='/'><button className="btn btn-primary">back to home page</button></Link>
                </div>
    }
]);