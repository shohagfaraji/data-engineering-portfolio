import type { IconType } from "react-icons";
import {
  SiApacheairflow,
  SiApachekafka,
  SiApachespark,
  SiCodechef,
  SiCodeforces,
  SiDocker,
  SiGeeksforgeeks,
  SiGithub,
  SiLeetcode,
  SiLinux,
  SiPostgresql,
  SiPython,
  SiSnowflake,
  SiTermius,
  SiTeradata,
  SiVim,
} from "react-icons/si";
import { TbCode, TbShieldLock, TbSql } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

export const aboutProfile = {
  intro: "I build data pipelines with SQL, Python and Apache Airflow, and work with large volumes of telecom data in Teradata.",
  background: [
    {
      title: "Competitive programming",
      description: "I studied Computer Science at the University of Asia Pacific and represented UAP at ICPC and inter-university contests. I reached Pupil on Codeforces and have solved 3000+ problems across online judges.",
    },
    {
      title: "Teaching and development",
      description: "At UAP’s Programming Contest Club, I taught junior students algorithms and data structures. I also build web applications with Django REST Framework and the MERN stack.",
    },
  ],
} as const;

export type Skill = {
  name: string;
  icon: IconType;
};

export const dataEngineeringSkills: Skill[] = [
  { name: "Python", icon: SiPython },
  { name: "SQL", icon: TbSql },
  { name: "Apache Airflow", icon: SiApacheairflow },
  { name: "Apache Spark", icon: SiApachespark },
  { name: "Apache Kafka", icon: SiApachekafka },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Teradata", icon: SiTeradata },
  { name: "Snowflake", icon: SiSnowflake },
  { name: "Docker", icon: SiDocker },
  { name: "Termius", icon: SiTermius },
  { name: "ARCON Thick Client", icon: TbShieldLock },
  { name: "Linux IDR", icon: SiLinux },
  { name: "VS Code", icon: VscVscode },
  { name: "Vim", icon: SiVim },
];

