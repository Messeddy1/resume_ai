import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./Pages/Dashboard.jsx";
import Home from "./Pages/Home";
import { ClerkProvider } from "@clerk/clerk-react";
import { Sign_In } from "./Pages/Auth/SignIn";
import EditResume from "./Pages/Resume/EditResume";
import { MyResume } from "./Pages/Resume/MyResume";
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}
const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path:"/dashboard/resume/:resumeId/edit",
        element:<EditResume/>
      },
    ],
  },
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/auth/sign-in",
    element: <Sign_In />,
  },
  {
    path:"/resume/:resumeId/view",
    element:<MyResume/>
  }
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <RouterProvider router={router} />
    </ClerkProvider>
  </StrictMode>
);
