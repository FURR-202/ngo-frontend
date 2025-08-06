import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import MainContent from './components/MainContent';
import VolunteerForm from './components/VolunteerForm';
import Aboutus from './components/Aboutus';
import Admin from './components/Admin';
import UserData from './components/UserData';
const root = ReactDOM.createRoot(document.getElementById('root'));
const router = createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    children:[
      {path:'/',element:<MainContent />},
      {path:'/home',element:<MainContent />},
      {path:'/form',element:<VolunteerForm />},
      {path:'/aboutus',element:<Aboutus />},
      {path:'/admin',element:<Admin />},
      {path:'/admin/12345/userdata',element:<UserData />}
    ]
  }
]);
root.render(
  <React.StrictMode>
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  </React.StrictMode>
);
reportWebVitals();
