import React from "react";

export function Languages({ resumeinfo }) {
  return (
    <div className="my-6 capitalize">
      <h2
        style={{ color: resumeinfo?.themeColor }}
        className="text-center font-bold text-sm mb-2"
      >
        Languages
      </h2>
      <hr style={{ borderColor: resumeinfo?.themeColor }} />
      <div className="">
        {resumeinfo?.languages?.map((language, index) => (
          <div
            key={index}
            className="my-4 flex items-center justify-start"
          >
            <h2 className=" text-xs font-bold" style={{ color: resumeinfo?.themeColor }}>
              {language?.language} :{" "}
              <span style={{ color: "black" }} className="text-xs font-normal  ms-1">{language?.level}</span>
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}
