// Single source of truth for all copy, projects, roles, dates and links.
// Extracted verbatim from the existing pages (Home, Designs, BrandIdentity,
// Prints, Photographs, Gallery, DataScience, Contact) on 2026-12-23.
// Nothing here is rewritten or invented. Gaps are marked TODO.
// Components do NOT read this file yet — rewiring happens after approval.

import profileImg from "./assets/profile.png";
import photoTop from "./assets/gallery/2cae99b1fc30ac3d.png";
import gFrame6 from "./assets/gallery/42ca86666fe11025.png";
import gFrame17 from "./assets/gallery/d2cc7c998229d7f0.png";
import gFrame4 from "./assets/gallery/4eb84268c0952c9d.png";
import gFrame19 from "./assets/gallery/0b7d55b869249cee.png";
import gFrame20 from "./assets/gallery/60f6f54848ebe6f8.png";
import gFrame13 from "./assets/gallery/29e90c1e058b86a4.png";
import gFrame14 from "./assets/gallery/ada96b242408543a.png";
import gFrame15 from "./assets/gallery/395bc46eadf6fff0.png";
import gFrame5 from "./assets/gallery/41531231a8d83301.png";
import gFrame7 from "./assets/gallery/ff17ef541d60acb5.png";
import gFrame8 from "./assets/gallery/9285574e76b51b88.png";
import gFrame16 from "./assets/gallery/34f46d8a508c3f74.png";
import gFrame9 from "./assets/gallery/10251cb88efcf25c.png";
import gFrame11 from "./assets/gallery/5c88d0e605cb94d4.png";
import gFrame18 from "./assets/gallery/a5a318d56f636215.png";
const galleryImgs = [photoTop, gFrame6, gFrame17, gFrame4, gFrame19, gFrame20, gFrame13, gFrame14, gFrame15, gFrame5, gFrame7, gFrame8, gFrame16, gFrame9, gFrame11, gFrame18];

import print1 from "./assets/prints/print-1.jpg";
import print2 from "./assets/prints/print-2.jpg";
import print3 from "./assets/prints/print-3.jpg";
import print4 from "./assets/prints/print-4.jpg";
import print5 from "./assets/prints/print-5.jpg";
import print6 from "./assets/prints/print-6.jpg";
import print7 from "./assets/prints/print-7.jpg";
import print8 from "./assets/prints/print-8.jpg";
import deepfakeHero from "./assets/placeholders/audio-deepfake-detection-hero.png";
import churnHero from "./assets/placeholders/churn-prediction-hero.png";
import marsHero from "./assets/placeholders/mars-rover-hero.png";
import notesHero from "./assets/placeholders/notes-up-hero.png";
import bookitHero from "./assets/placeholders/book-it-hero.png";

import oyeCardImg from "./assets/oye-card.jpg";
const oyeModules = import.meta.glob("./assets/oye/*.jpg", { eager: true, query: "?url", import: "default" });
const oyeSlides = Object.keys(oyeModules).sort().map((k) => oyeModules[k]);
const printImgs = [print1, print2, print3, print4, print5, print6, print7, print8];


export const site = {
  name: "Athiradh A",
  roles: ["Graphic Designer", "Data Science Student"], // Home sidebar role line
  location: "Based in India", // Home sidebar — TODO: confirm exact location
  email: "athiradh2005@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/Athiradh-A" },
    { label: "Instagram", href: "https://www.instagram.com/athiradh._/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/athiradh-a-825a1b315/" },
  ],
  portrait: profileImg, // prjct_26.png
};

export const copy = {
  // Home hero / Figma intro (long form)
  heroBio:
    "HI ! I am Athiradh A , a self-taught graphic designer who likes making things look cool and actually make sense. I’m a data science student blending logic and creativity—designing logos, brand identities, and bold visuals, while exploring video editing to bring motion into my work.",
  // Home sidebar short about
  shortAbout:
    "A self-taught graphic designer who likes making things look cool and actually make sense — blending logic and creativity through design and data.",
  // Designs / Portfolio page
  portfolioIntro:
    "My work focuses on posters and visual design, where I’ve built a strong foundation in typography and composition. I’ve also completed a brand identity project and am now expanding into more branding work. Currently, I’m exploring video editing to bring motion into my designs.",
  // Photographs intro page
  photographsIntro:
    "Photography was something I genuinely enjoyed—just me and my Sony DSC-S930 point-and-shoot, out against the world. It didn’t offer the best resolution, but that was never the point. What made it special was its ability to capture moments that now feel distant, yet somehow preserved through the texture and charm of an earlier time. Unfortunately, the camera eventually gave out, and with it, my time shooting the streets had to pause—for now.",
  photographsSub: "Here are some street images i took on the camera before its unfortunate passing - ",
  // Data Science page intro
  dataScienceIntro:
    "I’m a data science student blending logic and creativity. Design teaches me how to communicate; data science teaches me how to find the story in the numbers.",
  contactLead: "get in touch with me !!",
};

