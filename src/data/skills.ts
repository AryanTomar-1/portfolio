export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      "Java",
      "JavaScript",
      "TypeScript",
      "Python",
      "SQL"
    ]
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      "React.js",
      "React Native",
      "Node.js",
      "Express.js"
    ]
  },
  {
    title: "Databases",
    skills: [
      "MongoDB",
      "MySQL"
    ]
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Bitbucket",
      "Postman",
      "VS Code"
    ]
  },
  {
    title: "Concepts",
    skills: [
      "Data Structures & Algorithms",
      "REST APIs",
      "WebSockets",
      "LLM Fundamentals (tokenization, embeddings, attention)"
    ]
  }
];
