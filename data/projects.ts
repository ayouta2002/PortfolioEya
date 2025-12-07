export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  LinkedinUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  galleryImages?: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "SkillBridge",
    description:
      "AI-powered skill exchange platform. Features intelligent event recommendations based on user history, automatic event description generation using AI, Groq integration, and an interactive chatbot assistant.",
    technologies: ["React", "Express", "Node.js", "Groq AI"],
    githubUrl: "https://github.com/InnovativeSquad-PI-4TWIN4/PiWebInovativeSquad.git",
    imageUrl: "/skillbridge.png",
    galleryImages: ["/pi (1).png","pi (2).png", "pi (3).png", "pi (4).png","pi (5).png","pi (6).png","pi (7).png","pi (8).png","pi (9).png","pi (10).png","pi (11).png","pi (12).png","pi (13).png","pi (14).png","pi (15).png","pi (16).png","pi (17).png","pi (18).png","pi (19).png","pi (20).png"],
  },
  {
    id: 2,
    title: "EcoEvent",
    description:
      "Eco-friendly event management platform developed with Laravel and MySQL. Enables the creation and organization of sustainable events, with a full user and event management system.",
    technologies: ["Laravel", "PHP", "MySQL"],
    githubUrl: "https://github.com/PrimeDevsTwin4/EcoEvents",
    imageUrl: "/echoevent.png",
    galleryImages: ["/1.jpg", "/2.jpg", "/3.jpg","/4.jpg","/5.jpg","/6.jpg","/7.jpg","/8.jpg","/9.jpg","/10.jpg","/11.jpg","/12.jpg","/13.jpg"],
  },
  {
    id: 3,
    title: "Easy-Trip",
    description:
      "Travel booking application built using a microservices architecture. Allows users to search, compare, and book trips with a smooth and scalable backend integration.",
    technologies: ["Angular", "Spring Boot", "Microservices"],
    githubUrl: "https://github.com/InnovativeSquad-PI-4TWIN4/MicroService.git",
    imageUrl: "/easy-trip.png",
  },
  {
    id: 4,
    title: "EchoNet",
    description:
      "A social networking platform designed for university students. Provides tools for collaboration, post sharing, and academic networking within a secure and intuitive ecosystem.",
    technologies: ["Django", "Python", "PostgreSQL"],
    githubUrl: "https://github.com/PrimeDevsTwin4/EchoNet.git",
    imageUrl: "/echonet.png",
    liveUrl: "echonet.mp4",

  },
  {
    id: 5,
    title: "SushiMia",
    description:
      "A multi-platform restaurant application (desktop, web, and mobile). Includes menu management, order processing, and customer tracking with a unified user experience across all devices.",
    technologies: ["Java", "PHP", "Flutterflow"],
    githubUrl: "https://github.com/eya-benslimen/SushiMia",
    imageUrl: "/sushimiapic.png",
    galleryImages: ["/sushi (1).png", "/sushi (2).png", "/sushi (3).png", "/sushi (4).png", "sushi (5).png","sushi (6).png"],

  },
  {
    id: 6,
    title: "Co_SpaX",
    description:
      "Smart coworking space management system. Provides real-time room booking, resource allocation, and occupancy tracking using C++, Qt, and Arduino integration.",
    technologies: ["C++", "Qt Creator", "Arduino"],
    githubUrl: "https://github.com/Azza0411/Smart-Coworking-Spaces_2A22.git",
    imageUrl: "/Co_space.png",
  },
  {
    id: 7,
    title: "2D Game",
    description:
      "A 2D video game developed in C using SDL, combining low-level programming with game mechanics. Includes Arduino integration for custom hardware-based controls.",
    technologies: ["C", "SDL", "Arduino"],
    githubUrl: "https://github.com/fersihela/Projet.git",
    imageUrl: "/2D.jpg",
    liveUrl: "/demo 2D.mp4",
  },
  {
    id: 8,
    title: "Anti-Phobia",
    description:
      "Innovative mental health and wellness platform selected among the Top 10 ESPRIT Projects of 2023. Includes medical appointment booking, wellness product marketplace, event participation, and a supportive online community space.",
    technologies: ["Web","UX/UI", "API"],
    githubUrl: "#",
    imageUrl: "/Antiphobia.png",
    galleryImages: ["/a (1).png", "/a (2).png", "/a (3).png", "/a (4).png", "a (5).png","a (6).png","a (7).png","a (8).png","a (9).png"],
  },
  {
    id: 9,
    title: "DevoTrack",
    description:
      "IT incident management platform developed during my internship at TALAN Tunisia. Includes ticket creation and tracking, AI-powered chatbot support, automatic incident description generation using Groq, and integrated camera functionality for image capture during sign-up or ticket submission.",
    technologies: ["Angular", "Spring Boot", "PostgreSQL", "Groq AI", "Camera API"],
    githubUrl: "#",
    LinkedinUrl: "",
    imageUrl: "/devotrack.png",
    galleryImages: ["/devo (1).png", "/devo (2).png", "/devo (3).png","/devo (4).png","/devo (5).png" ],
  },

];
