import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import "./index.css";
import Home from "./pages/Home.jsx";
import Contact from "./pages/Contact.jsx";
import DataScience from "./pages/DataScience.jsx";
import About from "./pages/About.jsx";
import Archive from "./pages/Archive.jsx";
import Work from "./pages/Work.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import Shell from "./components/Shell.jsx";

const routeList = [
  { path: "/", element: <Home /> },
  { path: "/portfolio", element: <Navigate to="/work" replace /> },
  { path: "/photographs", element: <Navigate to="/archive" replace /> },
  { path: "/contact", element: <Contact /> },
  { path: "/brand-identity", element: <Navigate to="/work/oye-runner" replace /> },
  { path: "/prints", element: <Navigate to="/work/prints" replace /> },
  { path: "/gallery", element: <Navigate to="/archive" replace /> },
  { path: "/data-science", element: <DataScience /> },
  { path: "/work", element: <Work /> },
  { path: "/work/:id", element: <ProjectPage /> },
  { path: "/about", element: <About /> },
  { path: "/archive", element: <Archive /> },
];

const router = createBrowserRouter([{ element: <Shell />, children: routeList }]);

export default function App() {
  return <RouterProvider router={router} />;
}
