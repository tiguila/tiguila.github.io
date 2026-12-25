
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Database,
  FileCode,
  MessageSquare,
  Server,
  ShieldCheck,
  Terminal,
  Users,
  Workflow
} from "lucide-react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { setPageTitle } from "../../utils/setPageTitle";


const technologies = [
  "Java",
  "Spring Boot",
  "Spring Web",
  "SQL",
];

const features = [
  {
    title: "User Authentication",
    description:
      "Support user registration and authentication to establish secure access to the application.",
    icon: ShieldCheck,
  },
  {
    title: "Message Management",
    description:
      "Allow users to create, retrieve, update, and delete messages through REST endpoints.",
    icon: MessageSquare,
  },
  {
    title: "User Management",
    description:
      "Manage user information and associate messages with their respective authors.",
    icon: Users,
  },
];

const developmentSteps = [
  {
    number: "01",
    title: "API Design",
    description:
      "Defined REST endpoints and HTTP methods to support user and message management.",
    icon: Workflow,
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Implemented application logic using Java and Spring Boot, organizing functionality into appropriate backend layers.",
    icon: Server,
  },
  {
    number: "03",
    title: "Database Integration",
    description:
      "Integrated SQL database operations to persist and retrieve user and message information.",
    icon: Database,
  },
  {
    number: "04",
    title: "API Testing",
    description:
      "Verified endpoint behavior, request handling, and CRUD operations through API testing.",
    icon: Terminal,
  },
];

