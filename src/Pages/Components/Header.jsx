import { Button } from "@/components/ui/button";
import { UserButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

function Header() {
  const { user, isSignedIn } = useUser();
  return (
    <div className="flex items-center justify-between p-4 shadow-md">
      <Link to={"/"}>
        <img className="bg-cover" src="/logo.svg" alt="logo" />
      </Link>
      <div className="flex gap-2">
        {isSignedIn ? (
          <div className="flex gap-2 items-center">
            {" "}
            <Link to="/dashboard">
              <Button variant="outline" className={" cursor-pointer"}>
                Dashboard
              </Button>
            </Link>
            <UserButton/>
          </div>
        ) : (
          <Link to={"/auth/sign-in"}>
            <Button className={" cursor-pointer"}> Get started </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
export default Header;
