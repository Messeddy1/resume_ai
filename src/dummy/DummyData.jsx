export default {
  firstName: "Ahmed",
  jobeTitle:"web developer",
  lastName: "Ben Khaled",
  email: "ahmed@example.com",
  phone: "+212612345678",
  address: "123 Main St, Casablanca, Morocco",
  themeColor: "#4A90E2",
  summary:
    "Full-stack web developer with 3+ years of experience building fast and modern web apps using React, Laravel, and MySQL. Passionate about performance, clean code, and user experience.",
  skills: [
    { id: 1, skillname: "React", rating: 80 },
    { id: 2, skillname: "Laravel", rating: 60 },
    { id: 3, skillname: "MySQL", rating: 70 },
    { id: 4, skillname: "Tailwind CSS", rating: 80 },
  ],
  education: [
       {
      id: 2,
      degree: "Master in Web Engineering",
      city: "Casablanca",
      institution: "EMSI",
      startDate: "2024",
      currently: true,
       endDate: null,
      description: "Specializing in web technologies and software engineering.",
    },
    {
      id: 1,
      degree: "Bachelor in Computer Science",
      city: "Rabat",
      institution: "Mohammed V University",
      startDate: "2022",
      endDate: "2024",
      currently: false,
      description: "Studying computer science with a focus on web development.",
    },
 
  ],
  experience: [
    {
      id: 1,
      title: "Full Stack Developer",
      company: "DigitalSouk",
      city: "Marakech",
      startDate: "2024-07",
      endDate: null,
      currently: true,
      description:
        "Working on e-commerce platforms using Laravel for the backend and React for the frontend. Integrating secure payment systems and optimizing database queries.",
    },
    {
      id: 2,
      title: "Frontend Developer",
      company: "TechSolutions",
      city: "Marrakech",
      startDate: "2023-01",
      endDate: "2024-06",
      currently: false,
      description:
        "Developed user interfaces using React and Tailwind CSS. Improved performance and user experience for key features.",
    },
  ],
  languages: [
    {
      id: 1,
      language: "Arabic",
      level: "Native",
    },
    {
      id: 2,
      language: "English",
      level: "Intermediate",
    },
    {
      id: 3,
      language: "French",
      level: "Good",
    },
  ],
};
