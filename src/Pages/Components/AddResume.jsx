import { Loader2, PlusSquare } from "lucide-react";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { v4 as uuidv4 } from "uuid";
import { useUser } from "@clerk/clerk-react";
import GlobalAPi from "@/serveces/GlobalAPi";
export function AddResume({refreshData}) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const onCreate = () => {
    const id = uuidv4();
    setLoading(true);
    const data = {
      resumeId: id,
      title,
      userEmail: user?.primaryEmailAddress?.emailAddress,
    };
    GlobalAPi.createResume(data)
      .then((resp) => {
        if(resp){
          setLoading(false);
          // navigate(`/dashboard/resume/${resp.data.data.resumeId}/edit`)
          setOpen(false)
          refreshData()
        }
      })
      .catch((error) => {
        console.error("Error creating resume:", error);
      });
  };
  return (
    <div>
      <div
        onClick={() => setOpen(true)}
        className="flex items-center justify-center  h-[280px] border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
      >
        <PlusSquare />
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Resume</DialogTitle>
            <DialogDescription>
              <p className="text-sm text-gray-500">
                Add Title For Your New Resume
              </p>
              <Input
                placeholder="Ex: “Frontend Developer Resume”"
                className={"my-2"}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </DialogDescription>
            <div className="flex justify-end space-x-2 mt-4">
              <Button variant={"ghost"} onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button disabled={!title || loading} onClick={() => onCreate()}>
                {loading ? <Loader2 className="animate-spin" /> : "Create"}
              </Button>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