export const projects = [
  {
    type: "Product",
    title: "CopeForces",
    subtitle: "Problem Solving Toolkit",
    image: "https://res.cloudinary.com/shohagfaraji/image/upload/v1786610607/Cope-Forces_lifw0k.webp",
    description: "Contest utilities for competitive programmers, used by solvers in more than 40 countries.",
    stack: ["React", "JavaScript", "Tailwind CSS", "Algorithms"],
    github: "https://github.com/shohagfaraji/copeforces",
    live: "https://copeforces.netlify.app/",
  },
  {
    type: "Full-stack",
    title: "Winkelo",
    subtitle: "E-Commerce Platform",
    image: "https://i.postimg.cc/K8VH0fgP/winkelo-1.webp",
    description: "A storefront with product search, checkout, order tracking, and inventory management.",
    stack: ["React", "Django REST", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/shohagfaraji/react-django-ecommerce",
    live: "https://winkelo.netlify.app/",
  },
  {
    type: "Full-stack",
    title: "Claypot",
    subtitle: "Recipe Sharing Platform",
    image: "https://i.postimg.cc/cLjbFh83/claypot.webp",
    description: "A recipe community where cooks publish dishes, edit recipes, and discover what others share.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/shohagfaraji/food-recipe-mern",
    live: "https://claypot.netlify.app/",
  },
  {
    type: "Thesis",
    title: "Fall Detection",
    subtitle: "YOLO & Pose-Based Analysis",
    image: "https://shohagfaraji.netlify.app/static/media/thesis-sample.aa8a0b35596d9fea005d.webp",
    description: "Detects falls in surveillance video using object detection and human pose estimates.",
    stack: ["Python", "OpenCV", "YOLOv8", "Pose Estimation"],
    github: "https://github.com/shohagfaraji/Fall-Detection-in-Surveillance-Systems-Using-YOLO-and-Pose-Based-Analysis",
    live: "https://drive.google.com/file/d/1GU_vjUQroNSZIp4hhGGMNORGwB2vAfj2/view?usp=sharing",
  },
  {
    type: "Award-winning project",
    title: "Traffic Light System",
    subtitle: "Digital Logic Design",
    image: "https://shohagfaraji.netlify.app/static/media/traffic-system.1649dd60b04141a67b1c.webp",
    description: "A four-way traffic controller built with digital logic. Winner of the DLSD lab final.",
    stack: ["Johnson Counter", "555 Timer", "Digital Logic", "Electronics"],
    github: "https://github.com/shohagfaraji/dlsd-lab-final-project",
    live: "https://github.com/shohagfaraji/dlsd-lab-final-project/tree/main/videos",
  },
  {
    type: "Academic project",
    title: "Human-Following Robot",
    subtitle: "Peripheral & Interfacing Lab",
    image: "https://res.cloudinary.com/shohagfaraji/image/upload/v1786626377/cse316_peripheral_and_interfacing_lab_project_bhzsib.webp",
    description: "An Arduino robot uses ultrasonic and infrared sensors to follow a person.",
    stack: ["Arduino Uno", "Embedded C++", "Sensors", "Robotics"],
    github: "https://github.com/shohagfaraji/autonomous-human-following-robot",
    live: null,
  },
  {
    type: "Coursework",
    title: "Computer Graphics Lab",
    subtitle: "CSE 426 Collection",
    image: "https://shohagfaraji.netlify.app/static/media/national-martyrs-monument.9bda4fe9b44689886dc9.webp",
    description: "OpenGL scenes exploring geometric construction, transformations, and graphics algorithms.",
    stack: ["C++", "OpenGL", "GLUT", "Algorithms"],
    github: "https://github.com/shohagfaraji/computer-graphics-lab-works",
    live: null,
  },
  {
    type: "Compiler design",
    title: "Mini-C Compiler",
    subtitle: "Compiler Design Lab",
    image: null,
    description: "Parses a subset of C and generates an abstract syntax tree and three-address code.",
    stack: ["C", "Flex / Lex", "Bison / Yacc", "AST"],
    github: "https://github.com/shohagfaraji/compiler-design-lab-works/tree/main/Mini-C-Compiler",
    live: null,
  },
] as const;

export const contactDetails = {
  email: "shohagfaraji2@gmail.com",
  location: "Dhaka, Bangladesh",
  linkedin: "https://www.linkedin.com/in/shohagfaraji/",
  github: "https://github.com/shohagfaraji",
} as const;

export const codingProfileStats = [
  { value: "Pupil", label: "Codeforces rank" },
  { value: "2200+", label: "Problems solved" },
  { value: "200+", label: "Virtual contests" },
] as const;

export const codingProfiles: { name: string; handle: string; url: string; icon: IconType }[] = [
  { name: "Codeforces", handle: "cse", url: "https://codeforces.com/profile/cse", icon: SiCodeforces },
  { name: "GitHub", handle: "shohagfaraji", url: "https://github.com/shohagfaraji", icon: SiGithub },
  { name: "LeetCode", handle: "shohagfaraji", url: "https://leetcode.com/u/shohagfaraji/", icon: SiLeetcode },
  { name: "AtCoder", handle: "shohagfaraji", url: "https://atcoder.jp/users/shohagfaraji", icon: TbCode },
  { name: "CodeChef", handle: "shohagfaraji", url: "https://www.codechef.com/users/shohagfaraji", icon: SiCodechef },
  { name: "GeeksforGeeks", handle: "shohagfaraji", url: "https://www.geeksforgeeks.org/user/shohagfaraji/", icon: SiGeeksforgeeks },
];

export type Achievement = {
  date: string;
  category: string;
  title: string;
  details: string;
  tags: readonly string[];
  image: string | null;
};

export const achievements: Achievement[] = [
  {
    date: "Jun 2026",
    category: "Scholarship",
    title: "ICPC JRC Scholarship",
    details: "Received the ICPC JRC Scholarship across consecutive award cycles. Also awarded in May 2025 and September 2024.",
    tags: ["Scholarship", "ICPC JRC", "Academic"],
    image: "/images/achievements/jrc-2025.png",
  },
  {
    date: "Oct 2025",
    category: "Academic Honour",
    title: "Vice Chancellor's Honour Award",
    details: "Recognized for strong academic performance in the Fall 2024 semester at the University of Asia Pacific.",
    tags: ["Academic Excellence", "UAP", "Honour"],
    image: "/images/achievements/vc-award.jpeg",
  },
  {
    date: "Aug 2025",
    category: "Competition",
    title: "Math Olympiad Participation",
    details: "Participated in university-level mathematics olympiad events in August and January 2025.",
    tags: ["Mathematics", "Olympiad", "Problem Solving"],
    image: "/images/achievements/math-olympiad.png",
  },
  {
    date: "Dec 2023",
    category: "Project Award",
    title: "Winner - DLSD Lab Final Project",
    details: "Won the final project competition for the Digital Logic and System Design laboratory course.",
    tags: ["Winner", "Digital Logic", "Academic Project"],
    image: "/images/achievements/dlsd_winning_project.png",
  },
  {
    date: "Oct 2024",
    category: "Academic Honour",
    title: "Dean's Honour Award",
    details: "Received the Dean's Honour Award for academic excellence across multiple semesters, including April 2023 and March 2024.",
    tags: ["Dean's List", "Academic Excellence", "UAP"],
    image: "/images/achievements/deans-honour-award.png",
  },
  {
    date: "Jan 2024",
    category: "Programming Contest",
    title: "Best UAP Team",
    details: "Recognized as the Best UAP Team in the Inter-University Collaborative Programming Contest 2024.",
    tags: ["Team Award", "IUPC", "Competitive Programming"],
    image: "/images/achievements/iucpc-2-1.jpg",
  },
  {
    date: "29 Mar 2025",
    category: "Competitive Programming",
    title: "Codeforces Pupil Rank Achieved",
    details: "Reached Pupil rank on Codeforces through regular problem solving, contests, and virtual contest participation.",
    tags: ["Codeforces", "Pupil", "Competitive Programming"],
    image: "/images/achievements/pupil.png",
  },
  {
    date: "2022 - 2025",
    category: "Problem Solving",
    title: "Solved 2200+ Programming Problems",
    details: "Solved more than 2200 problems across online judges during university, with over 200 virtual contest participations.",
    tags: ["2200+ Problems", "200+ Virtual Contests", "Algorithms"],
    image: "/images/achievements/solo-contest.jpg",
  },
  {
    date: "21 Feb 2023",
    category: "Programming Contest",
    title: "Champion - অমর একুশে Programming Contest",
    details: "Became champion of the UAP অমর একুশে Programming Contest 2023.",
    tags: ["Champion", "UAP", "Competitive Programming"],
    image: "/images/achievements/iupc-2023.png",
  },
];

export const contests = [
  { title: "ICPC | Asia Dhaka Regional Contest 2025", host: "ICPC Asia Dhaka", year: "2025", type: "Regional Contest", image: "/images/contests/icpc-2025.webp" },
  { title: "United Group Presents BUET CSE Fest 2024", host: "BUET", year: "2024", type: "CSE Fest", image: "/images/contests/buet-2024.webp" },
  { title: "MIAKI Presents KUET IUPC 2025", host: "KUET", year: "2025", type: "IUPC", image: "/images/contests/kuet-2025.webp" },
  { title: "CUET CSE Fest 2025", host: "CUET", year: "2025", type: "CSE Fest", image: "/images/contests/cuet-2025.webp" },
  { title: "Betopia Group Presents DUET IUPC 2025", host: "DUET", year: "2025", type: "IUPC", image: "/images/contests/duet-2025.webp" },
  { title: "UIU Inter-University Programming Contest 2025", host: "UIU", year: "2025", type: "IUPC", image: "/images/contests/uiu-2025.webp" },
  { title: "MTB Presents AUST Inter University Programming Contest 2025", host: "AUST", year: "2025", type: "IUPC", image: "/images/contests/aust_campus.png" },
  { title: "Hi-Fi Computer Presents MU CSE Fest 2025", host: "Metropolitan University", year: "2025", type: "CSE Fest", image: "/images/contests/mu-2025.webp" },
  { title: "Uttara University Inter-University Programming Contest 2025", host: "Uttara University", year: "2025", type: "IUPC", image: "/images/contests/uttara-2025.webp" },
  { title: "NWU CSE Fest 2025", host: "North Western University", year: "2025", type: "CSE Fest", image: "/images/contests/khulna_university.png" },
  { title: "IUBAT Inter Private Universities Programming Contest", host: "IUBAT", year: "2023", type: "IUPC", image: "/images/contests/iubat_campus.jpg" },
  { title: "Stamford University Warmup Contest", host: "Stamford University", year: "2023", type: "Warmup Contest", image: "/images/contests/stamford.jpeg" },
] as const;

export const education = [
  { years: "2022 - 2025", degree: "BSc - CSE", institution: "University of Asia Pacific", location: "Green Road, Dhaka", image: "/images/education/uap-plaza.webp" },
  { years: "2018 - 2020", degree: "HSC - Science", institution: "Milestone College", location: "Uttara, Dhaka", image: "/images/education/milestone.webp" },
  { years: "2015 - 2018", degree: "SSC - Science", institution: "D. U. Council High School", location: "Manikganj", image: "/images/education/hi-school.webp" },
  { years: "2013 - 2015", degree: "Junior School", institution: "Model Academy", location: "Mirpur, Dhaka", image: "/images/education/model-academy.webp" },
  { years: "2006 - 2012", degree: "Primary School", institution: "New Sprout School", location: "Kalyanpur, Dhaka", image: "/images/education/new-Sprout-School.webp" },
] as const;
