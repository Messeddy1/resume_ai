import { useEffect, useState } from "react";
import { AddResume } from "./Components/AddResume";
import { useUser } from "@clerk/clerk-react";
import ResumeList from "./Components/ResumeList";
import GlobalAPi from "@/serveces/GlobalAPi";

export default function Dashboard() {
  const [resumes, setResumes] = useState([]);
  const { user } = useUser();
  useEffect(() => {
    if (user) {
      GetResumelist()
    };
  }, [user]);
  const GetResumelist = () => {
    GlobalAPi.GetResumesList(user?.primaryEmailAddress?.emailAddress).then(
      (response) => {
        setResumes(response.data.data);
      }
    );
  };
  return (
    <div className="p-10 md:p-20 lg:p-32">
      <h1 className="text-4xl font-bold">My Resumes</h1>
      <p className="text-gray-600 mt-2">Create & explore your resumes here.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mt-10 gap-5">
        <AddResume refreshData={GetResumelist}/>
        {resumes.length > 0 &&
          resumes.map((resume, index) => (
            <ResumeList key={index} resumes={resume} refreshData={GetResumelist} />
          ))}
      </div>
    </div>
  );
}
