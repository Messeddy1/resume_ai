import React, { useEffect, useState } from "react";

import { FormSection } from "./FormSection";
import { ResumeSection } from "./ResumeSection";
import { ResumeContextInfo } from "@/context/ResumeContextInfo";
import GlobalAPi from "@/serveces/GlobalAPi";
import { toast } from "sonner";
import { useParams } from "react-router-dom";

export default function EditResume() {
  const [resumeInfo, setResumeInfo] = useState();
  const params = useParams();
  useEffect(() => {
    getResumeById();
  }, [params.resumeId]);
  const getResumeById = () =>
    GlobalAPi.GetResumeByID(params.resumeId)
      .then((res) => {
        setResumeInfo(res.data.data);        
      })
      .catch((err) => {
        toast.error(
          err.response?.data?.error?.message || "Failed to fetch resume data"
        );
      });
  return (
    <ResumeContextInfo.Provider
      value={{
        setResumeInfo,
        resumeInfo,
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 p-10 gap-10">
        {/* form section */}
        <FormSection />
        {/* resume section */}
        <ResumeSection />
      </div>
    </ResumeContextInfo.Provider>
  );
}
