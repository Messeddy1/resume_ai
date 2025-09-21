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

export function Education({ enabledNext }) {
  const { resumeInfo, setResumeInfo } = useContext(ResumeContextInfo);
  const { resumeId } = useParams();
  const [loading, setLoading] = useState(false);
  const [Ailoading, setAILoading] = useState(false);

  useEffect(() => {
    if (resumeInfo.education && resumeInfo.education.length > 0) {
      setEducations(resumeInfo.education);
    }
  }, [resumeInfo.education]);

  const [educations, setEducations] = useState([
    {
      degree: "",
      institution: "",
      city: "",
      startDate: null,
      endDate: null,
      description: "",
      currently: false,
    },
  ]);

  const addEducation = () => {
    const updateEducation = [
      ...educations,
      {
        degree: "",
        institution: "",
        city: "",
        startDate: "",
        endDate: "",
        description: "",
        currently: false,
      },
    ];
    setEducations(updateEducation);
    setResumeInfo({ ...resumeInfo, education: updateEducation });
  };

  const handleEducationChange = (index, field, value) => {
    enabledNext(false);
    const updateEducation = [...educations];
    updateEducation[index][field] = value;
    setEducations(updateEducation);
    setResumeInfo({ ...resumeInfo, education: updateEducation });
  };

  const removeEducation = (indexToRemove) => {
    enabledNext(false);
    const updateEducation = educations.filter(
      (_, index) => index !== indexToRemove
    );
    setEducations(updateEducation);
    setResumeInfo({ ...resumeInfo, education: updateEducation });
  };

  const onSave = (e) => {
    e.preventDefault();
    const cleanedEducation = educations.map(({ id, ...rest }) => ({
      ...rest,
      endDate: rest.currently || rest.endDate === "" ? null : rest.endDate,
    }));

    const data = {
      education: cleanedEducation,
    };
    setLoading(true);
    GlobalAPi.UpdateResume(resumeId, data)
      .then((res) => {
        enabledNext(true);
        toast(res.data.message || "Resume updated successfully");
      })
      .catch((err) => {
        toast.error(
          err?.response?.data?.error?.message || "Failed to update resume"
        );
        enabledNext(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleGenerate = async (index) => {
    const education = educations[index];
    const prompt = `I am writing a resume. Please write a strong, concise education description for a degree in "${
      education.degree
    }" at ${education.institution} in ${education.city} from ${
      education.startDate
    } to ${
      education.currently ? "Present" : education.endDate
    }. Highlight academic focus, relevant coursework, honors or achievements, and extracurricular involvement if applicable. ⚠️ Return the result as a JSON object with only one key called "description".`;

    setAILoading(true);
    try {
      const result = await getResumeSummary(prompt);
      const desc = JSON.parse(result);

      const updateEducation = [...educations];
      updateEducation[index].description = desc.description;

      setEducations(updateEducation);
      setResumeInfo({ ...resumeInfo, education: updateEducation });
    } catch (err) {
      toast.error("AI generation failed");
    } finally {
      setAILoading(false);
    }
  };

  return (
    <div className="p-5 bg-white rounded-lg shadow-md border-t-primary border-t-4 mt-10">
      <h2 className="font-bold text-lg">Education</h2>
      <p className="text-sm text-muted-foreground">
        Add your educational qualifications such as university degrees,
        institutes, and specializations.
      </p>
      {educations.map((edu, index) => (
        <form
          onSubmit={onSave}
          key={index}
          className="my-5 shadow-md border p-5 rounded-lg"
        >
          <h3 className="text-lg font-semibold mb-2 text-primary">
            Education {index + 1}
          </h3>
          <div className="grid grid-cols-2 gap-5 my-5">
            <div>
              <label className="text-sm" htmlFor={`degree-${index}`}>
                Degree
              </label>
              <Input
                required
                type="text"
                placeholder="Degree"
                value={edu.degree}
                id={`degree-${index}`}
                onChange={(e) =>
                  handleEducationChange(index, "degree", e.target.value)
                }
              />
            </div>
            <div>
              <label className="text-sm" htmlFor={`institution-${index}`}>
                Institution
              </label>
              <Input
                required
                type="text"
                placeholder="Institution"
                value={edu.institution}
                id={`institution-${index}`}
                onChange={(e) =>
                  handleEducationChange(index, "institution", e.target.value)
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
                value={edu.city}
                id={`city-${index}`}
                onChange={(e) =>
                  handleEducationChange(index, "city", e.target.value)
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
                value={edu.startDate}
                id={`startDate-${index}`}
                onChange={(e) =>
                  handleEducationChange(index, "startDate", e.target.value)
                }
              />
            </div>
            <div>
              <label className="text-sm" htmlFor={`endDate-${index}`}>
                End Date
              </label>
              <Input
                required={!edu.currently}
                type="date"
                value={edu.endDate}
                id={`endDate-${index}`}
                disabled={edu.currently}
                onChange={(e) =>
                  handleEducationChange(index, "endDate", e.target.value)
                }
              />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                id={`currently-${index}`}
                checked={edu.currently}
                onChange={(e) =>
                  handleEducationChange(index, "currently", e.target.checked)
                }
              />
              <label htmlFor={`currently-${index}`}>
                Currently Studying Here
              </label>
            </div>
            <div className="col-span-2">
              <div className="mb-5">
                <div className="flex justify-between items-end">
                  <label htmlFor={`description-${index}`}>
                    Add Description
                  </label>
                  <Button
                    disabled={Ailoading}
                    onClick={() => handleGenerate(index)}
                    className="cursor-pointer"
                    size="sm"
                    variant="outline"
                    type="button"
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
              <Textarea
                placeholder="Description"
                id={`description-${index}`}
                value={edu.description}
                onChange={(e) =>
                  handleEducationChange(index, "description", e.target.value)
                }
              />
            </div>
            <div className="col-span-2">
              <Button
                disabled={loading}
                className="cursor-pointer w-full"
                type="submit"
              >
                {loading ? <Loader2 className="animate-spin" /> : "Save"}
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 mt-4">
            {educations.length > 1 && (
              <Button
                type="button"
                onClick={() => removeEducation(index)}
                variant="destructive"
                size="sm"
              >
                Remove Education
              </Button>
            )}
            <Button variant="outline" type="button" onClick={addEducation}>
              + Add Education
            </Button>
          </div>
        </form>
      ))}
    </div>
  );
}
