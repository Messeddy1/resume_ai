import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ResumeContextInfo } from "@/context/ResumeContextInfo";
import { getResumeSummary } from "@/serveces/GeminiAI";
import GlobalAPi from "@/serveces/GlobalAPi";
import { Loader2, Sparkles } from "lucide-react";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

export function Summary({ enabledNext }) {
  const { resumeInfo, setResumeInfo } = useContext(ResumeContextInfo);
  const prompt = `Act as a professional resume writer.

I am creating a resume for the job title: ${resumeInfo.jobeTitle}. I have mid-level experience (around 2-4 years). Please generate 3 strong, professional resume summaries that are each 4 to 5 lines long.

Each summary should:
- Be concise and impactful.
- Emphasize technical skills (especially front-end & back-end experience).
- Mention problem-solving, collaboration, or achievements.
- Be ATS-friendly and written in a professional tone.

Avoid repeating phrases and ensure each summary has a slightly different focus: (1) versatility, (2) results, and (3) technical depth.

Return only the 3 summaries clearly separated. No explanation.
`;
const [summary, setSummary] = useState(resumeInfo.summary || "");
  // useEffect(() => {
  //   if (resumeInfo.summary) {
  //     setSummary(resumeInfo.Summary);
  //   }
  // }, []);
  // console.log(resumeInfo.summary);
  
  const { resumeId } = useParams();
  const [loading, setLoading] = useState(false);
  const [Ailoading, setAILoading] = useState(false);
  const [sammaryAI, setSammaryAI] = useState([]);
  const handleSummaryChange = (e) => {
    enabledNext(false);
    const value = e.target.value;
    setSummary(value);
    setResumeInfo({
      ...resumeInfo,
      summary: value,
    });
  };
  const handleGenerate = async () => {
    setAILoading(true);
    const result = await getResumeSummary(prompt);

    const summaries = JSON.parse(result);
    setSammaryAI(summaries);
    setAILoading(false);
  };

  const onSave = (e) => {
    e.preventDefault();
    setLoading(true);
    const data = {
      summary: summary,
    };
    GlobalAPi.UpdateResume(resumeId, data)
      .then((res) => {
        enabledNext(true);
        toast(res.data.message || "Summary updated successfully");
      })
      .catch((err) => {
        toast.error(
          err.response?.data?.error?.message || "Failed to update summary"
        );
        enabledNext(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const handleSelectSummary = (selectedSummary) => {
    setSummary(selectedSummary);
    setResumeInfo({
      ...resumeInfo,
      summary: selectedSummary,
    });
    enabledNext(false);
  };
  return (
    <div className="p-5 bg-white rounded-lg shadow-md border-t-primary border-t-4 mt-10">
      <h2 className="font-bold text-lg">Summary</h2>
      <p className="text-sm">Please provide a brief summary about yourself.</p>
      <div className=" mt-7">
        <div className="flex justify-between items-end">
          <label htmlFor="summary">Add Summary</label>
          <Button
            disabled={Ailoading}
            onClick={handleGenerate}
            className={"cursor-pointer "}
            size={"sm"}
            variant={"outline"}
          >
            {Ailoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Sparkles className="mr-2" />
            )}
            Generate Summary
          </Button>
        </div>
      </div>
      <form onSubmit={onSave}>
        <div className="w-full my-5">
          <Textarea
            onChange={handleSummaryChange}
            required
            id="summary"
            name="summary"
            placeholder="EX: A brief summary about yourself"
            value={summary}
          />
        </div>
        <div className="">
          <Button
            disabled={loading}
            className="cursor-pointer w-full"
            type="submit"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Save"}
          </Button>
        </div>
      </form>
      <div className="flex flex-col justify-center gap-4 mt-6">
        {sammaryAI &&
          sammaryAI.map((summary, index) => (
            <div
              onClick={() => handleSelectSummary(summary)}
              key={index}
              className="cursor-pointer bg-white border border-gray-200 rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="font-semibold text-lg mb-2 text-primary">
                AI Summary {index + 1}
              </h3>
              <p className=" text-sm leading-relaxed">{summary}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
