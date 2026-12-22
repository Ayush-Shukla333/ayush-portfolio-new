import {
  siC,
  siCplusplus,
  siJavascript,
  siTypescript,
  siPhp,
  siHtml5,
  siCss,
  siTailwindcss,
  siMui,
  siReact,
  siRedux,
  siNextdotjs,
  siNodedotjs,
  siExpress,
  siJsonwebtokens,
  siCodeigniter,
  siMongodb,
  siMysql,
  siFirebase,
  siTensorflow,
  siScikitlearn,
  siSpacy,
  siRender,
  siVercel,
  siNetlify,
  type SimpleIcon,
} from "simple-icons";

export const profile = {
  name: "Ayush Shukla",
  firstName: "Ayush",
  role: "Full Stack Developer",
  tags: ["MERN Stack", "AI/ML Enthusiast", "Problem Solver"],
  email: "ayushshukla1126@gmail.com",
  photo: "/profile2.jpg",
  resume: "/resume.pdf",
  github: "https://github.com/Ayush-Shukla333",
  linkedin: "https://www.linkedin.com/in/ayush-shukla-68239931a/",
  gfg: "https://www.geeksforgeeks.org/profile/ayushshuekch",
};

export const bio = [
  "I'm a Full Stack Developer and coder specializing in the **MERN stack** (MongoDB, Express.js, React, Node.js), with a strong focus on building scalable, high-performance, and user-centric web applications. I enjoy translating real-world problems into clean, efficient, and maintainable code across both frontend and backend systems.",
  "Alongside full-stack development, I'm actively learning and experimenting with **Artificial Intelligence and Machine Learning**, and my goal is to integrate AI/ML capabilities into full-stack products to create smarter, more impactful digital solutions.",
  "Driven by curiosity and continuous learning, I consistently explore new technologies, frameworks, and best practices to grow as a developer while building solutions that deliver real value.",
];

export const stats = [
  { value: "5", label: "Featured Projects" },
  { value: "300+", label: "Problems Solved" },
  { value: "Top 10%", label: "Hackathons" },
  { value: "40K", label: "Naukri Campus Rank" },
];

export type Tech = { name: string; icon?: SimpleIcon };

const t = (name: string, icon?: SimpleIcon): Tech => ({ name, icon });

export const techStack: { title: string; items: Tech[] }[] = [
  {
    title: "Languages",
    items: [
      t("C", siC),
      t("C++", siCplusplus),
      t("JavaScript", siJavascript),
      t("TypeScript", siTypescript),
      t("PHP", siPhp),
      t("SQL"),
    ],
  },
  {
    title: "Frontend",
    items: [
      t("HTML", siHtml5),
      t("CSS", siCss),
      t("Tailwind CSS", siTailwindcss),
      t("Material UI", siMui),
      t("React.js", siReact),
      t("Redux", siRedux),
      t("Next.js", siNextdotjs),
    ],
  },
  {
    title: "Backend",
    items: [
      t("Node.js", siNodedotjs),
      t("Express.js", siExpress),
      t("REST APIs"),
      t("JWT", siJsonwebtokens),
      t("CodeIgniter", siCodeigniter),
    ],
  },
  {
    title: "Databases",
    items: [t("MongoDB", siMongodb), t("MySQL", siMysql), t("Firebase", siFirebase)],
  },
  {
    title: "Machine Learning",
    items: [
      t("TensorFlow", siTensorflow),
      t("scikit-learn", siScikitlearn),
      t("spaCy", siSpacy),
      t("Deep Learning"),
    ],
  },
  {
    title: "Cloud & Deployment",
    items: [t("Render", siRender), t("Vercel", siVercel), t("Netlify", siNetlify)],
  },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo?: string;
  category: "Full Stack" | "Frontend";
};

export const projects: Project[] = [
  {
    title: "HireHub",
    description:
      "A full-stack MERN based job search portal with search, filters, recruiter dashboard and AI-powered resume analysis & job match scoring.",
    image: "/Hirehub.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "ClerkJWT", "Sentry", "NLP", "scikit-learn"],
    github: "https://github.com/Ayush-Shukla333/HireHub--Job_Findease.git",
    demo: "https://hirehub-job-findease.vercel.app/",
    category: "Full Stack",
  },
  {
    title: "CodeMeet - Technical Interview Platform",
    description:
      "A platform for conducting technical interviews with real-time code editing and collaboration features including video conferencing and chat.",
    image: "/codemeet.png",
    tags: ["ReactJS", "Node.js", "Express.js", "MongoDB", "Stream.io", "Piston API", "TailwindCSS"],
    github: "https://github.com/Ayush-Shukla333/CodeMeet-Technical-Interview-Platform.git",
    demo: "https://codemeet-technical-interview-platform.onrender.com/",
    category: "Full Stack",
  },
  {
    title: "iTask - Todo App",
    description:
      "A responsive React Todo app with local storage access, real-time editing, and smooth UI powered by TailwindCSS.",
    image: "/todo-ui.png",
    tags: ["React.js", "JavaScript", "TailwindCSS"],
    github: "https://github.com/Ayush-Shukla333/iTask-Todo-App-.git",
    category: "Frontend",
  },
  {
    title: "Shield Nature - Sustainable E-Cart",
    description:
      "A Sustainable (frontend focused) e-commerce platform for selling products that are environmentally friendly and promote sustainable practices.",
    image: "/ecart.png",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://pratyaksh15.github.io/ShieldNature/",
    demo: "https://pratyaksh15.github.io/ShieldNature/",
    category: "Frontend",
  },
  {
    title: "QuickStore - Product Listing",
    description:
      "Responsive product listing app built with React (Vite) using Fake Store API. Features search, category filtering, and product details with React Router.",
    image: "/quickstore.png",
    tags: ["ReactJS", "TailwindCSS", "Axios", "JavaScript"],
    github: "https://github.com/Ayush-Shukla333/QuickStore-product-listing.git",
    demo: "https://quickstore-green.vercel.app/",
    category: "Frontend",
  },
];

export const achievements = [
  {
    title: "Naukri Campus Test",
    description:
      "Placed in the top 10 percentile with a rank of 40000 among 400,000+ participants nationwide.",
    badge: "Top 10 percentile",
    icon: "trophy",
  },
  {
    title: "Software Development and Programming",
    description:
      "Achieved certification in C++ from Lets Upgrade and Software Development Fundamentals by LinkedIn and Microsoft.",
    badge: "Certified",
    icon: "code",
  },
  {
    title: "Hackathons",
    description:
      "Ranked in the top 10% in AlgoUtsav (NIT Rourkela) and Flipkart GRID improving algorithm efficiency and problem-solving skills.",
    badge: "Top 10%",
    icon: "medal",
  },
  {
    title: "Data Structures & Algorithms",
    description:
      "Solved a comprehensive set of 300+ problems on LeetCode and GeeksforGeeks to enhance coding proficiency.",
    badge: "300+ solved",
    icon: "laptop",
  },
] as const;
