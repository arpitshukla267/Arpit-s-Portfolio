import { Project } from "../types";
import dashboard from "../assets/arpit-dashboard.png";
import crmDashboard from "../assets/dashboard.webp";
import conbellHr from "../assets/conbell-hr.png";

export const projects: Project[] = [
  {
    id: 0,
    title: "Snapsite",
    description:
      "A drag-and-drop website builder that lets users create, publish, and share reusable templates, with each template clearly showing the creator’s name.",
    image:
      "https://i.pinimg.com/736x/4d/dc/d5/4ddcd52224a837fa8809a8de849fe6d6.jpg",
    category: "web",
    imagePosition: "center",
    technologies: [
      "NextJs",
      "Typescript",
      "Tailwind CSS",
      "NodeJs",
      "Express",
      "MongoDB",
    ],
    liveUrl: "https://snapsite-virid.vercel.app",
    githubUrl: "https://github.com/arpitshukla267/snapsite",
  },
  {
    id: 1,
    title: "Querymate",
    description:
      "An AI-powered chatbot platform that enables businesses to create custom chatbots using their own knowledge base. Supports RAG-based retrieval, vector search, and seamless LLM integration for accurate responses.(Uses Ollama for LLM and runs locally)",
    image:
      "https://i.pinimg.com/736x/06/6b/f4/066bf4b6ee61136bda6f7e8d8d710e8f.jpg",
    category: "web",
    imagePosition: "center",
    technologies: [
      "NextJs",
      "Tailwind CSS",
      "NodeJs",
      "Express",
      "PostgreSQL",
      "Pgvector",
      "Ollama",
    ],
    liveUrl: "https://querymate-lake.vercel.app/",
    githubUrl: "https://github.com/arpitshukla267/snapsite",
  },
  {
    id: 2,
    title: "Videha Overseas CRM",
    description:
      "A CRM dashboard built for Videha Overseas to manage leads, track client follow-ups, and handle day-to-day operations from one place.",
    image: crmDashboard,
    category: "web",
    imagePosition: "fill",
    technologies: [
      "NextJs",
      "NodeJs",
      "Express",
      "Resend",
      "CSV Parser",
      "MongoDB",
      "Cloudinary",
    ],
    liveUrl: "https://crm.videhaoverseas.com",
    githubUrl: "",
  },
  {
    id: 3,
    title: "Conbell Engineering - Recruitment Portal",
    description:
      "A recruitment portal built for Conbell Engineering to post openings, collect applications, and manage candidates through the hiring process.",
    image: conbellHr,
    category: "web",
    imagePosition: "bottom",
    technologies: [
      "NextJs",
      "NodeJs",
      "Express",
      "Resend",
      "MongoDB",
      "Cloudinary",
    ],
    liveUrl: "https://cms.conbellengineering.com/",
    githubUrl: "",
  },
  {
    id: 4,
    title: "Arpit's Dashboard",
    description:
      "My dashboard lets me check and reply to project inquiries, manage my work, and customize the UI and its elements.",
    image: dashboard,
    category: "web",
    imagePosition: "center",
    technologies: ["MongoDB", "Express", "React", "NodeJs"],
    liveUrl: "https://arpit-s-dashboard.vercel.app/showcase",
    githubUrl: "https://bundelkhandchamberofcommerce.com/",
  },
  {
    id: 5,
    title: "Camperz - A Camping App",
    description:
      "A comprehensive camping app that helps users find campsites, plan trips, and share experiences with a community of outdoor enthusiasts.",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    category: "web",
    imagePosition: "center",
    technologies: ["NextJs", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://camperz-three.vercel.app/",
    githubUrl: "https://github.com/arpitshukla267/camperz",
  },
  {
    id: 6,
    title: "AI Assistant",
    description:
      "An AI-powered assistant dashboard featuring voice interaction, task automation, and integrated widgets for weather, notes, and reminders in a modern interface.",
    image:
      "https://media.istockphoto.com/id/1646708089/photo/business-chatting-a-smart-ai-using-an-artificial-intelligence-chatbot-developed-with-ai-robot.webp?a=1&b=1&s=612x612&w=0&k=20&c=tgn0kQY0xWmICNuX0GeQtawqgnNKD8MWlnSqWodMUjY=",
    category: "web",
    imagePosition: "center",
    technologies: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://arpitshukla267.github.io/AI-Assistant/",
    githubUrl: "https://github.com/arpitshukla267/AI-Assistant",
  },
];
