import { MoreVertical, Notebook } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import cv from "../../../src/assets/cv.webp";
import GlobalAPi from "@/serveces/GlobalAPi";
import { toast } from "sonner";
import { useState } from "react";
import DeleteResumeDialog from "./DeleteResumeDialog";
import ResumeDropdownMenu from "./ResumeDropdownMenu";

export default function ResumeList({ resumes, refreshData }) {
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const navigate = useNavigate();

  const handleDelete = () => {
    GlobalAPi.DeleteResume(resumes.documentId)
      .then((res) => {
        toast.success("Resume deleted successfully");
        refreshData();
      })
      .catch((error) => {
        console.log(error);
        toast.error("Field to delete");
      });
  };

  return (
    <div>
      <Link to={`/dashboard/resume/${resumes.documentId}/edit`}>
        <div
          style={{ borderColor: resumes.themeColor }}
          className={`p-14 bg-secondary rounded-t-lg flex justify-center items-center h-[280px] cursor-pointer border-t-4 hover:scale-105 hover:shadow-md transition-all bg-gradient-to-b from-purple-100 via-purple-200 to-blue-200`}
        >
          <img src={cv} alt="logo" width={80} height={80} />
        </div>
      </Link>
      <div
        className="flex justify-between items-center text-white rounded-b-lg p-3"
        style={{ backgroundColor: resumes.themeColor }}
      >
        <h2 className="my-2 text-center">{resumes.title}</h2>

        <ResumeDropdownMenu
          onView={() => navigate(`/resume/${resumes.documentId}/view`)}
          onEdit={() =>
            navigate(`/dashboard/resume/${resumes.documentId}/edit`)
          }
          onDownload={() => navigate(`/resume/${resumes.documentId}/view`)}
          onDelete={() => setOpenDeleteDialog(true)}
        />
      </div>

      <DeleteResumeDialog
        open={openDeleteDialog}
        onOpenChange={setOpenDeleteDialog}
        onConfirm={handleDelete}
      />
    </div>
  );
}
