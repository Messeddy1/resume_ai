import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ResumeContextInfo } from "@/context/ResumeContextInfo";
import GlobalAPi from "@/serveces/GlobalAPi";
import { Loader2 } from "lucide-react";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner"

export function PersonaleDetailsForm({ enabledNext }) {
  const { resumeInfo, setResumeInfo } = useContext(ResumeContextInfo);
  const [formData, setFormData] = useState({});
  const { resumeId } = useParams();
  const [loading, setLoading] = useState(false);

  const onInputChange = (e) => {
    enabledNext(false);
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    setResumeInfo({
      ...resumeInfo,
      [name]: value,
    });
  };

  const onSave = (e) => {
    e.preventDefault();
    setLoading(true);
    const data={
      firstName:formData.firstName,
      lastName:formData.lastName,
      jobeTitle:formData.jobeTitle,
      address:formData.address,
      email:formData.email,
      phone:formData.phone
    }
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
      <h2 className="font-bold text-lg">Personal Details</h2>
      <p className="text-sm">Get started with the basic information</p>
      <form onSubmit={onSave}>
        <div className="grid grid-cols-2 gap-5 my-5">
          <div>
            <label className="text-sm" htmlFor="firstName">
              First Name
            </label>
            <Input
              onChange={onInputChange}
              required
              type="text"
              id="firstName"
              name="firstName"
              placeholder="EX: Jhon"
              value={resumeInfo?.firstName}
            />
          </div>
          <div>
            <label className="text-sm" htmlFor="lastName">
              Last Name
            </label>
            <Input
              onChange={onInputChange}
              required
              type="text"
              id="lastName"
              name="lastName"
              placeholder="EX: Doe"
              value={resumeInfo?.lastName}
            />
          </div>
          <div className="col-span-2">
            <label className="text-sm" htmlFor="jobTitle">
              Job Title
            </label>
            <Input
              onChange={onInputChange}
              required
              type="text"
              id="jobTitle"
              name="jobeTitle"
              placeholder="EX: Full stack developer"
              value={resumeInfo?.jobeTitle }
            />
          </div>
          <div className="col-span-2">
            <label className="text-sm" htmlFor="address">
              Address
            </label>
            <Input
              onChange={onInputChange}
              required
              type="text"
              id="address"
              name="address"
              placeholder="EX: 123 Main St, Casablanca, Morocco"
              value={resumeInfo?.address}
            />
          </div>
          <div>
            <label className="text-sm" htmlFor="phone">
              Phone Number
            </label>
            <Input
              onChange={onInputChange}
              required
              type="tel"
              id="phone"
              name="phone"
              placeholder="EX: 0678987656"
              value={resumeInfo?.phone}
            />
          </div>
          <div>
            <label className="text-sm" htmlFor="email">
              Email
            </label>
            <Input
              onChange={onInputChange}
              required
              type="email"
              id="email"
              name="email"
              placeholder="EX: jhondoe@gmail.com"
              value={resumeInfo?.email}
            />
          </div>
        </div>
        <div className="">
          <Button disabled={loading} className="cursor-pointer w-full" type="submit">
            {loading ? <Loader2 className="animate-spin" /> : "Save"}
          </Button>
        </div>
      </form>
    </div>
  );
}
