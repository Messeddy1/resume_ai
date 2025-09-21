import React from "react";

export function Skills({ resumeinfo }) {
  return (
    <div className="my-6 capitalize">
      <h2
        style={{ color: resumeinfo?.themeColor }}
        className="text-center font-bold text-sm mb-2"
      >
        Skills
      </h2>
      <hr style={{ borderColor: resumeinfo?.themeColor }} />
      <div className="grid grid-cols-2 my-2 gap-2">
        {resumeinfo?.skills?.map((skill, index) => (
          <div key={index} className="my-2 flex items-center justify-between">
            <h2 className=" text-xs" style={{ color: resumeinfo?.themeColor }}>
              {skill?.skillname}
            </h2>
            <div className="h-2 bg-gray-300 w-[120px] ">
              <div
                className="h-2 "
                style={{
                  backgroundColor: resumeinfo?.themeColor,
                  width: skill?.rating + "%",
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
