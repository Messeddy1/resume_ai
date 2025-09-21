import React, { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ResumeContextInfo } from "@/context/ResumeContextInfo";
import { useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import GlobalAPi from "@/serveces/GlobalAPi";
import { toast } from "sonner";

export function Skills({ enabledNext }) {
  const { resumeInfo, setResumeInfo } = useContext(ResumeContextInfo);
  const { resumeId } = useParams();
  const [loading, setLoading] = useState(false);
  const [skills, setSkills] = useState([
    {
      skillname: "",
      rating: 0,
    },
  ]);
  const stars = [1, 2, 3, 4, 5];

  useEffect(() => {
    if (resumeInfo?.skills && resumeInfo?.skills.length > 0) {
      setSkills(resumeInfo.skills);
    }
  }, [resumeInfo?.skills]);

  const addskill = () => {
    const updateSkills = [
      ...skills,
      {
        skillname: "",
        rating: 0,
      },
    ];
    setSkills(updateSkills);
    setResumeInfo({ ...resumeInfo, skills: updateSkills });
  };

  const handleSkillsChange = (index, field, value) => {
    enabledNext(false);
    const updateSkills = [...skills];
    updateSkills[index][field] = value;
    setSkills(updateSkills);
    setResumeInfo({ ...resumeInfo, skills: updateSkills });    
  };


  const removeSkill = (indexToRemove) => {
    enabledNext(false);
    const updateSkills = skills.filter((_, index) => index !== indexToRemove);
    setSkills(updateSkills);
    setResumeInfo({ ...resumeInfo, skills: updateSkills });
  };

  const onSave = (e) => {
    e.preventDefault();
    const cleanedSkills = skills.map(({ id, ...rest }) => ({
      ...rest,
    }));

    const data = {
      skills: cleanedSkills,
    };

    setLoading(true);
    GlobalAPi.UpdateResume(resumeId, data)
      .then((res) => {
        enabledNext(true);
        toast(res.data.message || "Resume updated successfully");
      })
      .catch((err) => {
        toast.error(
          err.response?.data?.error?.message || "Failed to update resume"
        );
        enabledNext(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="p-5 bg-white rounded-lg shadow-md border-t-primary border-t-4 mt-10">
      <h2 className="font-bold text-lg">Skills</h2>
      <p className="text-sm mb-5">
        Please enter your skills below. Add relevant abilities that highlight
        your experience and strengths.
      </p>

      {skills.map((skill, index) => (
        <form
          onSubmit={onSave}
          key={index}
          className="my-5 shadow-md border p-5 rounded-lg"
        >
          <h3 className="text-lg font-semibold mb-2 text-primary">
            Skill {index + 1}
          </h3>

          <div className="grid grid-cols-2 gap-5 my-5">
            <div>
              <Input
                required
                type="text"
                placeholder="Skill Name"
                value={skill.skillname}
                id={`Skillname-${index}`}
                onChange={(e) =>
                  handleSkillsChange(index, "skillname", e.target.value)
                }
              />
            </div>

            <div className="flex justify-center items-center bg-white rounded-lg shadow-lg ">
              {stars.map((star) => {
                const percentValue = star * 20;
                return (
                  <label
                    key={star}
                    className={`float-right cursor-pointer text-[30px] transition-colors duration-300 ${
                      percentValue <= (skill.rating || 0)
                        ? "text-purple-700"
                        : "text-gray-300"
                    }`}
                    onClick={() =>
                      handleSkillsChange(index, "rating", percentValue)
                    }
                  >
                    &#9733;
                  </label>
                );
              })}
            </div>

            <div className="col-span-2">
              <Button
                disabled={loading}
                className="cursor-pointer w-full"
                required
                type="submit"
              >
                {loading ? <Loader2 className="animate-spin" /> : "Save"}
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 mt-4">
            {skills.length > 1 && (
              <Button
                type="button"
                onClick={() => removeSkill(index)}
                variant="destructive"
                size="sm"
              >
                Remove Skill
              </Button>
            )}
            <Button variant="outline" type="button" onClick={addskill}>
              + Add Skill
            </Button>
          </div>
        </form>
      ))}
    </div>
  );
}
