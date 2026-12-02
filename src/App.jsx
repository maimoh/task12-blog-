import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import Layout from "./component/pages/Layout";
import Home from "./component/pages/Home";
import Blog from "./component/pages/Blog";
import Us from "./component/pages/Us";


const router = createBrowserRouter([
  {
    element: <Layout />, 
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "Blog", element: <Blog /> },
      { path: "us", element: <Us /> },
    ],
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}