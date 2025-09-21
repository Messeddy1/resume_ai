import { Button } from "@/components/ui/button";
import { ResumeContextInfo } from "@/context/ResumeContextInfo";
import GlobalAPi from "@/serveces/GlobalAPi";
import { LayoutGrid } from "lucide-react";
import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function ThemeColorButton() {
  const { resumeId } = useParams();
  const { resumeInfo, setResumeInfo } = useContext(ResumeContextInfo);
  const [color, setColor] = useState("");
  const onsave = () => {
    const data = {
      themeColor: color,
    };
    GlobalAPi.UpdateResume(resumeId, data)
      .then((res) => {
        toast(res.data.message || "Resume updated successfully");
      })
      .catch((err) => {
        toast.error(
          err.response?.data?.error?.message || "Failed to update resume"
        );
      });
  };
  const [open, setOpen] = useState(false);
  const Colors = [
    "#EF4444", // Red-500
    "#F97316", // Orange-500
    "#F59E0B", // Amber-500
    "#EAB308", // Yellow-500
    "#84CC16", // Lime-500
    "#22C55E", // Green-500
    "#10B981", // Emerald-500
    "#14B8A6", // Teal-500
    "#06B6D4", // Cyan-500
    "#0EA5E9", // Sky-500
    "#3B82F6", // Blue-500
    "#6366F1", // Indigo-500
    "#8B5CF6", // Violet-500
    "#A855F7", // Purple-500
    "#D946EF", // Fuchsia-500
    "#EC4899", // Pink-500
    "#F43F5E", // Rose-500
    "#64748B", // Slate-500
    "#6B7280", // Gray-500
    "#000000", // Black
  ];
  const onclick = (col) => {
    setColor(col);
    setResumeInfo({ ...resumeInfo, themeColor: col });
  };
  return (
    <>
      <Popover>
        <PopoverTrigger>
          {" "}
          <Button
            className="cursor-pointer flex items-center gap-2"
            variant="outline"
            size="sm"
          >
            <LayoutGrid /> Theme
          </Button>
        </PopoverTrigger>
        <PopoverContent align={"top"}>
          {" "}
          {/* {/* <div className="absolute z-50 mt-2 -right-25 top-7 bg-white border shadow-md rounded-md p-4 min-w-[180px]"> */}
            <p className="text-sm font-medium text-gray-700">🎨 Colors</p>
          <div className="grid grid-cols-5 gap-3 mt-4 place-items-center">
            {Colors.map((col, index) => {
              const isActive = resumeInfo?.themeColor === col;
              return (
                <div
                  onClick={() => onclick(col)}
                  key={index}
                  className={`w-7 h-7 rounded-full cursor-pointer border hover:scale-110 transition-transform ${
                    isActive ? "border-red-600 scale-110" : ""
                  }`}
                  style={{ backgroundColor: col }}
                ></div>
              );
            })}
          </div>
          <Button
            onClick={onsave}
            className={"mt-2 w-full cursor-pointer"}
            type={"button"}
            size={"sm"}
          >
            Save{" "}
          </Button>
          {/* </div> */}
        </PopoverContent>
      </Popover>
    </>
  );
}
