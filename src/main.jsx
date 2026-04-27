import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { routers } from './Componenets/Router.jsx/Routers'
import InstalledContextProvider from './Componenets/Context/InstalledContextProvider'
import { ToastContainer } from 'react-toastify'


createRoot(document.getElementById('root')).render(
  
  <StrictMode>
      
  <InstalledContextProvider>
  <RouterProvider router={routers} ></RouterProvider>
   <ToastContainer />
  </InstalledContextProvider>
    </StrictMode>,
)
