import { createBrowserRouter, Navigate } from "react-router-dom";
import HomeLayout from "../layouts/HomeLayout";
import MainSection from "../component/MainSection";
import Login from "../component/Login";
import Register from "../component/Register";
import AuthLayout from "../component/Layout/AuthLayout";



const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        children: [
      {
        path: "",
        element: <Navigate to="/category/o1" />,
      },
      {
        path: "category/:id",
        element: <MainSection />,
        loader: async ({ params }) => {
          const res = await fetch(
            `https://openapi.programming-hero.com/api/news/category/${params.id}`
          );
          if (!res.ok) {
            throw new Response("Failed to fetch data", { status: res.status });
          }
          return res.json();
        },
      },

      
    ],
  },
    
{
        path:"/auth",
        element:<AuthLayout></AuthLayout>,
        children:[
          {
            path:"/auth/login",
            element:<Login></Login>,
          },
          {
            path:"/auth/register",
            element:<Register></Register>

          }
        ]
      },

    
{
    path: "/news",
        element: <h1>News Layout</h1>
},

{
    path: "*",
        element: <h1>Error</h1>

},
])



export default router;