

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Banknote,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  CreditCard,
  Database,
  FileCode2,
  GitBranch,
  Landmark,
  LockKeyhole,
  Network,
  Server,
  ShieldCheck,
  TestTube2,
  UserCog,
  Users,
  Wallet,
  Workflow
} from "lucide-react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { setPageTitle } from "../../utils/setPageTitle";

const technologies = [
  "Java 17",
  "Spring Boot",
  "Spring MVC",
  "Spring Security",
  "Spring Data JPA",
  "Hibernate",
  "PostgreSQL",
  "AWS RDS",
  "JUnit 5",
  "Mockito",
  "JaCoCo",
  "Postman",
  "Maven",
];

const features = [
  {
    icon: Users,
    title: "Customer Management",
    description:
      "Customers can register, authenticate, apply for individual or joint accounts, manage invitations, and view accounts they own.",
  },
  {
    icon: Wallet,
    title: "Banking Transactions",
    description:
      "Customers can deposit, withdraw, and transfer funds between accounts, with validation for transaction amounts and account balances.",
  },
  {
    icon: UserCog,
    title: "Employee Operations",
    description:
      "Employees can review customer information, view account balances, and approve or deny pending account applications.",
  },
  {
    icon: ShieldCheck,
    title: "Administrator Controls",
    description:
      "Administrators can manage all accounts, review applications, perform transactions, and cancel eligible accounts.",
  },
  {
    icon: LockKeyhole,
    title: "Authentication & Security",
    description:
      "Session-based authentication, role-based authorization, CSRF protection, and PBKDF2 password hashing help protect the API.",
  },
  {
    icon: Database,
    title: "Persistent Data",
    description:
      "Spring Data JPA and Hibernate connect the application to PostgreSQL, hosted on AWS RDS, for persistent banking records.",
  },
];

const architecture = [
  {
    number: "01",
    title: "Controller Layer",
    description:
      "Receives HTTP requests, validates input, handles API interactions, and returns response DTOs.",
    icon: Network,
  },
  {
    number: "02",
    title: "Service Layer",
    description:
      "Enforces business rules, authorization requirements, and transaction workflows.",
    icon: Workflow,
  },
  {
    number: "03",
    title: "Repository Layer",
    description:
      "Uses Spring Data JPA repositories to access and persist database entities.",
    icon: Database,
  },
  {
    number: "04",
    title: "PostgreSQL Database",
    description:
      "Stores users, accounts, account ownership records, and banking transactions.",
    icon: Server,
  },
];

const endpoints = [
  {
    group: "Authentication",
    items: [
      ["POST", "/api/auth/register", "Register a customer"],
      ["POST", "/api/auth/login", "Start an authenticated session"],
      ["GET", "/api/auth/me", "View current session identity"],
      ["POST", "/api/auth/logout", "End the session"],
    ],
  },
  {
    group: "Customer Accounts",
    items: [
      ["POST", "/api/accounts/applications/individual", "Apply for an individual account"],
      ["POST", "/api/accounts/applications/joint", "Apply for a joint account"],
      ["GET", "/api/accounts", "View owned accounts"],
      ["GET", "/api/accounts/invitations", "View pending invitations"],
      ["POST", "/api/accounts/{id}/deposit", "Deposit funds"],
      ["POST", "/api/accounts/{id}/withdraw", "Withdraw funds"],
      ["POST", "/api/accounts/transfer", "Transfer funds"],
    ],
  },
  {
    group: "Employee & Admin",
    items: [
      ["GET", "/api/v1/bank/customers", "View customer information"],
      ["GET", "/api/v1/bank/accounts", "View all accounts (admin)"],
      ["POST", "/api/v1/bank/accounts/{id}/approve", "Approve an application"],
      ["POST", "/api/v1/bank/accounts/{id}/deny", "Deny an application"],
      ["POST", "/api/v1/bank/accounts/{id}/cancel", "Cancel an eligible account"],
    ],
  },
];

const businessRules = [
  "New public registrations receive the CUSTOMER role.",
  "New account applications begin with PENDING status and a zero balance.",
  "Joint accounts require all owners to accept before approval.",
  "Money operations require approved accounts and positive amounts.",
  "Withdrawals and transfers cannot overdraw an account.",
  "Customers must have accepted ownership of accounts they deposit into or withdraw from.",
  "Administrators can perform transactions without account ownership requirements.",
  "Account cancellation requires a zero balance.",
];

