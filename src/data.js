// Public portfolio content. Claims are limited to documented project scope.
export const profile = {
  name: "Muhammad Kashif",
  title: "Data, AI & Software Developer",
  summary: "I'm a computer science graduate with hands-on experience in Python, data analysis, AI projects and responsive web applications. I enjoy solving practical problems and building tools that make information easier to use.",
  about: "I studied Computer Science at the University of Swabi and developed an interest in the intersection of data, artificial intelligence and software engineering. My work spans a job-market analysis project, computer vision research, recruitment software and customer-facing web applications.",
  location: "Pakistan",
  email: "m.kashif.ai.models@gmail.com",
  github: "https://github.com/kashifraees374-svg",
  linkedin: "https://www.linkedin.com/in/muhammad-kashif-364410332/",
  cv: `${import.meta.env.BASE_URL}Muhammad_Kashif_CV.pdf`,
}

export const projects = [
  {
    title: "Job Market Intelligence",
    category: "Data", icon: "data", status: "Research in progress",
    highlight: "1,730", highlightLabel: "job listings collected",
    desc: "A Python data project exploring publicly available job listings in Pakistan, including skills, locations, experience and salary information.",
    tags: ["Python", "Requests", "Beautiful Soup", "Pandas", "EDA"],
    detail: "Collected a dataset of 1,730 listings with 632 numeric salary records. Profiled missing and inconsistent data while retaining the original values and source links. Salary estimation is a planned next step, not a completed model.",
  },
  {
    "title": "Movie Recommendation System",
    "category": "Data",
    "icon": "data",
    "status": "Machine learning project",
    "highlight": "5 suggestions",
    "highlightLabel": "content-based recommendations",
    "desc": "A Python and Streamlit project recommending similar films from movie metadata using text vectorization and cosine similarity.",
    "tags": [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Streamlit",
      "Cosine similarity"
    ],
    "detail": "The public app code builds vectors from movie tags and returns five similar movies. Poster fetching is optional and uses a configured external API; the previous hosted URL is unavailable.",
    "github": "https://github.com/kashifraees374-svg/Movie_recommender_system"
  },
  {
    title: "AeroScan",
    category: "AI & automation", icon: "ai", status: "Final-year project",
    highlight: "Computer vision", highlightLabel: "academic capstone",
    desc: "An academic aircraft detection and image classification project applying computer vision to visual data.",
    tags: ["Python", "YOLOv8", "Computer Vision", "Streamlit"],
    detail: "The capstone combines object detection, classification and an interactive interface for exploring model outputs. It demonstrates applied computer vision and the research-to-application workflow.",
  },
  {
    title: "AI Recruitment & Resume Screening",
    category: "AI & automation", icon: "ai", status: "Collaborative internship project",
    highlight: "HR workflow", highlightLabel: "document to shortlist",
    desc: "A recruitment application supporting resume uploads, extraction, skill matching and a ranked candidate shortlist for human review.",
    tags: ["React", "FastAPI", "SQLAlchemy", "Embeddings", "Groq"],
    detail: "Developed frontend features and collaborated on backend integration during an internship project at Adivantech. The repository documents document extraction, similarity scoring, database persistence and CSV export.",
    github: "https://github.com/kashifraees374-svg/ai-hr-recruitment",
    live: "https://ai-hr-recruitment-ten.vercel.app/",
  },
  {
    title: "TOONIVERSE",
    category: "Web & software", icon: "game", status: "AI-assisted portfolio release",
    highlight: "6 games", highlightLabel: "18 playable stages",
    desc: "A browser gaming platform with an original game catalogue, playable levels and a responsive interface.",
    tags: ["React", "Tailwind CSS", "Phaser", "FastAPI", "PostgreSQL"],
    detail: "Started the original React frontend, directed the project and published the source repository. The v1.1 full-stack release, including the six games, was completed with AI-assisted development. The guest edition is deployed on Vercel and the public source is on GitHub. The live guest edition does not include server-backed accounts.",
    github: "https://github.com/kashifraees374-svg/tooniverse",
    live: "https://tooniverse-ten.vercel.app/",
  },
  {
    title: "FoodHub",
    category: "Web & software", icon: "food", status: "Frontend prototype",
    highlight: "29 dishes", highlightLabel: "searchable menu",
    desc: "A restaurant-brand ordering interface with a searchable menu, categories, shopping bag and delivery checkout preview.",
    tags: ["React", "Vite", "Tailwind CSS", "Responsive UI"],
    detail: "Developed the original frontend and ordering flow; the presentation and menu search were recently refined with AI assistance. Cart quantities, delivery fee and totals can be reviewed. Live order fulfilment, accounts and payments are not connected.",
    github: "https://github.com/kashifraees374-svg/foodhub",
    live: "https://foodhub-delta-seven.vercel.app/",
  },
  {
    title: "My UniAssistant",
    category: "Web & software", icon: "education", status: "Campus information prototype",
    highlight: "Student portal", highlightLabel: "campus information",
    desc: "A university-focused web prototype that brings campus information, announcements and an AI-assisted interface together.",
    tags: ["React", "Vite", "Tailwind CSS", "AI integration"],
    detail: "Designed around student questions and information discovery. It is a personal portfolio project, not an official university service.",
    github: "https://github.com/kashifraees374-svg/my-uniassistant-website",
    live: "https://my-uniassistant-website.vercel.app/",
  },
  {
    title: "Khyber Quick",
    category: "Web & software", icon: "delivery", status: "Personal prototype",
    highlight: "Local delivery", highlightLabel: "customer-facing concept",
    desc: "A responsive website concept for hyperlocal delivery, designed around the needs of nearby communities.",
    tags: ["React", "Tailwind CSS", "Responsive Web Design"],
    detail: "Explored how a simple online interface could help customers discover local delivery services. The source is public; business traction or active service coverage is not claimed.",
    github: "https://github.com/kashifraees374-svg/khyber-quick",
    live: "https://khyber-quick.vercel.app/",
  },
  {
    title: "Customer Support Automation",
    category: "AI & automation", icon: "automation", status: "Workflow prototype",
    highlight: "n8n", highlightLabel: "support & lead capture",
    desc: "A cost-aware support chatbot workflow using FAQ matching, caching and AI responses, with lead capture and scoring.",
    tags: ["n8n", "Gemini", "Google Sheets", "Automation"],
    detail: "Designed for customer support and lead capture during internship work. Tested the workflow through a Telegram prototype; WhatsApp production deployment is not claimed.",
  },
]

