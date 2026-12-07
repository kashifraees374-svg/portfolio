// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  name: "Muhammad Kashif",
  title: "AI/ML Engineer | Full-Stack Developer",
  roles: [
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Computer Vision Builder",
    "Mobile App Developer",
  ],
  location: "Pakistan",
  email: "m.kashif.ai.models@gmail.com",
  github: "https://github.com/kashifraees374-svg",
  linkedin: "https://www.linkedin.com/in/muhammad-kashif-364410332/",
  cv: "/Muhammad_Kashif_CV.pdf",
};

export const skills = [
  {
    category: "Programming Languages",
    items: ["Python", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "Frontend Development",
    items: [
      "React.js",
      "Tailwind CSS",
      "React Native",
      "Responsive Web Design",
    ],
  },
  {
    category: "Backend Development",
    items: ["FastAPI", "REST APIs", "Database Management", "API Integration"],
  },
  {
    category: "AI & Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning fundamentals",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "YOLOv8",
      "AI/LLM API Integration",
      "Computer Vision fundamentals",
    ],
  },
  {
    category: "Tools & Technologies",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Firebase", "n8n"],
  },
  {
    category: "Tools & Technologies",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Firebase"],
  },
];

// live / github left empty => card shows "Coming Soon"
export const projects = [
  {
    title: "Khyber Quick",
    desc: "A local delivery startup platform serving nearby communities, with a responsive customer-facing website.",
    tags: ["React.js", "Tailwind CSS", "Firebase", "Responsive Design"],
    live: "https://khyber-quick.vercel.app/",
    github: "https://github.com/kashifraees374-svg/khyber-quick",
  },
  {
    title: "TOONIVERSE",
    desc: "A browser-based gaming platform. Your Childhood. Your Games. Your Universe. Phaser and Three.js integration is planned.",
    tags: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Lucide React",
    ],
    live: "",
    github: "",
  },
  {
    title: "FoodHub",
    desc: "A full-stack AI-powered food ordering and delivery platform with delivery tracking.",
    tags: ["React.js", "Tailwind CSS", "FastAPI", "AI Integration"],
    live: "",
    github: "",
  },
  {
    title: "AI Resume Screening System",
    desc: "An AI-powered recruitment project for candidate screening, document processing and resume-to-job matching.",
    tags: [
      "Python",
      "FastAPI",
      "Database",
      "Document Processing",
      "AI Matching",
    ],
    live: "",
    github: "https://github.com/kashifraees374-svg/ai-hr-recruitment",
  },
  {
    title: "AeroScan",
    desc: "Final year project: an aircraft detection and classification system using computer vision.",
    tags: ["YOLOv8", "Computer Vision", "Object Detection"],
    live: "",
    github: "",
  },
  {
    title: "Job Market Analysis",
    desc: "An analysis of Rozee.pk job listings: cleaning, exploration and visualization of the Pakistan tech job market.",
    tags: [
      "Python",
      "Pandas",
      "Data Cleaning",
      "EDA",
      "Data Visualization",
      "SQL",
    ],
    live: "",
    github: "",
  },
  {
    title: "WhatsApp AI Chatbot (n8n)",
    desc: "A cost-aware customer support and lead-capture chatbot built with n8n for Adivantech. Messages go through button menus, FAQ matching and a cache before reaching AI (Gemini Flash), which keeps API cost low. Leads are scored and logged to Google Sheets, with instant sales notifications. Tested end to end on a Telegram prototype.",
    tags: [
      "n8n",
      "Automation",
      "Gemini API",
      "Google Sheets",
      "WhatsApp Business API",
    ],
    live: "",
    github: "",
  },
  {
    title: "My-UniAssistant",
    desc: "An AI-powered campus assistant for University of Swabi students, built with React and Vite. It has a Gemini 2.5 Flash chatbot guided by a detailed UoS knowledge base (programs, fees, admissions, exam calendar, scholarships, contacts), with multi-chat history and replies in English, Urdu or Pashto. It also includes a searchable, filterable announcements board with priority levels, plus a protected student dashboard.",
    tags: ["React", "Vite", "Tailwind CSS", "Gemini API", "React Router"],
    live: "https://my-uniassistant-website.vercel.app/",
    github: "https://github.com/kashifraees374-svg/my-uniassistant-website",
  },
  
];

export const education = [
  {
    title: "BS Computer Science",
    place: "University of Swabi, Pakistan",
    date: "2022 - 2026",
    note: "Final Year Project: AeroScan, an aircraft detection system.",
  },
];

export const experience = [
  {
    title: "AI/ML Intern",
    place: "Adivantech (Pvt.) Ltd., Mardan",
    date: "2026",
    note: "Built the frontend and collaborated on the backend of an AI resume screening system, and built an n8n WhatsApp AI chatbot for customer support and lead capture.",
  },

  {
    title: "Founder",
    place: "Khyber Quick",
    date: "Ongoing",
    note: "Hyperlocal delivery service across Jehangira, Narri and Noudeh.",
  },
];

export const certifications = [
  {
    title: "Supervised Machine Learning: Regression and Classification",
    place: "Online course",
  },
];
