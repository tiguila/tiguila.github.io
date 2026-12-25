
import { ArrowUpRight, ChartNoAxesCombined, Landmark, MessageSquare, Mountain } from "lucide-react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { setPageTitle } from "../utils/setPageTitle";

import { LucideIcon } from "lucide-react";

interface Project {
  title: string;
  category: string;
  role: string;
  description: string;
  technologies: string[];
  icon: LucideIcon;
  path: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "Fullstack Banking Application",
    category: "Full-Stack Development",
    role: "Full-Stack Developer · Revature",
    description:
      "Extended a Spring Boot banking REST API into a full-stack application. Built customer dashboards, personal and joint account applications, and transactional workflows for deposits, withdrawals, and fund transfers. Integrated React interfaces with secured backend services and PostgreSQL.",
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Spring Security",
      "REST API",
      "Tailwind CSS",
      "Docker",
      "AWS S3",
      "AWS EC2",
      "AWS RDS",
      "Linux",

    ],
    icon: Landmark,
    path: "/projects/frontend/react-banking-app",
    featured: true,
  },


    {
    title: "Banking Management REST API",
    category: "Backend Development",
    role: "Java Backend Developer · Revature",
    description:
      "RESTful banking API supporting customer registration, joint accounts, deposits, withdrawals, and fund transfers.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "AWS RDS", "JUnit", "Mockito"],
    icon: Landmark,
    path: "/projects/backend/spring-boot",
    featured: false,
  },







  {
    title: "E-Commerce Transaction Data Analysis",
    category: "Data Analytics",
    role: "Python Data Analyst · Revature",
    description:
      "Processed and analyzed transaction data to identify sales trends, customer behavior, and regional insights.",
    technologies: ["Python", "Pandas", "SQLite", "SQL"],
    icon: ChartNoAxesCombined,
    path: "/projects/data-analysis",
  },
  {
    title: "Spring Social Media Blog API",
    category: "Backend Development",
    role: "Backend Developer · Revature",
    description:
      "Built a REST API supporting user authentication and message CRUD operations.",
    technologies: ["Java", "Spring Boot", "Spring Web", "SQL"],
    icon: MessageSquare,
    path: "/projects/backend/social-blog",
  },
  {
    title: "3D UAV Simulation",
    category: "Research & Development",
    role: "Backend Developer · CSULA Research",
    description:
      "Developed 3D navigation and pathfinding simulations using A*.",
    technologies: ["MATLAB", "Simulink", "Blender"],
    icon: Mountain,
    path: "/projects/research/uav-simulation",
  }
];


interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const Icon = project.icon;


  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border
        border-gray-200 dark:border-gray-800
        bg-white dark:bg-gray-900
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl
        ${project.featured ? "md:col-span-2" : ""}`}
    >
      {/* Visual Preview */}
      <div className="relative flex h-48 items-center justify-center
        overflow-hidden bg-gray-100 dark:bg-gray-800">

        <Icon
          size={64}
          strokeWidth={1}
          className="text-gray-400 dark:text-gray-500
            transition-transform duration-300
            group-hover:scale-110"
        />

        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full
            bg-blue-600 px-3 py-1 text-xs font-medium text-white">
            Featured
          </span>
        )}

        <span className="absolute bottom-4 right-4 text-xs
          font-medium uppercase tracking-wider text-gray-500">
          {project.category}
        </span>
      </div>

      {/* Project Information */}
      <div className="space-y-4 p-6">

        <div className="space-y-1">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {project.role}
          </p>

          <h2 className="text-xl font-semibold text-gray-900
            dark:text-white group-hover:text-blue-600
            transition-colors">
            {project.title}
          </h2>

          <p className="text-sm leading-6 text-gray-600
            dark:text-gray-400">
            {project.description}
          </p>
        </div>

        {/* Technology Stack */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-gray-100 px-2.5 py-1
                text-xs font-medium text-gray-600
                dark:bg-gray-800 dark:text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Link */}
        <NavLink
          to={project.path}
          className="inline-flex items-center gap-2
            text-sm font-semibold text-blue-600
            transition-all hover:gap-3 dark:text-blue-400"
        >
          View Project Details
          <ArrowUpRight size={17} />
        </NavLink>

      </div>
    </article>
  );
}

function Projects() {
  useEffect(() => {
    setPageTitle("Projects");
  }, []);

  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-6xl space-y-10">

        {/* Section Heading */}
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase
            tracking-widest text-blue-600">
            My Work
          </p>

          <h1 className="text-4xl font-bold tracking-tight
            text-gray-900 dark:text-white">
            Projects<span className="text-blue-600">.</span>
          </h1>

          <p className="max-w-2xl text-gray-600
            dark:text-gray-400 leading-7">
            A collection of projects showcasing my experience
            in backend development, data analytics, and
            software engineering.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
