import { Navigate, Outlet } from "react-router-dom";
import Header from "./Pages/Components/Header";
import { useUser } from "@clerk/clerk-react";
import { Toaster } from "./components/ui/sonner";


export default function App() {
  const { user, isSignedIn, isLoaded } = useUser();
  if (!isSignedIn && isLoaded) {
    return <Navigate to="/auth/sign-in" />;
  }
  return (
    <>
      <Header />
      <Outlet />
      <Toaster />
    </>
  );
}
