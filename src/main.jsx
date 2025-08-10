import * as React from "react";
import * as ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import App from "./App";
import NewsPage from "./pages/NewsPage";
import ContactPage from "./pages/Contact";
import About from "./pages/About";
import OurBoard from "./pages/OurBoard";
import Partners from "./pages/Partners";
import Teams from "./pages/Teams";
import Management from "./pages/Management";
import Referees from "./pages/Referees";
import AboutText from "./pages/AboutText";
import Players from "./pages/Players";
import PlayerDetail from "./pages/PlayerDetail";
import { Video } from "lucide-react";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/news",
    element: <NewsPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "/videos",
    element: <Video/> 
  },
  {
    path: "/players",
    element: <Players />,
  },
  {
    path: "/player/:id",
    element: <PlayerDetail/>  
  },
  {
    path: "/about",
    element: <About />,
    children: [
      {
        path: "text",
        element: <AboutText/>
      },
      {
        path: "our/board",
        element: <OurBoard />,
      },
      {
        path: "partners",
        element: <Partners />,
      },
      {
        path: "teams",
        element: <Teams />,
      },
      {
        path: "referees",
        element: <Referees />,
      },
      {
        path: "management",
        element: <Management />,
      },
    ],
  }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