export const services = [
  { title: "Data collection & analysis", description: "Make messy data easier to work with and understand through careful collection, cleaning and exploration.", deliverables: ["Python web scraping", "Data cleaning in Pandas", "Exploratory analysis and reports"] },
  { title: "Web application development", description: "Build approachable, responsive interfaces around a clear business or user need.", deliverables: ["React and JavaScript interfaces", "Responsive component design", "Form and data integration"] },
  { title: "APIs & database integration", description: "Help connect frontend experiences to structured data and practical backend services.", deliverables: ["REST API integration", "FastAPI prototypes", "SQL and database fundamentals"] },
  { title: "AI & workflow prototypes", description: "Explore focused automation and machine-learning solutions, with attention to the real problem and limitations.", deliverables: ["Python ML prototypes", "AI-assisted application workflows", "n8n automation design"] },
]

export const skills = [
  { category: "Programming", items: ["Python", "JavaScript", "SQL", "HTML5", "CSS3"] },
  { category: "Data analysis", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Excel", "Beautiful Soup", "Requests"] },
  { category: "Web & application development", items: ["React", "Vite", "Tailwind CSS", "Responsive Design", "REST APIs"] },
  { category: "Backend & databases", items: ["FastAPI", "Flask", "SQLAlchemy", "SQL", "Database fundamentals"] },
  { category: "AI & machine learning", items: ["Scikit-learn", "YOLOv8", "Computer vision", "Machine learning fundamentals", "LLM API integration"] },
  { category: "Tools & automation", items: ["Git", "GitHub", "VS Code", "Jupyter", "Postman", "n8n"] },
]

export const education = [
  { title: "BS Computer Science", place: "University of Swabi, Pakistan", date: "2022–2026", note: "Academic focus: computing fundamentals, applied AI and software development. Final-year project: AeroScan." },
]

export const experience = [
  { title: "AI/ML Intern", place: "Adivantech (Pvt.) Ltd., Mardan", date: "2026", note: "Worked on the frontend and collaborated on the backend of an AI resume-screening project. Also explored an n8n customer-support and lead-capture workflow." },
  { title: "Customer Service Representative (Part-time)", place: "Mobilink / Jazz", date: "Aug 2023 – Apr 2026", note: "Customer-facing experience alongside university studies, strengthening communication and problem-solving skills." },
]

export const certifications = [
  { title: "Supervised Machine Learning: Regression and Classification", place: "Online course certificate", note: "Completed an individual course in supervised machine learning." },
]
