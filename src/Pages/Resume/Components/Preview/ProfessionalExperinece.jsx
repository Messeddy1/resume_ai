import React from "react";

export function ProfessionalExperinece({ resumeInfo }) {
  return (
    <div className="my-6 capitalize">
      <h2
        style={{ color: resumeInfo?.themeColor }}
        className="text-center font-bold text-sm mb-2"
      >
        Professional Experience
      </h2>
      <hr style={{ borderColor: resumeInfo?.themeColor }} />
      {resumeInfo?.experience?.map((exp, index) => (
        <div key={index} className="my-5">
          <h2
            className="font-bold text-sm"
            style={{ color: resumeInfo?.themeColor }}
          >
            {exp?.title}
          </h2>
          <h2 className="flex justify-between items-center text-xs ">
            {exp?.company} {exp.company ? "in" : null} {exp?.city}
            <span>
              {exp?.startDate} {exp.startDate ? "-" : null} {exp.currently ? "present" : exp.endDate}
            </span>
          </h2>
          <p className="text-xs my-2 ">
            {exp?.description}
          </p>
        </div>
      ))}
    </div>
  );
}