export const skills = {
  design: ["Graphic Design", "Brand Identity", "Poster Design", "Typography", "Photography", "Video Editing"],
  dataScience: ["Python", "TensorFlow / Keras", "XGBoost", "Scikit-learn", "FastAPI", "OR-Tools", "LLMs", "Computer Vision"],
  currently: ["Data Science", "Deep Learning", "Video Editing"],
};

// TODO: no tools list exists as such — confirm which tools to list on About.
export const tools = ["TODO"];

// TODO: no experience/employment history exists anywhere in the current site.
export const experience = [{ dates: "TODO", role: "TODO", company: "TODO" }];

export const projects = [
  {
    id: "oye-runner",
    num: "01",
    title: "OYE RUNNER",
    category: "Brand Identity",
    year: "TODO",
    accent: "#000000", // one bright accent per project — to choose in build
    route: "/brand-identity",
    status: "Complete brand identity project",
    intro:
      "A complete brand identity project for OYE RUNNER, a fitness-focused community initiative—featuring logo design, color, typography, and applications built around energy, movement, and transformation.",
    meta: { industry: "TODO", category: "Brand Identity", workspace: "TODO" },
    metrics: [],
    links: [],
    hero: { src: oyeCardImg, label: "OYE RUNNER / Asset 3-100", ratio: "16:9" },
    images: oyeSlides.map((src, i) => ({ src, label: `OYE RUNNER / Slide ${i + 1}`, ratio: "16:9" })),
    // NOTE: current page shows 6 placeholder tiles; Figma frame had a long presentation sequence — TODO: supply exports + count.
  },
  {
    id: "prints",
    num: "02",
    title: "Prints I Made",
    category: "Posters & Visual Design",
    year: "TODO",
    accent: "#FFCA3A",
    route: "/prints",
    status: "Poster and print designs",
    intro: "Poster and print designs.",
    meta: { industry: "TODO", category: "TODO", workspace: "TODO" },
    metrics: [],
    links: [],
    hero: { src: printImgs[0], label: "Prints / Coimbatore", ratio: "4:5" },
    images: printImgs.map((src, i) => ({ src, label: `Prints / ${["Coimbatore", "Aroha", "Homodeus", "A Quiet Day", "Marlboro", "Camera", "Wavy", "Dandelions"][i]}`, ratio: "4:5" })),
    // NOTE: current page shows 8 placeholder tiles — TODO: supply real print images.
  },
  {
    id: "photographs",
    num: "03",
    title: "Photographs",
    category: "Street Photography",
    year: "TODO",
    accent: "#FF773D",
    route: "/gallery",
    status: "Street images taken on a Sony DSC-S930",
    intro: copy.photographsIntro,
    meta: { industry: "TODO", category: "Photography", workspace: "TODO" },
    metrics: [],
    links: [],
    hero: { src: photoTop, alt: "Street photo — traffic and trees" },
    images: galleryImgs.map((src, i) => ({ src, label: `Photographs / Photo ${i + 1}` })),
  },
  {
    id: "audio-deepfake-detection",
    num: "04",
    title: "Audio Deepfake Detection using CNN",
    category: "ML / Deep Learning",
    year: "TODO",
    accent: "#7CFF6B",
    route: "/data-science",
    status: "Implemented",
    intro:
      "Classify bona fide vs spoofed speech from log-mel spectrograms with a custom CNN (TensorFlow / Keras), trained on Kaggle with 2×T4 GPUs.",
    meta: { industry: "TODO", category: "Deep Learning", workspace: "Kaggle" },
    metrics: [
      ["96.12%", "Evaluation accuracy"],
      ["98.55%", "ROC-AUC"],
      ["98.89%", "Precision"],
      ["96.75%", "Recall"],
    ],
    links: [],
    details: ["Dataset: ASVspoof 2019 Logical Access", "Input: Log-Mel spectrograms", "Architecture: Custom CNN"],
    hero: { src: deepfakeHero, label: "Audio Deepfake Detection / Hero / 2400x1600", ratio: "3:2" },
    images: [],
  },
  {
    id: "churn-prediction",
    num: "05",
    title: "Customer Subscription Churn Prediction",
    category: "Machine Learning",
    year: "TODO",
    accent: "#4CC9F0",
    route: "/data-science",
    status: "Implemented",
    intro:
      "Predict churn with XGBoost and Random Forest. Feature engineering over account age, monthly charges, engagement and billing, with class-imbalance handling and model evaluation.",
    meta: { industry: "TODO", category: "Machine Learning", workspace: "TODO" },
    metrics: [
      ["~74.61%", "Best validation accuracy"],
      ["~0.7544", "AUC"],
    ],
    links: [],
    details: ["Algorithms: XGBoost · Random Forest", "Features: account age, charges, engagement, billing"],
    hero: { src: churnHero, label: "Churn Prediction / Hero / 2400x1600", ratio: "3:2" },
    images: [],
  },
  {
    id: "mars-rover",
    num: "06",
    title: "Mars Rover — ML Research Paper Implementation",
    category: "ML Research",
    year: "TODO",
    accent: "#FF8A5C",
    route: "/data-science",
    status: "Implementation discussed",
    intro:
      "Reproducing a published machine-learning methodology and its experiments — a research-oriented project combining machine learning and robotics.",
    meta: { industry: "TODO", category: "ML Research", workspace: "TODO" },
    metrics: [],
    links: [],
    details: ["Research-paper reproduction", "ML × robotics", "Exact architecture and experimental metrics to be added."],
    hero: { src: marsHero, label: "Mars Rover / Hero / 2400x1600", ratio: "3:2" },
    images: [],
  },
  {
    id: "notes-up",
    num: "07",
    title: "Notes-Up — AI Study Gap Analyzer",
    category: "AI Application",
    year: "TODO",
    accent: "#2EE6A8",
    route: "/data-science",
    status: "Developed · ongoing improvements",
    intro:
      "AI-powered academic document analysis: compares faculty PDFs with your (even handwritten) notes, flags missing and partially-covered topics, and generates focused study notes / PDFs for just the gaps.",
    meta: { industry: "TODO", category: "AI Application", workspace: "TODO" },
    metrics: [],
    links: [
      { label: "Live app", href: "https://notes-up-ten.vercel.app" },
      { label: "GitHub", href: "https://github.com/Athiradh-A/Notes-Up" },
    ],
    details: ["Python · FastAPI · LLMs · vision models", "Backend deployed on Render · Frontend on Vercel"],
    hero: { src: notesHero, label: "Notes-Up / Hero / 2400x1600", ratio: "3:2" },
    images: [],
  },
  {
    id: "book-it",
    num: "08",
    title: "Book-It — Campus Room Allocation System",
    category: "Full-Stack Application",
    year: "TODO",
    accent: "#FFD23F",
    route: "/data-science",
    status: "Full-stack · production-quality",
    intro:
      "Campus room allocation and event approvals: official timetable constraints, real-time bookings with 5-minute holds, multi-level approvals, and auto-allocation solved with Google OR-Tools CP-SAT.",
    meta: { industry: "TODO", category: "Full-Stack", workspace: "TODO" },
    metrics: [],
    links: [{ label: "GitHub", href: "https://github.com/Athiradh-A/Book---It" }],
    details: ["React + TypeScript · FastAPI · PostgreSQL", "Redis + WebSockets · OR-Tools (CP-SAT)"],
    hero: { src: bookitHero, label: "Book-It / Hero / 2400x1600", ratio: "3:2" },
    images: [],
  },
];

// Research explorations — explicitly NOT completed projects (from DataScience page)
export const researchExplorations = [
  ["AI hallucination research", "Hallucination mechanisms, neural-network layers, healthcare implications"],
  ["PINNs", "Physics-Informed Neural Networks & scientific machine learning"],
  ["VGGish + Attention", "Deepfake speech detection with attention over audio representations"],
  ["RAG-based PDF question answering", "Embeddings, semantic retrieval, document-grounded generation"],
];

// Current routes (App.jsx) → planned new IA
export const currentRoutes = ["/", "/portfolio", "/photographs", "/contact", "/brand-identity", "/prints", "/gallery", "/data-science"];
export const plannedRoutes = {
  "/": "Home (full-screen project stack)",
  "/work": "Work (black list) — new, replaces /portfolio + /data-science listing",
  "/work/:id": "Project page — one per project above",
  "/about": "About — new",
  "/archive": "Archive — new (photographs + prints images)",
  "/contact": "Contact — kept",
};
