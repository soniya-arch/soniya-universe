// All of Soniya's real details live here. Do not add achievements, percentages or contact
// details she has not given (see project memory: portfolio content rules).

export const profile = {
  name: "Soniya Madugula",
  degree: "B.Tech",
  branch: "Computer Science and Engineering (CSE)",
  graduation: "2028",
  college: "Gayatri Vidya Parishad College of Engineering for Women",
  aspiration: "Aspiring AI-Driven Software Engineer",
  email: "soniyamadugula@gmail.com",
  github: "https://github.com/soniya-arch",
  linkedin: "https://www.linkedin.com/in/soniya-madugula-9610b0308/",
} as const;

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/beyond", label: "Beyond the Suit" },
  { to: "/vision", label: "My Vision" },
  { to: "/contact", label: "Contact" },
] as const;

export const skillGroups = [
  {
    id: "languages",
    title: "Programming Languages",
    power: "The power to speak machine",
    skills: ["C", "C++", "Java", "Python"],
  },
  {
    id: "web",
    title: "Web Technologies",
    power: "The power to weave the web",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js"],
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    power: "The power in your pocket",
    skills: ["Mobile application development", "Mobile UI development"],
  },
  {
    id: "database",
    title: "Database Management",
    power: "The power to guard the vault",
    skills: ["MongoDB", "Database management fundamentals"],
  },
  {
    id: "stacks",
    title: "Development Stacks",
    power: "The power to assemble",
    skills: ["MERN Stack", "Full-stack development"],
  },
  {
    id: "soft",
    title: "Soft Skills",
    power: "The power of the team",
    skills: [
      "Communication",
      "Teamwork",
      "Problem-solving",
      "Creativity",
      "Time management",
      "Adaptability",
    ],
  },
] as const;

export type Project = {
  id: string;
  issue: string;
  coverTitle: string;
  title: string;
  category: string;
  description: string;
  purpose: string;
  highlightsLabel: string;
  highlights: readonly string[];
  stackLabel: string;
  stack: readonly string[];
  pending: readonly string[];
};

export const projects: readonly Project[] = [
  {
    id: "campusbridge",
    issue: "ISSUE #001",
    coverTitle: "CampusBridge",
    title: "CampusBridge",
    category: "MERN Stack Development",
    description: "A web development project built using the MERN stack.",
    purpose:
      "A full-stack web project that brings MongoDB, Express.js, React.js and Node.js together in one application.",
    highlightsLabel: "Main features",
    highlights: [],
    stackLabel: "Technology stack",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    pending: ["Main features", "My contribution", "GitHub link", "Live demo"],
  },
  {
    id: "tutorlink",
    issue: "ISSUE #002",
    coverTitle: "TutorLink",
    title: "TutorLink: A Mobile Platform Connecting Students with Tutors",
    category: "Mobile Application Development",
    description:
      "A mobile application project designed to connect students with tutors through a digital platform.",
    purpose: "To give students a simple digital way to find and connect with tutors.",
    highlightsLabel: "Main features",
    highlights: [],
    stackLabel: "Technologies used",
    stack: ["Mobile application development", "Mobile UI development"],
    pending: ["Main features", "My contribution", "Project screenshots", "GitHub link"],
  },
  {
    id: "sih-translation",
    issue: "ISSUE #003",
    coverTitle: "AI-Powered Real-Time Translation Tool",
    title: "AI-Powered Real-Time Translation Tool",
    category: "Smart India Hackathon (SIH)",
    description:
      "Participated in Smart India Hackathon with an AI-powered real-time translation tool problem statement.",
    purpose:
      "To explore how AI can translate between languages in real time so people can communicate without a language barrier.",
    highlightsLabel: "Highlights",
    highlights: [
      "AI-powered translation concept",
      "Real-time communication",
      "Language translation",
      "Innovation",
      "Team collaboration",
      "Problem-solving experience",
    ],
    stackLabel: "Focus areas",
    stack: ["Artificial intelligence", "Real-time translation"],
    pending: [],
  },
];

export const hobbies = [
  { id: "dance", title: "Dance", line: "Every beat is a plot twist." },
  { id: "singing", title: "Singing", line: "Sound waves, but make them dramatic." },
  { id: "asl", title: "American Sign Language (ASL)", line: "Speaking volumes without a sound." },
  { id: "art", title: "Art", line: "Sketchbooks full of other universes." },
  { id: "mimicry", title: "Mimicry", line: "One voice, many characters." },
  { id: "conspiracy", title: "Conspiracy Theories", line: "It's all connected. Probably." },
  { id: "space", title: "Space Events & Astronomy", line: "Eyes on the sky, always." },
  { id: "designing", title: "Designing", line: "Pixels, shapes and good ideas." },
  { id: "ugc", title: "User Generated Content (UGC)", line: "Lights, camera, story." },

  {
    id: "photography",
    title: "Photography",
    line: "Finding extraordinary stories in ordinary moments.",
  },
  {
    id: "editing",
    title: "Video Editing",
    line: "Turning little moments into stories worth remembering.",
  },
  {
    id: "journaling",
    title: "Journaling",
    line: "A little space to collect thoughts, feelings and memories.",
  },
] as const;

export type HobbyId = (typeof hobbies)[number]["id"];

export const visionSteps = [
  {
    label: "Career Aspiration",
    title: "Become an AI-driven Software Engineer.",
    text: "Bring artificial intelligence and software engineering together in the work I do.",
  },
  {
    label: "Professional Goal",
    title: "A well-established career opportunity.",
    text: "Secure a well-established career opportunity with a good package and a positive, healthy working environment.",
  },
  {
    label: "Work Culture",
    title: "Kind people, inspiring teams.",
    text: "Work with kind, supportive, understanding and inspiring people.",
  },
  {
    label: "Personal Development",
    title: "Never stop levelling up.",
    text: "Continuously learn, explore new technologies and improve my abilities.",
  },
  {
    label: "Life Ambition",
    title: "See the whole world.",
    text: "Travel around the world, explore different countries, experience different cultures and create unforgettable memories.",
  },
  {
    label: "A Greater Purpose",
    title: "Make the world a little kinder.",
    text: "I dream of helping those in need, supporting underprivileged people and contributing whatever I can towards making their lives better. I want to use the resources, knowledge, skills and opportunities I have to make a positive difference, no matter how small. More than anything, I want to be someone who reminds people that kindness still exists, humanity still matters and there is still good in this world. I may not be able to change the entire world, but I hope to make a difference in the lives I touch.",
  },
] as const;
