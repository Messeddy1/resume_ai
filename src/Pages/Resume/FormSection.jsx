import React, { useContext, useState } from "react";
import { PersonaleDetailsForm } from "./Components/Forms/PersonaleDetailsForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Home, LayoutGrid } from "lucide-react";
import { Summary } from "./Components/Forms/Summary";
import { ProfessionalExperience } from "./Components/Forms/ProfessionalExperience";
import { Education } from "./Components/Forms/Education";
import { Skills } from "./Components/Forms/Skills";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Languages } from "./Components/Forms/Languages";
import { ThemeColorButton } from "./Components/ThemeColorButton";

export function FormSection() {
  const navigat = useNavigate();
  const [activeForm, setActiveForm] = useState(1);
  const [enabledNext, setEnabledNext] = useState(false);
  const { resumeId } = useParams();
  return (
    <div>
      <div className=" flex justify-between items-center px-10">
        <div className="flex items-center gap-2">
          {" "}
          <Link to={"/dashboard"}>
            {" "}
            <Button
              className="cursor-pointer flex items-center gap-2"
              size="sm"
            >
              <Home />
            </Button>
          </Link>
          <ThemeColorButton />
        </div>

        <div className="flex gap-2">
          {activeForm > 1 && (
            <Button
              size={"sm"}
              className={"flex items-center gap-2 cursor-pointer"}
              onClick={() => setActiveForm(activeForm - 1)}
            >
              <ArrowLeft />
            </Button>
          )}
          <Button
            disabled={!enabledNext}
            onClick={() => setActiveForm(activeForm + 1)}
            size={"sm"}
            className={"flex items-center gap-2 cursor-pointer"}
          >
            Next <ArrowRight />
          </Button>
        </div>
      </div>

      {activeForm === 1 ? (
        <PersonaleDetailsForm enabledNext={(v) => setEnabledNext(v)} />
      ) : activeForm === 2 ? (
        <Summary enabledNext={(v) => setEnabledNext(v)} />
      ) : activeForm === 3 ? (
        <ProfessionalExperience enabledNext={(v) => setEnabledNext(v)} />
      ) : activeForm === 4 ? (
        <Education enabledNext={(v) => setEnabledNext(v)} />
      ) : activeForm === 5 ? (
        <Skills enabledNext={(v) => setEnabledNext(v)} />
      ) : activeForm === 6 ? (
        <Languages enabledNext={(v) => setEnabledNext(v)} />
      ) : (
        navigat(`/resume/${resumeId}/view`)
      )}
    </div>
  );
}
