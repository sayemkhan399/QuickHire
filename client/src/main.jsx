import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './components/home/Home.jsx';
import JobDetailPage from './components/pages/JobDetailPage.jsx';
import ApplyNowForm from './components/forms/ApplyNowForm.jsx';
import LoginPage from './components/forms/LoginPage.jsx';
import { AuthProvider } from './components/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Adminlayout from './components/admin/Adminlayout.jsx';
import AddJobPage from './components/admin/AddJobPage.jsx';
import AdminJobListPage from './components/admin/AdminJobListPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children:[
      {
        path: "/",
        element: <Home/>
      },
      {
        path:"/login",
        element:<LoginPage/>
      },
      {
        path:"jobs/:id",
        element:<JobDetailPage/>,
      },
      {
        path:"apply",
        element:<ApplyNowForm/>
      },

      {
        path:"/admin/add-job",
        element:<ProtectedRoute><AddJobPage/></ProtectedRoute>
      },
      {
        path:"/admin/job-list",
        element:<ProtectedRoute><AdminJobListPage/></ProtectedRoute>
      }

    ]
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider><RouterProvider router={router} /></AuthProvider>
  </StrictMode>,
)
