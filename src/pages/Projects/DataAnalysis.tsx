
import {
  ArrowLeft,
  BarChart3,
  ChartNoAxesCombined,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  MapPin,
  TrendingUp,
  Users
} from "lucide-react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { setPageTitle } from "../../utils/setPageTitle";

const technologies = [
  "Python",
  "Pandas",
  "SQLite",
  "SQL",
];

const analysisSteps = [
  {
    number: "01",
    title: "Data Collection",
    description:
      "Imported transaction datasets and examined their structure, fields, and data quality.",
    icon: Database,
  },
  {
    number: "02",
    title: "Data Cleaning",
    description:
      "Used Python and Pandas to handle missing values, remove inconsistencies, and prepare the data.",
    icon: FileSpreadsheet,
  },
  {
    number: "03",
    title: "Exploratory Analysis",
    description:
      "Queried transaction records to identify purchasing patterns, sales trends, and customer behavior.",
    icon: ChartNoAxesCombined,
  },
  {
    number: "04",
    title: "Insights & Reporting",
    description:
      "Organized findings into meaningful observations to support data-driven business decisions.",
    icon: BarChart3,
  },
];

function DataAnalysis() {
  useEffect(() => {
    setPageTitle("E-Commerce Data Analysis");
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
              DATA ANALYTICS
            </span>

            <span className="text-sm text-gray-500">
              Revature · Python Data Analyst
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight
              text-gray-900 dark:text-white md:text-5xl">
              E-Commerce Transaction
              <span className="text-blue-600"> Data Analysis.</span>
            </h1>

            <p className="max-w-2xl text-lg leading-8
              text-gray-600 dark:text-gray-400">
              Transforming raw transaction data into meaningful
              business insights through data cleaning, SQL queries,
              and exploratory data analysis.
            </p>
          </div>

          {/* Technology Badges */}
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

        {/* Project Preview */}
        <section className="overflow-hidden rounded-2xl border
          border-gray-200 bg-gray-50 dark:border-gray-800
          dark:bg-gray-900">

          <div className="flex items-center justify-between
            border-b border-gray-200 px-5 py-4
            dark:border-gray-800">
            <div className="flex items-center gap-2">
              <ChartNoAxesCombined
                size={18}
                className="text-blue-600"
              />
              <span className="text-sm font-semibold
                text-gray-700 dark:text-gray-200">
                Project Overview
              </span>
            </div>

            <span className="text-xs text-gray-400">
              ANALYTICS
            </span>
          </div>

          <div className="grid gap-6 p-6 md:grid-cols-3">

            <div className="rounded-xl bg-white p-5
              dark:bg-gray-800">
              <TrendingUp className="mb-4 text-blue-600" size={24} />
              <h3 className="font-semibold text-gray-900
                dark:text-white">
                Sales Trends
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Explore transaction patterns and changes in sales
                performance.
              </p>
            </div>

            <div className="rounded-xl bg-white p-5
              dark:bg-gray-800">
              <Users className="mb-4 text-blue-600" size={24} />
              <h3 className="font-semibold text-gray-900
                dark:text-white">
                Customer Behavior
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Examine purchasing activity and customer
                transaction patterns.
              </p>
            </div>

            <div className="rounded-xl bg-white p-5
              dark:bg-gray-800">
              <MapPin className="mb-4 text-blue-600" size={24} />
              <h3 className="font-semibold text-gray-900
                dark:text-white">
                Regional Insights
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Investigate geographic differences in transaction
                activity.
              </p>
            </div>

          </div>
        </section>

        {/* Project Details */}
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
                This project focused on analyzing e-commerce
                transaction data to uncover patterns in sales,
                customer purchasing behavior, and regional
                performance.
              </p>

              <p className="leading-8 text-gray-600
                dark:text-gray-400">
                Using Python, Pandas, and SQL, transaction
                records were processed, cleaned, and analyzed
                to extract useful information from raw data.
                The objective was to turn transactional records
                into insights that could help businesses better
                understand their performance.
              </p>
            </div>

            {/* Objectives */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900
                dark:text-white">
                Key Objectives
              </h2>

              <div className="space-y-3">
                {[
                  "Clean and prepare raw transaction datasets.",
                  "Identify sales trends and purchasing patterns.",
                  "Analyze customer behavior and transaction activity.",
                  "Explore regional sales performance.",
                  "Use SQL to retrieve and organize relevant data.",
                ].map((objective) => (
                  <div key={objective} className="flex gap-3">
                    <CheckCircle2
                      size={19}
                      className="mt-1 shrink-0 text-blue-600"
                    />
                    <p className="text-sm leading-7
                      text-gray-600 dark:text-gray-400">
                      {objective}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Methodology */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900
                dark:text-white">
                Analysis Workflow
              </h2>

              <div className="space-y-6">
                {analysisSteps.map((step) => {
                  const Icon = step.icon;

                  return (
                    <div key={step.number} className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0
                        items-center justify-center rounded-xl
                        bg-blue-50 dark:bg-blue-950">
                        <Icon className="text-blue-600" size={22} />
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

          </div>

          {/* Sidebar */}
          <aside className="space-y-6">

            <div className="rounded-2xl border border-gray-200
              p-5 dark:border-gray-800">
              <h3 className="mb-4 font-semibold text-gray-900
                dark:text-white">
                Project Information
              </h3>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-gray-400">Role</p>
                  <p className="mt-1 font-medium text-gray-800
                    dark:text-gray-200">
                    Python Data Analyst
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
                    Data Analytics
                  </p>
                </div>

                <div>
                  <p className="text-gray-400">Technologies</p>
                  <p className="mt-1 font-medium text-gray-800
                    dark:text-gray-200">
                    Python, Pandas, SQLite, SQL
                  </p>
                </div>
              </div>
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
              hover:gap-3 transition-all"
          >
            <ArrowLeft size={17} />
            Explore More Projects
          </NavLink>
        </section>

      </div>
    </main>
  );
}

export default DataAnalysis;
