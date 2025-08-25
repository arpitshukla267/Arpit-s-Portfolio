import { Project } from '../types';
import hero5 from '../assets/hero5.jpeg';

export const projects: Project[] = [
  {
    id: 1,
    title: "Arpit's Dashboard",
    description: 'My dashboard is a central place to check messages from project contact forms and easily upload, update, and organize my projects.',
    image: 'https://sdmntprwestus2.oaiusercontent.com/files/00000000-a190-61f8-8012-8d0511a527e5/raw?se=2025-08-25T10%3A46%3A40Z&sp=r&sv=2024-08-04&sr=b&scid=763cda99-471b-5d16-89be-447323c3ac4a&skoid=60f2aa1f-3685-43ee-be37-d8c8d08d5a64&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-08-24T18%3A58%3A31Z&ske=2025-08-25T18%3A58%3A31Z&sks=b&skv=2024-08-04&sig=1mvYg%2BCqJoReJr62fia3etkvmSHhPB%2BbcpwNKvyMJNs%3D',
    category: 'web',
    technologies: ['MongoDB', 'Express', 'React', 'NodeJs', 'Javascript', 'Tailwind CSS', 'Framer-Motion'],
    liveUrl: 'https://arpit-s-dashboard.vercel.app/',
    githubUrl: 'https://bundelkhandchamberofcommerce.com/',
  },
  {
    id: 2,
    title: 'Camperz - A Camping App',
    description: 'A comprehensive camping app that helps users find campsites, plan trips, and share experiences with a community of outdoor enthusiasts.',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'web',
    technologies: ['NextJs', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://camperz-three.vercel.app/',
    githubUrl: 'https://github.com/arpitshukla267/camperz'
  },
  {
    id: 3,
    title: 'Surpriselly - A Gifting App',
    description:
      'Your one stop gifting destination - surprieses delivered with love.',
    image:
      'https://images.pexels.com/photos/264771/pexels-photo-264771.jpeg',
    category: 'web',
    technologies: ['React', 'Javascript', 'Tailwind', 'Framer-Motion'],
    liveUrl: 'https://surpriselly.vercel.app/',
    githubUrl: 'https://github.com/arpitshukla267/Surpriselly',
  },
  {
    id: 4,
    title: 'Gunno Media Productions - Portfolio',
    description:
      'A sleek portfolio website built for a media production team to showcase projects, services, and client collaborations with responsive layouts and dynamic animations.',
    image:
      'https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1lZGlhJTIwcHJvZHVjdGlvbnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'web',
    technologies: ['React', 'Javascript', 'Tailwind', 'Framer-Motion'],
    liveUrl: 'https://gunno-media-production.vercel.app/',
    githubUrl: 'https://github.com/arpitshukla267/Gunno-Media-Production',
  },
  {
    id: 5,
    title: 'AI Assistant',
    description:
      'An AI-powered assistant dashboard featuring voice interaction, task automation, and integrated widgets for weather, notes, and reminders in a modern interface.',
    image:
      'https://media.istockphoto.com/id/1646708089/photo/business-chatting-a-smart-ai-using-an-artificial-intelligence-chatbot-developed-with-ai-robot.webp?a=1&b=1&s=612x612&w=0&k=20&c=tgn0kQY0xWmICNuX0GeQtawqgnNKD8MWlnSqWodMUjY=',
    category: 'web',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    liveUrl: ' https://arpitshukla267.github.io/AI-Assistant/',
    githubUrl: 'https://github.com/arpitshukla267/AI-Assistant',
  },
  {
    id: 6,
    title: 'Bundelkhand Chambers Of Commerce',
    description: 'Bundelkhand Chamber of Commerce is a regional business organization dedicated to promoting trade, industry, and entrepreneurship in the Bundelkhand region.',
    image: hero5,
    category: 'web',
    technologies: ['Next Js', 'Javascript', 'Tailwind CSS', 'Framer-Motion'],
    liveUrl: 'https://bundelkhandchamberofcommerce.com/',
    githubUrl: 'https://bundelkhandchamberofcommerce.com/',
  },
];