import React, { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ResumeContextInfo } from "@/context/ResumeContextInfo";
import { useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import GlobalAPi from "@/serveces/GlobalAPi";
import { toast } from "sonner";

export function Languages({ enabledNext }) {
  const { resumeInfo, setResumeInfo } = useContext(ResumeContextInfo);
  const { resumeId } = useParams();
  const [loading, setLoading] = useState(false);
  const [languages, setLanguages] = useState([
    {
      language: "",
      level: "",
    },
  ]);

  const levels = ["Native", "Fluent", "Good", "Basic", "Beginner"];

  useEffect(() => {
    if (resumeInfo?.languages && resumeInfo?.languages.length > 0) {
      setLanguages(resumeInfo.languages);
    }
  }, [resumeInfo?.languages]);

  const addLanguage = () => {
    const updated = [
      ...languages,
      {
        language: "",
        level: "",
      },
    ];
    setLanguages(updated);
    setResumeInfo({ ...resumeInfo, languages: updated });
  };

  const handleChange = (index, field, value) => {
    enabledNext(false);
    const updated = [...languages];
    updated[index][field] = value;
    setLanguages(updated);
    setResumeInfo({ ...resumeInfo, languages: updated });
  };

  const removeLanguage = (indexToRemove) => {
    enabledNext(false);
    const updated = languages.filter((_, i) => i !== indexToRemove);
    setLanguages(updated);
    setResumeInfo({ ...resumeInfo, languages: updated });
  };

  const onSave = (e) => {
    e.preventDefault();
    const cleaned = languages.map(({ id, ...rest }) => ({ ...rest }));

    const data = {
      languages: cleaned,
    };

    setLoading(true);
    GlobalAPi.UpdateResume(resumeId, data)
      .then((res) => {
        enabledNext(true);
        toast(res.data.message || "Languages updated successfully");
      })
      .catch((err) => {
        toast.error(
          err.response?.data?.error?.message || "Failed to update languages"
        );
        enabledNext(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="p-5 bg-white rounded-lg shadow-md border-t-primary border-t-4 mt-10">
      <h2 className="font-bold text-lg">Languages</h2>
      <p className="text-sm mb-5">
        Add the languages you speak and your proficiency level.
      </p>

      {languages.map((lang, index) => (
        <form
          onSubmit={onSave}
          key={index}
          className="my-5 shadow-md border p-5 rounded-lg"
        >
          <h3 className="text-lg font-semibold mb-2 text-primary">
            Language {index + 1}
          </h3>

          <div className="grid grid-cols-2 gap-5 my-5">
            <div>
              <Input
                required
                type="text"
                placeholder="Language Name"
                value={lang.language}
                onChange={(e) =>
                  handleChange(index, "language", e.target.value)
                }
              />
            </div>

            <div>
              <select
                required
                className="w-full border rounded-md px-3 py-2 text-sm"
                value={lang.level}
                onChange={(e) => handleChange(index, "level", e.target.value)}
              >
                <option value="">Select proficiency</option>
                {levels.map((level, i) => (
                  <option key={i} value={level}>
                    {level}
                  </option>
                ))}
              </select>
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
            {languages.length > 1 && (
              <Button
                type="button"
                onClick={() => removeLanguage(index)}
                variant="destructive"
                size="sm"
              >
                Remove Language
              </Button>
            )}
            <Button variant="outline" type="button" onClick={addLanguage}>
              + Add Language
            </Button>
          </div>
        </form>
      ))}
    </div>
  );
}