function SpringBootBackend() {
  useEffect(() => {
    setPageTitle("Spring Boot Banking App");
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-[#09090b] dark:text-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Back navigation */}
        <NavLink
          to="/projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-gray-900 dark:hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </NavLink>

        {/* Hero */}
        <section className="mb-16">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400">
              Backend Development
            </span>
            <span className="rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-500 dark:border-white/10">
              Revature
            </span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <div>
              <h1 className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Spring Boot
                <span className="block text-blue-600 dark:text-blue-400">
                  Banking Application
                </span>
              </h1>

              <p className="max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400">
                A RESTful banking application built with Java and Spring Boot.
                Designed to simulate real-world banking operations through
                secure APIs, role-based access, account management, and
                transactional money transfers.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://github.com/adams-x0/spring-boot-banking"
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
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Project summary card */}
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400">
                  <Landmark size={25} />
                </div>
                <div>
                  <p className="font-semibold">Project Overview</p>
                  <p className="text-xs text-gray-500">Backend REST API</p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Role</span>
                  <span className="font-medium">Java Backend Developer</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Organization</span>
                  <span className="font-medium">Revature</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Architecture</span>
                  <span className="font-medium">Three-Tier</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Database</span>
                  <span className="font-medium">PostgreSQL / AWS RDS</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Project Type</span>
                  <span className="font-medium">Paired Project</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testing metrics */}
        <section className="mb-20">
          <div className="mb-6">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Quality Assurance
            </p>
            <h2 className="mt-2 text-2xl font-bold">Testing & Validation</h2>
            <p className="mt-2 text-sm text-gray-500">
              Recorded validation results from December 4, 2026.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "470", label: "JUnit Tests", icon: TestTube2 },
              { value: "99.77%", label: "Service Line Coverage", icon: ClipboardCheck },
              { value: "100%", label: "Service Branch Coverage", icon: CheckCircle2 },
              { value: "182", label: "Postman Assertions Passed", icon: CheckCircle2 },
            ].map((metric) => {
              const Icon = metric.icon;

              return (
                <div
                  key={metric.label}
                  className="rounded-xl border border-gray-200 p-5 dark:border-white/10"
                >
                  <Icon className="mb-4 text-blue-600 dark:text-blue-400" size={21} />
                  <p className="text-3xl font-bold tracking-tight">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">{metric.label}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Overview */}
        <section className="mb-20 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Overview
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Simulating real-world banking operations
            </h2>
          </div>

          <div className="space-y-4 leading-7 text-gray-600 dark:text-gray-400">
            <p>
              The application provides a REST API that supports three types of
              users: customers, employees, and administrators. Each role has
              specific permissions for accessing customer information,
              managing accounts, and performing financial transactions.
            </p>
            <p>
              Customers can register, apply for individual or joint accounts,
              accept joint-account invitations, and manage their money.
              Employees can review customer information and account
              applications, while administrators have broader account
              management privileges.
            </p>
            <p>
              The application separates HTTP handling, business logic, and
              database access into distinct layers to keep responsibilities
              organized and maintainable.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Functionality
            </p>
            <h2 className="mt-2 text-2xl font-bold">Core Features</h2>
            <p className="mt-2 max-w-2xl text-gray-500">
              A role-based banking system with account workflows, transaction
              processing, and administrative operations.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-gray-200 p-6 transition hover:border-blue-500/40 hover:bg-gray-50 dark:border-white/10 dark:hover:bg-white/[0.03]"
                >
                  <div className="mb-4 inline-flex rounded-lg bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400">
                    <Icon size={21} />
                  </div>
                  <h3 className="mb-2 font-semibold">{feature.title}</h3>
                  <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Roles */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Authorization
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Role-Based Access Control
            </h2>
            <p className="mt-2 text-gray-500">
              Each role has a different level of access to the banking system.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 p-6 dark:border-white/10">
              <Users className="mb-4 text-blue-600 dark:text-blue-400" size={23} />
              <h3 className="mb-3 text-lg font-semibold">Customer</h3>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li>Register and authenticate</li>
                <li>Apply for individual or joint accounts</li>
                <li>Accept or decline invitations</li>
                <li>View owned accounts</li>
                <li>Deposit, withdraw, and transfer funds</li>
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 dark:border-white/10">
              <UserCog className="mb-4 text-blue-600 dark:text-blue-400" size={23} />
              <h3 className="mb-3 text-lg font-semibold">Employee</h3>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li>View customer personal information</li>
                <li>View customer accounts and balances</li>
                <li>Review pending applications</li>
                <li>Approve or deny applications</li>
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 dark:border-white/10">
              <ShieldCheck className="mb-4 text-blue-600 dark:text-blue-400" size={23} />
              <h3 className="mb-3 text-lg font-semibold">Administrator</h3>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li>View all accounts</li>
                <li>Approve or deny applications</li>
                <li>Deposit, withdraw, and transfer funds</li>
                <li>Cancel eligible accounts</li>
                <li>Perform operations without ownership requirements</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="mb-20 scroll-mt-10">
          <div className="mb-8">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              System Design
            </p>
            <h2 className="mt-2 text-2xl font-bold">Three-Tier Architecture</h2>
            <p className="mt-2 max-w-2xl text-gray-500">
              The application separates request handling, business logic, and
              persistence into independent layers.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-white/10 dark:bg-white/[0.02] sm:p-8">
            <div className="mb-8 flex flex-col items-center gap-2">
              <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-6 py-3 text-center">
                <p className="text-sm font-semibold">HTTP Requests</p>
                <p className="text-xs text-gray-500">REST API</p>
              </div>
              <ArrowRight className="rotate-90 text-gray-400" size={20} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {architecture.map((layer, index) => {
                const Icon = layer.icon;

                return (
                  <div key={layer.number} className="relative">
                    <div className="h-full rounded-xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-[#111114]">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                          {layer.number}
                        </span>
                        <Icon size={20} className="text-gray-400" />
                      </div>
                      <h3 className="mb-2 font-semibold">{layer.title}</h3>
                      <p className="text-xs leading-5 text-gray-500">
                        {layer.description}
                      </p>
                    </div>
                    {index < architecture.length - 1 && (
                      <ArrowRight
                        size={17}
                        className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 text-blue-500 lg:block"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-7 rounded-lg border border-dashed border-gray-300 p-4 text-center dark:border-white/15">
              <Database
                size={19}
                className="mx-auto mb-2 text-blue-600 dark:text-blue-400"
              />
              <p className="text-sm font-medium">Data Persistence</p>
              <p className="mt-1 text-xs text-gray-500">
                Spring Data JPA · Hibernate · PostgreSQL on AWS RDS
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
              <Code2 size={19} className="mb-2 text-blue-600 dark:text-blue-400" />
              <p className="text-sm font-semibold">DTOs</p>
              <p className="mt-1 text-xs leading-5 text-gray-500">
                Response DTOs prevent recursive entity serialization and
                exclude password hashes.
              </p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
              <GitBranch size={19} className="mb-2 text-blue-600 dark:text-blue-400" />
              <p className="text-sm font-semibold">Service Layer</p>
              <p className="mt-1 text-xs leading-5 text-gray-500">
                Centralizes business rules, permissions, and transaction logic.
              </p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
              <Database size={19} className="mb-2 text-blue-600 dark:text-blue-400" />
              <p className="text-sm font-semibold">Repository Layer</p>
              <p className="mt-1 text-xs leading-5 text-gray-500">
                Uses JPA entities and repositories to interact with PostgreSQL.
              </p>
            </div>
          </div>
        </section>

        {/* Transaction handling */}
        <section className="mb-20 grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Transaction Processing
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Protecting account balances
            </h2>
            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
              Money operations are handled through a shared
              TransactionService used by customer and administrator
              transaction endpoints. Database transactions and pessimistic
              account locks help protect balance updates when operations
              overlap.
            </p>
            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
              For transfers, account locks are acquired in ascending account
              ID order to help avoid deadlocks caused by inconsistent lock
              ordering.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400">
                <Banknote size={22} />
              </div>
              <div>
                <h3 className="font-semibold">Transfer Workflow</h3>
                <p className="text-xs text-gray-500">Simplified transaction flow</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                "Receive transfer request",
                "Validate amount and account state",
                "Verify source account authorization",
                "Acquire account locks in ascending ID order",
                "Update source and destination balances",
                "Persist transaction records",
              ].map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {index + 1}
                  </span>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Business rules */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Validation & Integrity
            </p>
            <h2 className="mt-2 text-2xl font-bold">Business Rules</h2>
            <p className="mt-2 text-gray-500">
              Important rules enforced by the service layer.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
            {businessRules.map((rule) => (
              <div key={rule} className="flex items-start gap-3">
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
                />
                <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {rule}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* API */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              API Design
            </p>
            <h2 className="mt-2 text-2xl font-bold">REST API Endpoints</h2>
            <p className="mt-2 max-w-2xl text-gray-500">
              The application exposes HTTP endpoints for authentication,
              account management, transactions, and administrative operations.
            </p>
          </div>

          <div className="space-y-5">
            {endpoints.map((group) => (
              <div
                key={group.group}
                className="overflow-hidden rounded-xl border border-gray-200 dark:border-white/10"
              >
                <div className="border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <h3 className="text-sm font-semibold">{group.group}</h3>
                </div>

                <div className="divide-y divide-gray-100 dark:divide-white/[0.06]">
                  {group.items.map(([method, path, description]) => (
                    <div
                      key={`${method}-${path}`}
                      className="grid gap-2 px-5 py-3 sm:grid-cols-[75px_1fr_1fr] sm:items-center"
                    >
                      <span
                        className={`w-fit rounded px-2 py-1 text-[10px] font-bold ${
                          method === "GET"
                            ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                            : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        }`}
                      >
                        {method}
                      </span>
                      <code className="break-all text-xs text-gray-700 dark:text-gray-300">
                        {path}
                      </code>
                      <span className="text-xs text-gray-500">
                        {description}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-3 text-xs text-gray-500">
            Selected endpoints shown. See the project repository for the
            complete API implementation.
          </p>
        </section>

        {/* Security */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Application Security
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Authentication & Authorization
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 p-6 dark:border-white/10">
              <LockKeyhole
                className="mb-4 text-blue-600 dark:text-blue-400"
                size={23}
              />
              <h3 className="mb-2 font-semibold">Session-Based Authentication</h3>
              <p className="text-sm leading-6 text-gray-500">
                Authentication uses an HTTP session identified by a
                JSESSIONID cookie rather than bearer tokens. CSRF tokens are
                required for state-changing requests.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 dark:border-white/10">
              <ShieldCheck
                className="mb-4 text-blue-600 dark:text-blue-400"
                size={23}
              />
              <h3 className="mb-2 font-semibold">Role-Based Authorization</h3>
              <p className="text-sm leading-6 text-gray-500">
                Customer, employee, and administrator permissions are enforced
                by the application's security and service layers. Public
                registration cannot assign privileged roles.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-gray-200 p-6 dark:border-white/10">
            <h3 className="mb-2 font-semibold">Additional Security Measures</h3>
            <div className="grid gap-3 text-sm text-gray-500 sm:grid-cols-2">
              <p>• PBKDF2 password hashing</p>
              <p>• CSRF protection for state-changing requests</p>
              <p>• Password-breach check during registration</p>
              <p>• Response DTOs exclude password hashes</p>
            </div>
          </div>
        </section>

        {/* Testing */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Testing
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Automated & API Testing
            </h2>
            <p className="mt-2 max-w-2xl text-gray-500">
              Service-layer business logic was tested with JUnit 5 and Mockito.
              Postman collections were used to verify API workflows and
              expected responses.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 p-6 dark:border-white/10">
              <TestTube2
                className="mb-4 text-blue-600 dark:text-blue-400"
                size={23}
              />
              <h3 className="mb-2 font-semibold">JUnit 5 & Mockito</h3>
              <p className="text-sm leading-6 text-gray-500">
                Automated tests cover service-layer business rules, including
                validation, permissions, account applications, and transaction
                behavior.
              </p>
              <p className="mt-4 text-sm font-semibold">470 tests recorded</p>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 dark:border-white/10">
              <FileCode2
                className="mb-4 text-blue-600 dark:text-blue-400"
                size={23}
              />
              <h3 className="mb-2 font-semibold">Postman API Testing</h3>
              <p className="text-sm leading-6 text-gray-500">
                A presentation collection exercises registration, customer
                applications, joint invitations, employee review, customer
                transactions, permissions, and admin operations.
              </p>
              <p className="mt-4 text-sm font-semibold">182 assertions passed</p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-5 text-gray-500">
            Coverage figures reflect the recorded validation run. Mock-based
            tests do not independently establish real database rollback or
            concurrent-request behavior.
          </p>
        </section>

        {/* Tech stack */}
        <section className="mb-20">
          <div className="mb-6">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Tools & Technologies
            </p>
            <h2 className="mt-2 text-2xl font-bold">Technology Stack</h2>
          </div>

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
        </section>

        {/* Closing CTA */}
        <section className="rounded-2xl border border-gray-200 bg-gray-50 p-8 dark:border-white/10 dark:bg-white/[0.03] sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <CreditCard size={19} />
                <span className="text-sm font-medium">Spring Boot Banking App</span>
              </div>
              <h2 className="text-2xl font-bold">
                Interested in the implementation?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                Explore the source code, database schema, API collections, and
                project documentation.
              </p>
            </div>

            <a
              href="https://github.com/adams-x0/spring-boot-banking"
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

        {/* Project navigation */}
        <div className="mt-10 flex items-center justify-between border-t border-gray-200 pt-6 dark:border-white/10">
          <NavLink
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-gray-900 dark:hover:text-white"
          >
            <ArrowLeft size={16} />
            All Projects
          </NavLink>

          <NavLink
            to="/projects/data-analysis"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition hover:text-blue-500 dark:text-blue-400"
          >
            Next Project
            <ArrowRight size={16} />
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default SpringBootBackend;
