import React from "react";

export function Educational({ resumeInfo }) {
  return (
    <div className="my-6 capitalize">
      <h2
        style={{ color: resumeInfo?.themeColor }}
        className="text-center font-bold text-sm mb-2"
      >
        Education
      </h2>
      <hr style={{ borderColor: resumeInfo?.themeColor }} />
      {resumeInfo?.education?.map((edu, index) => (
        <div key={index} className="my-5">
          <h2
            className="font-bold text-sm"
            style={{ color: resumeInfo?.themeColor }}
          >
            {edu?.degree}
          </h2>
          <h2 className="flex justify-between items-center text-xs ">
            {edu?.institution} {edu.institution ? "in" : null} {edu?.city}
            <span>
              {edu?.startDate} {edu.startDate ? "in" : null} {edu.currently ? "present" : edu.endDate}
            </span>
          </h2>
          <p className="text-xs my-2 ">{edu?.description}</p>
        </div>
      ))}
    </div>
  );
}
