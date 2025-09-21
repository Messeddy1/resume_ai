import React from "react";

export function PersonaleDetails({ resumeInfo }) {
  return (
    <div className="capitalize">
      <h2
        className="text-center text-xl font-bold "
        style={{ color: resumeInfo?.themeColor }}
      >
        {resumeInfo?.firstName} {resumeInfo?.lastName}
      </h2>
      <h2 className="text-center text-sm font-medium">
        {resumeInfo?.jobeTitle}
      </h2>
      <h2
        className="text-center text-xs font-normal"
        style={{ color: resumeInfo?.themeColor }}
      >
        {resumeInfo?.address}
      </h2>
      <div className="flex justify-between items-center lowercase">
        <h2   style={{ color: resumeInfo?.themeColor }} className="font-normal text-xs" >{resumeInfo?.phone}</h2>
        <h2   style={{ color: resumeInfo?.themeColor }}  className="font-normal text-xs">{resumeInfo?.email}</h2>
  
      </div>
        <hr className="border-[1.5px] my-2" style={{borderColor:resumeInfo?.themeColor}} />
        
    </div>
  );
}
