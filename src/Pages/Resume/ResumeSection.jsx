import { ResumeContextInfo } from "@/context/ResumeContextInfo";
import React, { useContext } from "react";
import { PersonaleDetails } from "./Components/Preview/PersonaleDetails";
import { Summary } from "./Components/Preview/Summary";
import { ProfessionalExperinece } from "./Components/Preview/ProfessionalExperinece";
import { Educational } from "./Components/Preview/Educational";
import { Skills } from "./Components/Preview/Skills";
import { Languages } from "./Components/Preview/Languages";

export function ResumeSection() {
  const { resumeInfo } = useContext(ResumeContextInfo);

  return (
    <div
      className="shadow-lg p-14 h-full border-t-[20px] "
      style={{ borderColor: resumeInfo?.themeColor }}
    >
      {/* personal details */}
      <PersonaleDetails resumeInfo={resumeInfo} />
      {/* summary */}
      <Summary resumeInfo={resumeInfo} />
      {/* professional experience */}
      <ProfessionalExperinece resumeInfo={resumeInfo} />
      {/* educational */}
      <Educational resumeInfo={resumeInfo} />
      {/* skills */}
      <Skills resumeinfo={resumeInfo} />
      {/* languages */}
      <Languages resumeinfo={resumeInfo} />
    </div>
  );
}
