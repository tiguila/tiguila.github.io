
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  GitBranch,
  LayoutDashboard,
  Monitor,
  RefreshCw,
  Server,
  ShieldCheck,
  Users,
  Wallet,
  Workflow,
} from "lucide-react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { setPageTitle } from "../../utils/setPageTitle";

const GITHUB_URL = "https://github.com/d4hy/capstone_project/";

const technologies = [
  "React",
  "TypeScript",
  "JavaScript",
  "React Router",
  "Tailwind CSS",
  "Java",
  "Spring Boot",
  "REST API",
  "PostgreSQL",
  "AWS S3",
  "AWS EC2",
  "AWS RDS",
  "Docker",
  "Docker Hub",
  "Linux",
];

const features = [
  {
    icon: LayoutDashboard,
    title: "Customer Dashboard",
    description:
      "Displays customer-owned accounts, balances, account holders, and account statuses. Supports both personal and joint accounts.",
  },
  {
    icon: Users,
    title: "Account Applications",
    description:
      "Provides personal and joint account application workflows, allowing customers to apply for accounts and track application status.",
  },
  {
    icon: Wallet,
    title: "Deposits & Withdrawals",
    description:
      "Allows customers to deposit and withdraw funds from eligible accounts with input validation and transaction feedback.",
  },
  {
    icon: ArrowLeftRight,
    title: "Fund Transfers",
    description:
      "Enables customers to transfer money between accounts with source-account selection, destination details, and transaction validation.",
  },
  {
    icon: ShieldCheck,
    title: "Session-Aware Integration",
    description:
      "Communicates with secured Spring Boot endpoints through a shared API client supporting authenticated customer sessions.",
  },
  {
    icon: RefreshCw,
    title: "Application State & Feedback",
    description:
      "Handles pending operations, validation errors, submission feedback, and account balance refreshes after successful transactions.",
  },
];

const architecture = [
  {
    number: "01",
    title: "Presentation Layer",
    description:
      "React components render the customer dashboard, account information, application forms, and transaction interfaces.",
    icon: Monitor,
  },
  {
    number: "02",
    title: "Frontend Application Logic",
    description:
      "React state, routing, form validation, and API integration coordinate customer-facing application workflows.",
    icon: Workflow,
  },
  {
    number: "03",
    title: "Backend Services",
    description:
      "Spring Boot REST endpoints handle authentication, authorization, business rules, and banking transactions.",
    icon: Server,
  },
  {
    number: "04",
    title: "Database Layer",
    description:
      "PostgreSQL stores customer records, account ownership, account balances, and transaction data.",
    icon: Database,
  },
];

const contributions = [
  "Implemented customer account dashboards displaying balances, account statuses, and ownership information.",
  "Developed personal and joint account application workflows.",
  "Integrated deposit, withdrawal, and fund transfer components with REST API endpoints.",
  "Implemented joint account ownership displays, including identification of the signed-in customer.",
  "Added input validation, pending states, and transaction feedback to improve the customer experience.",
  "Implemented account balance refreshes after successful transactions.",
  "Verified transaction scenarios involving invalid amounts, overdrafts, ownership restrictions, and failed transfers.",
];

const deployment = [
  {
    icon: Cloud,
    title: "Frontend Hosting",
    platform: "Amazon S3",
    description:
      "The production React build is deployed to an Amazon S3 bucket for static website hosting.",
    label: "Frontend",
  },
  {
    icon: Server,
    title: "Backend Hosting",
    platform: "Amazon EC2",
    description:
      "The containerized Spring Boot application runs on an Amazon EC2 instance and exposes REST API endpoints.",
    label: "Backend",
  },
  {
    icon: Database,
    title: "Database Hosting",
    platform: "Amazon RDS",
    description:
      "Amazon RDS hosts the PostgreSQL database used for persistent customer, account, and transaction data.",
    label: "Database",
  },
];

