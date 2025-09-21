import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import { Button } from "@/components/ui/button";
import { ResumeSection } from "./ResumeSection";
import { ResumeContextInfo } from "@/context/ResumeContextInfo";
import GlobalAPi from "@/serveces/GlobalAPi";
import { useParams } from "react-router-dom";

export function MyResume() {
  const [resumeInfo, setResumeInfo] = useState();
  const { resumeId } = useParams();
  useEffect(() => {
    getResumeById();
  }, []);
  const getResumeById = () => {
    GlobalAPi.GetResumeByID(resumeId).then((res) => {
      setResumeInfo(res.data.data);
    });
  };
  const handlePrint = () => {
    const fullName = resumeInfo?.firstName + " " + resumeInfo?.lastName;
    document.title = fullName;
    window.print();
  };
  const handleShare = () => {
        const fullName = resumeInfo?.firstName + " " + resumeInfo?.lastName;
    if (navigator.share) {
      navigator
        .share({
          title: "CV of " + fullName,
          text: "Check out this awesome resume!",
          url: window.location.href,
        })
        .then(() => console.log("✅ Shared successfully"))
        .catch((err) => console.error("❌ Share failed:", err));
    } else {
      alert("Web Share not supported in this browser.");
    }
  };
  return (
    <ResumeContextInfo.Provider
      value={{
        resumeInfo,
        setResumeInfo,
      }}
    >
      <div id="no-print">
        <Header />
        <div className="my-10 mx-10 md:mx-20 lg:mx-36">
          <h2 className="font-bold text-3xl text-center">
            Congrats! This is Your resume
          </h2>
          <p className="text-gray-400 text-sm  text-center">
            Now You can Download your Resume or Share With friends{" "}
          </p>
          <div className="py-10 px-44 flex justify-between items-center">
            <Button className={"cursor-pointer"} onClick={handlePrint}>
              Download
            </Button>
            <Button onClick={handleShare} className={"cursor-pointer"}>Share</Button>
          </div>
        </div>
      </div>
      <div
        id="print-part"
        className="my-10 mx-10 md:mx-20 lg:mx-36 print:m-0 print:p-0 print:h-screen print:w-full"
      >
        <ResumeSection />
      </div>
    </ResumeContextInfo.Provider>
  );
}
