/**
 * Portfolio Data for MD BELAL ANSARI
 * All information is centralized here for easy maintenance and customization.
 */

export const personalInfo = {
  name: "MD BELAL ANSARI",
  shortName: "Belal",
  title: "Full Stack Developer",
  tagline: "Building modern, scalable, and responsive web applications with clean code & intuitive user experiences.",
  college: "Swami Vivekanand Institute of Engineering and Technology",
  location: "Rajpura, India",
  email: "mdbelalansari7865@gmail.com",
  github: "https://github.com/mdbelalansari7865-boop",
  linkedin: "https://www.linkedin.com/in/md-belal-ansari",
  resumeUrl: "#resume", // Link to your hosted resume PDF or Google Drive
  about: {
    intro: "Hello! I'm MD Belal Ansari, an aspiring Full Stack Developer currently pursuing my engineering degree at Swami Vivekanand Institute of Engineering and Technology in Rajpura, India.",
    journey: "I am passionate about software engineering and modern web technologies. I love turning complex problems into elegant, user-friendly digital experiences.",
    interests: [
      "Full Stack Web Development & Component Architecture",
      "Modern JavaScript & React Ecosystem",
      "Responsive, Accessible & Mobile-First UI/UX Design",
      "Clean Code, Algorithms & Problem Solving",
      "Developer Tooling, Version Control & Performance Optimization"
    ],
    learning: "Currently sharpening my expertise in advanced React patterns, full stack web development best practices, and scalable frontend architectures.",
    projectTypes: "I build responsive web applications, interactive user interfaces, productivity tools, and full-stack solutions with clean design and robust logic.",
    goals: "My career goal is to contribute to high-impact engineering teams, create seamless digital products for thousands of users, and continuously grow as a Full Stack Developer."
  }
};

export const skillsData = {
  categories: [
    {
      id: "languages",
      title: "Programming Languages",
      description: "Core languages used for problem solving and software development",
      skills: [
        { name: "JavaScript", level: "Advanced", icon: "FileCode2", category: "languages", badge: "ES6+" },
        { name: "Python", level: "Intermediate", icon: "Code2", category: "languages", badge: "Core" },
        { name: "Java", level: "Intermediate", icon: "Coffee", category: "languages", badge: "OOP" },
        { name: "C++", level: "Intermediate", icon: "Binary", category: "languages", badge: "DSA" },
      ]
    },
    {
      id: "frontend",
      title: "Frontend Development",
      description: "Technologies for building responsive, modern user interfaces",
      skills: [
        { name: "React", level: "Advanced", icon: "Atom", category: "frontend", badge: "Hooks & SPA" },
        { name: "Tailwind CSS", level: "Advanced", icon: "Palette", category: "frontend", badge: "Utility-First" },
        { name: "HTML5", level: "Advanced", icon: "Layout", category: "frontend", badge: "Semantic" },
        { name: "CSS3", level: "Advanced", icon: "Sparkles", category: "frontend", badge: "Responsive" },
      ]
    },
    {
      id: "tools",
      title: "Tools & Workflow",
      description: "Development environment, version control and design tools",
      skills: [
        { name: "Git", level: "Intermediate", icon: "GitBranch", category: "tools", badge: "VCS" },
        { name: "GitHub", level: "Intermediate", icon: "Github", category: "tools", badge: "Collaboration" },
        { name: "VS Code", level: "Advanced", icon: "Terminal", category: "tools", badge: "IDE" },
        { name: "Figma", level: "Intermediate", icon: "Figma", category: "tools", badge: "UI Design" },
      ]
    }
  ]
};

export const educationData = [
  {
    id: 1,
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science & Engineering",
    institution: "Swami Vivekanand Institute of Engineering and Technology",
    location: "Rajpura, India",
    period: "Pursuing",
    status: "Current Student",
    highlights: [
      "Focused on Data Structures, Algorithms, and Object-Oriented Programming",
      "Hands-on coursework in Web Development and Database Management Systems",
      "Participating in coding problem sets, technical workshops, and engineering projects"
    ]
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Personal Developer Portfolio",
    description: "A modern, highly responsive personal portfolio website built with React and Tailwind CSS featuring dynamic section navigation, interactive contact form, dark mode support, and clean component architecture.",
    techStack: ["React.js", "Tailwind CSS", "JavaScript", "Lucide React", "Vite"],
    githubUrl: "https://github.com/mdbelalansari7865/portfolio",
    liveUrl: "#",
    featured: true,
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: 2,
    title: "Full Stack Web Application",
    description: "Interactive web application featuring responsive user interface, state management, modern component layouts, and clean API integration workflows.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
    githubUrl: "https://github.com/mdbelalansari7865",
    liveUrl: "#",
    featured: true,
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: 3,
    title: "Interactive UI Component Showcase",
    description: "A collection of clean, reusable, accessible UI components with fluid animations, mobile-friendly layouts, and utility-first styling with Tailwind CSS.",
    techStack: ["React", "Tailwind CSS", "JavaScript", "Git"],
    githubUrl: "https://github.com/mdbelalansari7865",
    liveUrl: "#",
    featured: true,
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60"
  }
];

/**
 * Achievements / Certifications:
 * Rendered strictly when items are present.
 * To add achievements, simply uncomment and fill in items below.
 */
export const achievementsData = [
  // Example format:
  // {
  //   id: 1,
  //   title: "Hackathon Participant",
  //   issuer: "College Tech Fest",
  //   date: "2024",
  //   description: "Built an innovative web prototype in a 24-hour hackathon."
  // }
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];