function SocialMedia() {
  useEffect(() => {
    setPageTitle("Spring Social Media Blog API");
  }, []);

  return (
    <main className="px-4 py-12">
      <div className="mx-auto max-w-5xl space-y-12">

        {/* Back Navigation */}
        <NavLink
          to="/projects"
          className="inline-flex items-center gap-2 text-sm
            text-gray-500 transition-colors hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </NavLink>

        {/* Hero Section */}
        <section className="space-y-6">

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-blue-50 px-3 py-1
              text-xs font-semibold text-blue-700
              dark:bg-blue-950 dark:text-blue-300">
              BACKEND DEVELOPMENT
            </span>

            <span className="text-sm text-gray-500">
              Revature · Backend Developer
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight
              text-gray-900 dark:text-white md:text-5xl">
              Spring Social Media
              <span className="text-blue-600"> Blog API.</span>
            </h1>

            <p className="max-w-2xl text-lg leading-8
              text-gray-600 dark:text-gray-400">
              A RESTful backend application designed to support
              user authentication and message management through
              structured API endpoints and database operations.
            </p>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-gray-200
                  bg-white px-3 py-2 text-sm font-medium
                  text-gray-700 dark:border-gray-800
                  dark:bg-gray-900 dark:text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>

        </section>

        {/* API Preview */}
        <section className="overflow-hidden rounded-2xl border
          border-gray-200 bg-gray-50 dark:border-gray-800
          dark:bg-gray-900">

          <div className="flex items-center justify-between
            border-b border-gray-200 px-5 py-4
            dark:border-gray-800">
            <div className="flex items-center gap-2">
              <Code2 size={18} className="text-blue-600" />
              <span className="text-sm font-semibold
                text-gray-700 dark:text-gray-200">
                API Architecture
              </span>
            </div>

            <span className="text-xs text-gray-400">
              REST API
            </span>
          </div>

          <div className="grid gap-4 p-6 md:grid-cols-3">

            <div className="rounded-xl bg-white p-5
              dark:bg-gray-800">
              <div className="mb-4 flex items-center gap-2">
                <Users className="text-blue-600" size={23} />
                <span className="text-xs font-semibold
                  text-gray-400">
                  USERS
                </span>
              </div>

              <h3 className="font-semibold text-gray-900
                dark:text-white">
                User Management
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Register and manage user accounts through
                backend API endpoints.
              </p>
            </div>

            <div className="rounded-xl bg-white p-5
              dark:bg-gray-800">
              <div className="mb-4 flex items-center gap-2">
                <MessageSquare className="text-blue-600" size={23} />
                <span className="text-xs font-semibold
                  text-gray-400">
                  MESSAGES
                </span>
              </div>

              <h3 className="font-semibold text-gray-900
                dark:text-white">
                Message CRUD
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Create, retrieve, update, and delete
                messages using REST operations.
              </p>
            </div>

          </div>
        </section>

        {/* Main Content + Sidebar */}
        <section className="grid gap-10 md:grid-cols-[1fr_280px]">

          <div className="space-y-10">

            {/* Overview */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900
                dark:text-white">
                Project Overview
              </h2>

              <p className="leading-8 text-gray-600
                dark:text-gray-400">
                The Spring Social Media Blog API is a backend
                application developed to provide the core
                functionality of a social media platform.
                It exposes RESTful endpoints that allow users
                to interact with the application and manage
                messages.
              </p>

              <p className="leading-8 text-gray-600
                dark:text-gray-400">
                Built using Java and Spring Boot, the application
                separates backend responsibilities into manageable
                components and integrates with a SQL database
                to store and retrieve application data.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-gray-900
                dark:text-white">
                Core Features
              </h2>

              <div className="grid gap-4">
                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="flex gap-4 rounded-xl border
                        border-gray-200 p-5
                        dark:border-gray-800"
                    >
                      <div className="flex h-11 w-11 shrink-0
                        items-center justify-center rounded-xl
                        bg-blue-50 dark:bg-blue-950">
                        <Icon size={21} className="text-blue-600" />
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-semibold text-gray-900
                          dark:text-white">
                          {feature.title}
                        </h3>

                        <p className="text-sm leading-7
                          text-gray-600 dark:text-gray-400">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CRUD Operations */}
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-gray-900
                dark:text-white">
                RESTful Operations
              </h2>

              <p className="text-sm leading-7 text-gray-600
                dark:text-gray-400">
                The API uses HTTP methods to perform operations
                on application resources.
              </p>

              <div className="overflow-hidden rounded-xl border
                border-gray-200 dark:border-gray-800">

                {[
                  {
                    method: "POST",
                    endpoint: "/messages",
                    description: "Create a message",
                    color: "text-green-600 bg-green-50 dark:bg-green-950",
                  },
                  {
                    method: "GET",
                    endpoint: "/messages",
                    description: "Retrieve messages",
                    color: "text-blue-600 bg-blue-50 dark:bg-blue-950",
                  },
                  {
                    method: "PATCH",
                    endpoint: "/messages/{id}",
                    description: "Update a message",
                    color: "text-yellow-700 bg-yellow-50 dark:bg-yellow-950",
                  },
                  {
                    method: "DELETE",
                    endpoint: "/messages/{id}",
                    description: "Delete a message",
                    color: "text-red-600 bg-red-50 dark:bg-red-950",
                  },
                ].map((operation) => (
                  <div
                    key={operation.method}
                    className="flex flex-wrap items-center
                      justify-between gap-3 border-b
                      border-gray-200 p-4 last:border-0
                      dark:border-gray-800"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`rounded-md px-2 py-1
                        font-mono text-xs font-bold
                        ${operation.color}`}>
                        {operation.method}
                      </span>

                      <code className="text-sm text-gray-700
                        dark:text-gray-300">
                        {operation.endpoint}
                      </code>
                    </div>

                    <span className="text-xs text-gray-500">
                      {operation.description}
                    </span>
                  </div>
                ))}

              </div>

              <p className="text-xs text-gray-400">
                Illustrative endpoint structure. Adjust paths and
                supported HTTP methods to match your implementation.
              </p>
            </div>

            {/* Development Workflow */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900
                dark:text-white">
                Development Workflow
              </h2>

              <div className="space-y-6">
                {developmentSteps.map((step) => {
                  const Icon = step.icon;

                  return (
                    <div key={step.number} className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0
                        items-center justify-center rounded-xl
                        bg-blue-50 dark:bg-blue-950">
                        <Icon size={22} className="text-blue-600" />
                      </div>

                      <div className="space-y-1">
                        <span className="text-xs font-semibold
                          tracking-widest text-blue-600">
                          STEP {step.number}
                        </span>

                        <h3 className="font-semibold text-gray-900
                          dark:text-white">
                          {step.title}
                        </h3>

                        <p className="text-sm leading-7
                          text-gray-600 dark:text-gray-400">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Technical Concepts */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900
                dark:text-white">
                Technical Concepts
              </h2>

              <div className="flex flex-wrap gap-2">
                {[
                  "REST Architecture",
                  "HTTP Methods",
                  "Request / Response Handling",
                  "CRUD Operations",
                  "Java OOP",
                  "Spring Boot",
                  "SQL Queries",
                  "Backend Development",
                ].map((concept) => (
                  <span
                    key={concept}
                    className="rounded-lg border border-gray-200
                      px-3 py-2 text-sm text-gray-600
                      dark:border-gray-800 dark:text-gray-400"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <aside className="space-y-6">

            {/* Project Information */}
            <div className="rounded-2xl border border-gray-200
              p-5 dark:border-gray-800">

              <h3 className="mb-5 font-semibold text-gray-900
                dark:text-white">
                Project Information
              </h3>

              <div className="space-y-5 text-sm">

                <div>
                  <p className="text-gray-400">Role</p>
                  <p className="mt-1 font-medium text-gray-800
                    dark:text-gray-200">
                    Backend Developer
                  </p>
                </div>

                <div>
                  <p className="text-gray-400">Organization</p>
                  <p className="mt-1 font-medium text-gray-800
                    dark:text-gray-200">
                    Revature
                  </p>
                </div>

                <div>
                  <p className="text-gray-400">Category</p>
                  <p className="mt-1 font-medium text-gray-800
                    dark:text-gray-200">
                    Backend Development
                  </p>
                </div>

                <div>
                  <p className="text-gray-400">Technologies</p>
                  <p className="mt-1 font-medium text-gray-800
                    dark:text-gray-200">
                    Java, Spring Boot, Spring Web, SQL
                  </p>
                </div>

              </div>
            </div>

            {/* Source Code */}
            <div className="rounded-2xl border border-gray-200
              p-5 dark:border-gray-800">

              <div className="mb-3 flex items-center gap-2">
                <FileCode size={18} className="text-blue-600" />
                <h3 className="font-semibold text-gray-900
                  dark:text-white">
                  Source Code
                </h3>
              </div>

              <p className="mb-4 text-sm leading-6 text-gray-500">
                Explore the backend implementation and API
                endpoints in the project repository.
              </p>

              <a
                href="https://github.com/tiguila/social-media-app-backend/tree/main"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2
                  text-sm font-semibold text-blue-600
                  hover:text-blue-700"
              >
                View on GitHub
                <ArrowUpRight size={16} />
              </a>
            </div>

          </aside>
        </section>

        {/* Bottom Navigation */}
        <section className="border-t border-gray-200 pt-8
          dark:border-gray-800">
          <NavLink
            to="/projects"
            className="inline-flex items-center gap-2
              text-sm font-semibold text-blue-600
              transition-all hover:gap-3"
          >
            <ArrowLeft size={17} />
            Explore More Projects
          </NavLink>
        </section>

      </div>
    </main>
  );
}

export default SocialMedia;