function ReactFrontEnd() {
  useEffect(() => {
    setPageTitle("Banking Application | React Frontend");
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-[#09090b] dark:text-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Back Navigation */}
        <NavLink
          to="/projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-gray-900 dark:hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </NavLink>

        {/* Hero Section */}
        <section className="mb-16">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
              Frontend Development
            </span>

            <span className="rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-500 dark:border-white/10">
              Full-Stack Banking Application
            </span>
          </div>

          <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Banking Application
            <span className="mt-2 block text-blue-600 dark:text-blue-400">
              React Frontend
            </span>
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg">
            A customer-facing banking application built with React and
            TypeScript. The frontend provides an interactive experience
            for managing bank accounts, submitting account applications,
            and performing financial transactions through a Spring Boot
            REST API.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              <GitBranch size={17} />
              View Source Code
              <ArrowUpRight size={15} />
            </a>

            <a
              href="#architecture"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium transition hover:bg-gray-100 dark:border-white/15 dark:hover:bg-white/5"
            >
              Explore Architecture
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        {/* Project Information */}
        <section className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Project",
              value: "Banking Application",
            },
            {
              label: "Frontend",
              value: "React + TypeScript",
            },
            {
              label: "Backend",
              value: "Spring Boot",
            },
            {
              label: "Deployment",
              value: "AWS",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 p-5 dark:border-white/10"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                {item.label}
              </p>
              <p className="mt-2 font-semibold">{item.value}</p>
            </div>
          ))}
        </section>

        {/* Overview */}
        <section className="mb-20">
          <div className="mb-6">
            <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
              01 / Overview
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Building the customer experience
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-5">
            <div className="space-y-4 text-sm leading-7 text-gray-600 dark:text-gray-400 lg:col-span-3">
              <p>
                The frontend is responsible for providing customers with
                a simple and intuitive interface to interact with the
                banking system. Built with React and TypeScript, the
                application organizes banking functionality into
                reusable components and interactive workflows.
              </p>

              <p>
                Customers can view their accounts, apply for personal
                or joint accounts, deposit and withdraw funds, and
                transfer money between accounts. The frontend
                communicates with the Spring Boot backend through
                RESTful API endpoints.
              </p>

              <p>
                Particular attention is given to authenticated
                interactions, account ownership, input validation,
                transaction feedback, and keeping displayed account
                information synchronized with backend data.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-white/[0.03] lg:col-span-2">
              <h3 className="mb-5 font-semibold">Project Highlights</h3>

              <ul className="space-y-4">
                {[
                  "Component-based React architecture",
                  "Type-safe development with TypeScript",
                  "REST API integration",
                  "Authenticated customer workflows",
                  "Personal and joint account support",
                  "Cloud deployment using AWS",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
              02 / Features
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Core application functionality
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400">
              The frontend brings the banking system's core capabilities
              together through a collection of customer-facing features.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-gray-200 p-6 transition hover:border-blue-300 dark:border-white/10 dark:hover:border-blue-500/40"
                >
                  <div className="mb-5 flex size-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Icon size={20} />
                  </div>

                  <h3 className="mb-2 font-semibold">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="mb-20 scroll-mt-10">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
              03 / Architecture
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              How the application works
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400">
              The React frontend communicates with the backend through
              REST APIs, while the backend handles business logic and
              database operations.
            </p>
          </div>

          <div className="space-y-3">
            {architecture.map((layer, index) => {
              const Icon = layer.icon;

              return (
                <div key={layer.number}>
                  <div className="flex flex-col gap-4 rounded-xl border border-gray-200 p-5 sm:flex-row sm:items-center dark:border-white/10">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                      <Icon size={21} />
                    </div>

                    <div className="flex-1">
                      <div className="mb-1 flex items-center gap-3">
                        <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                          {layer.number}
                        </span>
                        <h3 className="font-semibold">
                          {layer.title}
                        </h3>
                      </div>

                      <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
                        {layer.description}
                      </p>
                    </div>
                  </div>

                  {index < architecture.length - 1 && (
                    <div className="flex justify-center py-2">
                      <div className="h-5 w-px bg-gray-300 dark:bg-white/20" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/50 p-5 dark:border-blue-500/20 dark:bg-blue-500/5">
            <div className="flex items-start gap-3">
              <Code2
                size={19}
                className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
              />
              <div>
                <h3 className="font-semibold">Frontend responsibility</h3>
                <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  React manages presentation, navigation, user input,
                  and API communication. The backend remains responsible
                  for enforcing banking rules, validating transactions,
                  and persisting data.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contributions */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
              04 / Contributions
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              My implementation work
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400">
              Areas of development and integration contributing to
              the customer-facing banking experience.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-6 dark:border-white/10 sm:p-8">
            <ul className="space-y-5">
              {contributions.map((contribution, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="pt-0.5 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {contribution}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Deployment */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
              05 / Deployment
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Deployed on AWS
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400">
              The application uses separate cloud services for frontend
              hosting, backend execution, and persistent data storage.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {deployment.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-gray-200 p-6 dark:border-white/10"
                >
                  <div className="mb-5 flex size-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Icon size={21} />
                  </div>

                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">
                    {item.label}
                  </p>

                  <h3 className="font-semibold">{item.title}</h3>

                  <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                    {item.platform}
                  </p>

                  <p className="mt-4 text-sm leading-6 text-gray-500 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Deployment Flow */}
          <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-white/[0.03] sm:p-8">
            <h3 className="mb-6 font-semibold">Application deployment flow</h3>

            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:gap-2">
              {[
                { name: "Customer Browser", detail: "User interface" },
                { name: "AWS S3", detail: "React frontend" },
                { name: "AWS EC2", detail: "Spring Boot API" },
                { name: "AWS RDS", detail: "PostgreSQL" },
              ].map((item, index, array) => (
                <div
                  key={item.name}
                  className="flex w-full flex-col items-center text-center sm:flex-1"
                >
                  <div className="w-full rounded-lg border border-gray-200 bg-white px-3 py-4 dark:border-white/10 dark:bg-[#09090b]">
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.detail}
                    </p>
                  </div>

                  {index < array.length - 1 && (
                    <div className="py-2 text-gray-400 sm:px-2">
                      <span className="sm:hidden">↓</span>
                      <span className="hidden sm:inline">→</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-5 text-gray-500">
              The browser loads the frontend hosted on S3. The frontend
              makes API requests to the Spring Boot backend running on
              EC2, which interacts with PostgreSQL hosted on RDS.
            </p>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
              06 / Technology
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Technology stack
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-200 p-6 dark:border-white/10 sm:p-8">
            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* GitHub CTA */}
        <section className="mb-16 rounded-2xl border border-gray-200 bg-gray-50 p-8 dark:border-white/10 dark:bg-white/[0.03] sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <Code2 size={19} />
                <span className="text-sm font-medium">
                  React Banking Frontend
                </span>
              </div>

              <h2 className="text-2xl font-bold">
                Explore the source code
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500 dark:text-gray-400">
                Explore the project repository, frontend implementation,
                application workflows, and deployment configuration.
              </p>
            </div>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              <GitBranch size={17} />
              View GitHub
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        {/* Back Navigation */}
        <div className="flex flex-col justify-between gap-4 border-t border-gray-200 pt-8 dark:border-white/10 sm:flex-row sm:items-center">
          <NavLink
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-gray-900 dark:hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </NavLink>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-gray-900 dark:hover:text-white"
          >
            View Repository
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default ReactFrontEnd;
