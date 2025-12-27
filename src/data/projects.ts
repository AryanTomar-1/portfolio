export interface Project {
  title: string;
  description: string;
  tech: string[];
  features: string[];
  github?: string;
}

export const projects: Project[] = [
  {
    title: "AI Interview Question Generator",
    description:
      "LLM-powered platform to generate interview questions.",
    tech: ["React", "Node.js", "MongoDB", "LLM API"],
    features: [
      "Resume parsing with validation (name, email, phone)",
      "AI-generated interview questions",
      "Interviewer dashboard with search and sort",
      "MCQ support with timer-based auto submit"
    ],
    github: "https://github.com/AryanTomar-1/AI_generated_Interveiw_question_Frontend"
  },
  {
    title: "Live Polling System",
    description:
      "Real-time polling platform for classrooms using WebSockets.",
    tech: ["React", "Node.js", "Socket.IO"],
    features: [
      "Instant student responses",
      "Live chat with Participants & Chat tabs",
      "Teacher controls to kick out students",
      "Previous questions history"
    ],
    github: "https://github.com/AryanTomar-1/live_polling_frontend"
  },
  {
    title: "Ride Booking Web App",
    description:
      "Uber-like ride booking platform with maps and authentication.",
    tech: ["React", "Node.js", "MongoDB"],
    features: [
      "User and driver authentication",
      "User Book ride and driver accept ride",
      "User/Driver Location tracking",
      "Ride request & status management",
      "GoMap Maps API integration"
    ],
    github: "https://github.com/AryanTomar-1/Ride-Booking"
  },
  {
    title: "Network Virtualization",
    description:
      "Virtual network simulator with routing visualization.",
    tech: ["Python", "Pygame"],
    features: [
      "Weighted graph network representation",
      "Dijkstra’s algorithm for routing",
      "Dynamic node and connection visualization"
    ],
    github: "https://github.com/AryanTomar-1/network-visualization"
  }
];
