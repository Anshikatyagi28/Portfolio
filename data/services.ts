import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "1",
    title: "Frontend Development",
    description:
      "Building responsive, modern user interfaces with React and clean component architecture, focused on usability and performance.",
    icon: "🎨",
    features: [
      "React.js component design",
      "Responsive layouts",
      "Tailwind CSS styling",
      "State management (Redux)",
      "Cross-browser compatibility",
    ],
    color: "from-violet-600 to-purple-800",
  },
  {
    id: "2",
    title: "Backend Development",
    description:
      "Designing and building REST APIs with Node.js and Express, with secure authentication and clean data modeling.",
    icon: "⚙️",
    features: [
      "Node.js & Express APIs",
      "JWT authentication",
      "MongoDB schema design",
      "Error handling & validation",
      "API documentation",
    ],
    color: "from-cyan-600 to-blue-800",
  },
  {
    id: "3",
    title: "Full Stack Development",
    description:
      "End-to-end MERN stack applications — from database design to polished, deployed frontends.",
    icon: "🧑‍💻",
    features: [
      "MongoDB, Express, React, Node",
      "Full CRUD applications",
      "Authentication & authorization",
      "Third-party API integration",
      "Deployment (Vercel/Render)",
    ],
    color: "from-emerald-600 to-teal-800",
  },
  {
    id: "4",
    title: "UI/UX Implementation",
    description:
      "Translating design mockups into pixel-accurate, accessible, and animated web interfaces.",
    icon: "✨",
    features: [
      "Figma to code conversion",
      "Framer Motion animations",
      "Mobile-first design",
      "Accessibility best practices",
      "Design system consistency",
    ],
    color: "from-amber-600 to-orange-800",
  },
  {
    id: "5",
    title: "API Integration",
    description:
      "Connecting frontend applications with third-party and custom REST APIs for dynamic, data-driven experiences.",
    icon: "🔗",
    features: [
      "REST API consumption",
      "Axios / Fetch integration",
      "Error & loading states",
      "Data caching strategies",
      "Real-time data with Socket.io",
    ],
    color: "from-pink-600 to-rose-800",
  },
  {
    id: "6",
    title: "Bug Fixing & Maintenance",
    description:
      "Debugging existing React/Node applications, fixing UI inconsistencies, and improving code quality.",
    icon: "🛠️",
    features: [
      "Code review & refactoring",
      "Bug identification & fixes",
      "Performance optimization",
      "Responsive design fixes",
      "Clean code practices",
    ],
    color: "from-indigo-600 to-violet-800",
  },
];
