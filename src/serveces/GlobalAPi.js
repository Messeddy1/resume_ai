import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_STRAPI_API_URL || "http://localhost:1337/api",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_STRAPI_API_KEY}`,
  },
});

const createResume = (resumeData) =>
  axiosClient.post("/user-resumes", { data: resumeData });
const GetResumesList = (userEmail) =>
  axiosClient.get("/user-resumes?filters[userEmail][$eq]=" + userEmail);
const GetResumeByID = (id) => axiosClient.get(`/user-resumes/${id}?populate=*`);
const UpdateResume = (id, data) =>
  axiosClient.put(`/user-resumes/${id}`, { data });
const DeleteResume = (id) => axiosClient.delete(`/user-resumes/${id}`);
export default { createResume, GetResumesList, GetResumeByID, UpdateResume,DeleteResume };
