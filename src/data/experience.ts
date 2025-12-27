export interface Experience {
  company: string;
  role: string;
  duration: string;
  points: string[];
}

export const experience: Experience[] = [
  {
    company: "Tally Solutions",
    role: "Software Engineer Intern",
    duration: "May 2025 – Aug 2025",
    points: [
      "Developed a mobile app for BDO sales agents using React Native (frontend) and Node.js with TypeScript (backend)",
      "Designed and implemented RESTful APIs using Express.js and Sequelize ORM with MySQL",
      "Worked on an enterprise-level prebuilt codebase and extended backend modules",
      "Performed manual API testing using Postman",
      "Integrated encryption techniques for secure data communication",
      "Collaborated using Git and Bitbucket in a team environment"
    ]
  }
];
