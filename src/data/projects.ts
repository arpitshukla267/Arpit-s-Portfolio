import { Project } from '../types';
import hero5 from '../assets/hero5.jpeg';
import dashboard from '../assets/arpit-dashboard.png';
import logo from '../assets/logo.png';

export const projects: Project[] = [
  {
    id: 0,
    title: "Snapsite",
    description:
      "A drag-and-drop website builder that lets users create, publish, and share reusable templates, with each template clearly showing the creator’s name.",
    image:
      "https://i.pinimg.com/736x/4d/dc/d5/4ddcd52224a837fa8809a8de849fe6d6.jpg",
    category: "web",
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
    title: "Arpit's Dashboard",
    description:
      "My dashboard lets me check and reply to project inquiries, manage my work, and customize the UI and its elements.",
    image: dashboard,
    category: "web",
    technologies: ["MongoDB", "Express", "React", "NodeJs"],
    liveUrl: "https://arpit-s-dashboard.vercel.app/showcase",
    githubUrl: "https://bundelkhandchamberofcommerce.com/",
  },
  {
    id: 3,
    title: "Camperz - A Camping App",
    description:
      "A comprehensive camping app that helps users find campsites, plan trips, and share experiences with a community of outdoor enthusiasts.",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    category: "web",
    technologies: ["NextJs", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://camperz-three.vercel.app/",
    githubUrl: "https://github.com/arpitshukla267/camperz",
  },
  {
    id: 4,
    title: "KnectHotel",
    description:
      "A hotel management platform built for a client, featuring guest onboarding, reservation handling, service requests, hotel operations tools, and a clean modern interface optimized for both mobile and desktop.",
    image: logo,
    category: "web",
    technologies: ["NextJs", "Javascript", "Tailwind CSS", "Framer-Motion"],
    liveUrl: "https://knect-hotel.vercel.app/",
    githubUrl: "https://github.com/arpitshukla267/AI-Assistant",
  },
  // {
  //   id: 4,
  //   title: "Surpriselly - A Gifting App",
  //   description:
  //     "Your one stop gifting destination - surprieses delivered with love.",
  //   image: "https://images.pexels.com/photos/264771/pexels-photo-264771.jpeg",
  //   category: "web",
  //   technologies: ["React", "Javascript", "Tailwind", "Framer-Motion"],
  //   liveUrl: "https://surpriselly.vercel.app/",
  //   githubUrl: "https://github.com/arpitshukla267/Surpriselly",
  // },
  // {
  //   id: 5,
  //   title: "Gunno Media Productions - Portfolio",
  //   description:
  //     "A sleek portfolio website built for a media production team to showcase projects, services, and client collaborations with responsive layouts and dynamic animations.",
  //   image:
  //     "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1lZGlhJTIwcHJvZHVjdGlvbnxlbnwwfHwwfHx8MA%3D%3D",
  //   category: "web",
  //   technologies: ["React", "Javascript", "Tailwind", "Framer-Motion"],
  //   liveUrl: "https://gunno-media-production.vercel.app/",
  //   githubUrl: "https://github.com/arpitshukla267/Gunno-Media-Production",
  // },
  {
    id: 5,
    title: "AI Assistant",
    description:
      "An AI-powered assistant dashboard featuring voice interaction, task automation, and integrated widgets for weather, notes, and reminders in a modern interface.",
    image:
      "https://media.istockphoto.com/id/1646708089/photo/business-chatting-a-smart-ai-using-an-artificial-intelligence-chatbot-developed-with-ai-robot.webp?a=1&b=1&s=612x612&w=0&k=20&c=tgn0kQY0xWmICNuX0GeQtawqgnNKD8MWlnSqWodMUjY=",
    category: "web",
    technologies: ["JavaScript", "HTML", "CSS"],
    liveUrl: " https://arpitshukla267.github.io/AI-Assistant/",
    githubUrl: "https://github.com/arpitshukla267/AI-Assistant",
  },
];
