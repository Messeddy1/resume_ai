import { Button } from "@/components/ui/button";
import Header from "./Components/Header";
import { Github, Linkedin, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

export default function Home() {
  const { user, isSignedIn } = useUser();
  return (
    <>
      <Header />
      <div className="flex flex-col justify-center items-center pt-10">
        <h1 className="font-bold text-6xl text-center">
          Build Your Resume <span className="text-red-500">With AI</span>
        </h1>
        <p className="text-gray-400 my-4 text-lg text-center">
          Effortlessly Craft Standout Resume with Our AI-Powered Builder
        </p>
        {isSignedIn ? (
          <Link to="/dashboard">
            <Button className={"mt-4 cursor-pointer"}  size={"lg"}>
              Go to Dashboard
              <MoveRight className="inline-block mr-2" />
            </Button>
          </Link>
        ) : (
          <Link to="/auth/sign-in">
            <Button size={"lg"} className={"mt-4 cursor-pointer"}>
              Get Started <span className="inline">{<MoveRight />}</span>
            </Button>
          </Link>
        )}

        <div className="mt-20 text-center">
          <h3 className=" text-2xl font-medium text-gray-400 mb-6">
            Connect with Us
          </h3>
          <div className="flex justify-between space-x-4  text-gray-600 ">
            <div className="flex gap-2 items-center">
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Linkedin"
              >
                <Linkedin className="w-10 h-10 hover:text-blue-600 transition-colors duration-300" />
              </a>
              <p className="font-bold text-4xl ms-2">Linkedin</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github className="w-10 h-10 hover:text-black transition-colors duration-300" />
              </a>
              <p className="font-bold text-4xl ms-2">GitHub</p>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="mt-52 py-6 bg-gray-100 text-center text-gray-600 text-sm">
        © 2025 BuildYourResume. All rights reserved.
      </footer>
    </>
  );
}
