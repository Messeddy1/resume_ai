import React, { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ResumeContextInfo } from "@/context/ResumeContextInfo";
import { useParams } from "react-router-dom";
import { Loader2, Sparkles } from "lucide-react";
import GlobalAPi from "@/serveces/GlobalAPi";
import { getResumeSummary } from "@/serveces/GeminiAI";
import { toast } from "sonner";

export function ProfessionalExperience({ enabledNext }) {
  const { resumeInfo, setResumeInfo } = useContext(ResumeContextInfo);

  const { resumeId } = useParams();
  const [loading, setLoading] = useState(false);
  const [Ailoading, setAILoading] = useState(false);
  useEffect(() => {
    if (resumeInfo.experience && resumeInfo.experience.length > 0) {
      setExperiences(resumeInfo.experience);
    }
  }, [resumeInfo.experience]);
  const [experiences, setExperiences] = useState([
    {
      title: "",
      company: "",
      city: "",
      startDate: "",
      endDate: "",
      description: "",
      currently: false,
    },
  ]);

  const addExperience = () => {
    const updatedExperiences = [
      ...experiences,
      {
        title: "",
        company: "",
        city: "",
        startDate: "",
        endDate: "",
        description: "",
        currently: false,
      },
    ];
    setExperiences(updatedExperiences);
    setResumeInfo({ ...resumeInfo, experience: updatedExperiences });
  };

  const handleExperienceChange = (index, field, value) => {
    enabledNext(false);
    const updatedExperiences = [...experiences];
    updatedExperiences[index][field] = value;
    setExperiences(updatedExperiences);
    setResumeInfo({ ...resumeInfo, experience: updatedExperiences });
  };

  const removeExperience = (indexToRemove) => {
    enabledNext(false);
    const updatedExperiences = experiences.filter(
      (_, index) => index !== indexToRemove
    );
    setExperiences(updatedExperiences);
    setResumeInfo({ ...resumeInfo, experience: updatedExperiences });
  };
  const onSave = (e) => {
    e.preventDefault();
    const cleanedExperiences = experiences.map(({ id, ...rest }) => ({
      ...rest,
      endDate: rest.currently || rest.endDate === "" ? null : rest.endDate,
    }));

    const data = {
      experience: cleanedExperiences,
    };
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
    setLoading(true);
  };
  const handleGenerate = async (index) => {
    const exp = experiences[index];
    const prompt = `I am writing a resume. Please write a strong, concise experience description for a mid-level "${
      exp.title
    }" at ${exp.company} in ${exp.city} from ${exp.startDate} to ${
      exp.currently ? "Present" : exp.endDate
    }. Highlight relevant technologies, responsibilities, achievements, and business impact. ⚠️ Return the result as a JSON object with only one key called "description".`;

    setAILoading(true);
    const result = await getResumeSummary(prompt);
    const desc = JSON.parse(result);
    const updatedExperiences = [...experiences];
    updatedExperiences[index].description = desc.description;

    setExperiences(updatedExperiences);
    setResumeInfo({ ...resumeInfo, experience: updatedExperiences });
    setAILoading(false);
  };

  return (
    <div className="p-5 bg-white rounded-lg shadow-md border-t-primary border-t-4 mt-10">
      <h2 className="font-bold text-lg">Professional Experience</h2>
      <p className="text-sm">
        Showcase your career journey by adding relevant roles, companies, and
        achievements.
      </p>
      {experiences.map((exp, index) => (
        <form
          onSubmit={onSave}
          key={index}
          className="my-5 shadow-md border p-5 rounded-lg"
        >
          <h3 className="text-lg font-semibold mb-2 text-primary">
            Experience {index + 1}
          </h3>
          <div className="grid grid-cols-2 gap-5 my-5">
            <div>
              <label className="text-sm" htmlFor={`title-${index}`}>
                Job Title
              </label>
              <Input
                required
                type="text"
                placeholder="Job Title"
                value={exp.title}
                id={`title-${index}`}
                onChange={(e) =>
                  handleExperienceChange(index, "title", e.target.value)
                }
              />
            </div>
            <div>
              <label className="text-sm" htmlFor={`company-${index}`}>
                Company
              </label>
              <Input
                required
                type="text"
                placeholder="Company"
                value={exp.company}
                id={`company-${index}`}
                onChange={(e) =>
                  handleExperienceChange(index, "company", e.target.value)
                }
              />
            </div>
            <div>
              <label className="text-sm" htmlFor={`city-${index}`}>
                City
              </label>
              <Input
                required
                type="text"
                placeholder="City"
                value={exp.city}
                id={`city-${index}`}
                onChange={(e) =>
                  handleExperienceChange(index, "city", e.target.value)
                }
              />
            </div>
            <div>
              <label className="text-sm" htmlFor={`startDate-${index}`}>
                Start Date
              </label>
              <Input
                required
                type="date"
                value={exp.startDate}
                id={`startDate-${index}`}
                onChange={(e) =>
                  handleExperienceChange(index, "startDate", e.target.value)
                }
              />
            </div>
            <div>
              <label className="text-sm" htmlFor={`endDate-${index}`}>
                End Date
              </label>
              <Input
                required
                type="date"
                value={exp.endDate}
                id={`endDate-${index}`}
                disabled={exp.currently}
                onChange={(e) =>
                  handleExperienceChange(index, "endDate", e.target.value)
                }
              />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                id={`currently-${index}`}
                checked={exp.currently}
                onChange={(e) =>
                  handleExperienceChange(index, "currently", e.target.checked)
                }
              />
              <label htmlFor={`currently-${index}`}>
                Currently Working Here
              </label>
            </div>
            <div className="col-span-2">
              <div className="mb-5">
                <div className="flex justify-between items-end">
                  <label htmlFor="summary">Add Description</label>
                  <Button
                    disabled={Ailoading}
                    onClick={() => handleGenerate(index)}
                    className={"cursor-pointer "}
                    size={"sm"}
                    variant={"outline"}
                  >
                    {Ailoading ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <Sparkles className="mr-2" />
                    )}
                    Generate Description
                  </Button>
                </div>
              </div>
              <label className="text-sm" htmlFor={`description-${index}`}>
                Description
              </label>
              <Textarea
                placeholder="Description"
                id={`description-${index}`}
                value={exp.description}
                onChange={(e) =>
                  handleExperienceChange(index, "description", e.target.value)
                }
              />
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
            {experiences.length > 1 && (
              <Button
                type="button"
                onClick={() => removeExperience(index)}
                variant="destructive"
                size="sm"
              >
                Remove Experience
              </Button>
            )}
            <Button variant={"outline"} type="button" onClick={addExperience}>
              + Add Experience
            </Button>
          </div>
        </form>
      ))}
    </div>
  );
}
