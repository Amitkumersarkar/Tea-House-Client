import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider, } from "react-router-dom";
import Root from './Layout/Root';
import HomePage from './Components/Pages/HomePage';
import LoginPage from './Components/Pages/LoginPage';
import SignUpPage from './Components/Pages/SignUpPage';
import Navbar from './Components/Header/Navbar';
import AddTea from './Components/Pages/AddTea';
import UpdateTea from './Components/Pages/UpdateTea';
import Details from './Components/Pages/Details';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: '/error',
    children: [
      {
        path: '/navbar',
        element: <Navbar></Navbar>
      },
      {
        path: '/',
        element: <HomePage></HomePage>,
        loader: () => fetch('http://localhost:2200/tea')
      },
      {
        path: '/login',
        element: <LoginPage></LoginPage>
      },
      {
        path: '/signup',
        element: <SignUpPage></SignUpPage>
      },
      {
        path: '/addTea',
        element: <AddTea></AddTea>
      },
      {
        path: '/updateTea/:id',
        element: <UpdateTea></UpdateTea>,
        loader: ({ params }) => fetch(`http://localhost:2200/tea/${params.id}`)
      },
      {
        path: '/details',
        element: <Details></Details>
      }
    ]
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
