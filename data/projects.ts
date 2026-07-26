import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Tour & Travel Management System",
    description:
      "A full-stack MERN application for browsing destinations, booking tours, and managing travel packages.",
    longDescription:
      "A complete Tour & Travel Management System built with the MERN stack. Users can browse travel packages and destinations, view detailed itineraries, book tours, and manage their bookings through a personal dashboard. Includes an admin panel for managing packages, bookings, and customer details. Authentication is handled with JWT, and the UI is fully responsive with a clean, modern design built using React and Tailwind CSS.",
    image: "/assets/project-travel.svg",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    category: "Full Stack",
    github: "https://github.com/anshikatyagi28",
    live: "#",
    featured: true,
    year: "2025",
  },
];
