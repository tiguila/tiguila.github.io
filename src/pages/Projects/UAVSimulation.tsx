
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  BrainCircuit,
  Code2,
  Cpu,
  Layers3,
  Navigation,
  Plane,
  Route,
  Target
} from "lucide-react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { setPageTitle } from "../../utils/setPageTitle";


const technologies = [
  "MATLAB",
  "Simulink",
  "Blender",
  "A* Pathfinding",
];

const simulationFeatures = [
  {
    title: "3D Environment Modeling",
    description:
      "Created three-dimensional environments to represent terrain and navigation spaces for UAV simulation.",
    icon: Box,
  },
  {
    title: "Pathfinding & Navigation",
    description:
      "Implemented A* search to calculate navigation paths through a simulated environment.",
    icon: Route,
  },
  {
    title: "Autonomous Navigation",
    description:
      "Explored algorithm-driven navigation through modeled environments and simulated scenarios.",
    icon: Navigation,
  },
];

const developmentSteps = [
  {
    number: "01",
    title: "Environment Modeling",
    description:
      "Designed and modeled a three-dimensional environment using Blender to represent the simulation space.",
    icon: Box,
  },
  {
    number: "02",
    title: "Pathfinding Implementation",
    description:
      "Applied the A* search algorithm to determine navigation paths between designated locations.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Simulation Development",
    description:
      "Used MATLAB and Simulink to develop and support the UAV navigation simulation.",
    icon: Cpu,
  },
  {
    number: "04",
    title: "Testing & Evaluation",
    description:
      "Evaluated navigation behavior and pathfinding results within the simulated environment.",
    icon: Target,
  },
];

function UAVSimulation() {
  useEffect(() => {
    setPageTitle("3D UAV Simulation");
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
              RESEARCH & DEVELOPMENT
            </span>

            <span className="text-sm text-gray-500">
              CSULA · Research
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight
              text-gray-900 dark:text-white md:text-5xl">
              3D UAV
              <span className="text-blue-600"> Simulation.</span>
            </h1>

            <p className="max-w-2xl text-lg leading-8
              text-gray-600 dark:text-gray-400">
              Developing three-dimensional UAV navigation
              simulations using A* pathfinding, MATLAB,
              Simulink, and Blender.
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

        {/* Simulation Preview */}
        <section className="overflow-hidden rounded-2xl border
          border-gray-200 bg-gray-50 dark:border-gray-800
          dark:bg-gray-900">

          <div className="flex items-center justify-between
            border-b border-gray-200 px-5 py-4
            dark:border-gray-800">

            <div className="flex items-center gap-2">
              <Plane size={18} className="text-blue-600" />
              <span className="text-sm font-semibold
                text-gray-700 dark:text-gray-200">
                Simulation Overview
              </span>
            </div>

            <span className="text-xs text-gray-400">
              3D NAVIGATION
            </span>
          </div>

          {/* Visual Simulation Representation */}
          <div className="relative flex min-h-[260px] items-center
            justify-center overflow-hidden bg-slate-950 p-8">

            {/* Grid Background */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(#64748b 1px, transparent 1px), linear-gradient(90deg, #64748b 1px, transparent 1px)",
                backgroundSize: "35px 35px",
                transform: "perspective(400px) rotateX(55deg) scale(1.5)",
                transformOrigin: "center bottom",
              }}
            />

            <div className="relative z-10 flex flex-col items-center
              gap-5 text-center">

              <div className="flex h-20 w-20 items-center
                justify-center rounded-2xl border
                border-blue-400/30 bg-blue-500/10">
                <Plane size={42} className="text-blue-400" />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-white">
                  UAV Navigation System
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  3D Environment · A* Pathfinding
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <span className="rounded-full border
                  border-blue-400/30 bg-blue-500/10
                  px-3 py-1 text-xs text-blue-300">
                  Path Planning
                </span>

                <span className="rounded-full border
                  border-emerald-400/30 bg-emerald-500/10
                  px-3 py-1 text-xs text-emerald-300">
                  3D Modeling
                </span>
              </div>

            </div>
          </div>
        </section>

        {/* Main Content + Sidebar */}
        <section className="grid gap-10 md:grid-cols-[1fr_280px]">

          <div className="space-y-10">

            {/* Project Overview */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900
                dark:text-white">
                Project Overview
              </h2>

              <p className="leading-8 text-gray-600
                dark:text-gray-400">
                This research project focused on developing
                three-dimensional navigation and pathfinding
                simulations for unmanned aerial vehicles (UAVs).
                The objective was to explore how autonomous
                navigation algorithms can determine paths
                through simulated environments.
              </p>

              <p className="leading-8 text-gray-600
                dark:text-gray-400">
                Using A* pathfinding, the simulation explored
                algorithmic approaches to route planning.
                MATLAB and Simulink supported the simulation
                development, while Blender was used for
                three-dimensional environment modeling.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-gray-900
                dark:text-white">
                Core Components
              </h2>

              <div className="grid gap-4">
                {simulationFeatures.map((feature) => {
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

            {/* A* Algorithm */}
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-gray-900
                dark:text-white">
                A* Pathfinding Algorithm
              </h2>

              <p className="text-sm leading-7 text-gray-600
                dark:text-gray-400">
                A* is a graph search algorithm commonly used
                for pathfinding. It evaluates possible routes
                using the cost of reaching a node and a
                heuristic estimate of the remaining distance.
              </p>

              <div className="rounded-2xl border border-gray-200
                bg-gray-50 p-6 dark:border-gray-800
                dark:bg-gray-900">

                <p className="mb-4 text-xs font-semibold
                  uppercase tracking-widest text-gray-400">
                  A* Evaluation Function
                </p>

                <div className="flex items-center justify-center
                  gap-3 py-4">
                  <span className="text-3xl font-bold
                    text-blue-600">
                    f(n)
                  </span>

                  <span className="text-2xl text-gray-400">=</span>

                  <span className="text-2xl font-semibold
                    text-gray-900 dark:text-white">
                    g(n)
                  </span>

                  <span className="text-2xl text-gray-400">+</span>

                  <span className="text-2xl font-semibold
                    text-emerald-600">
                    h(n)
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-white p-4
                    dark:bg-gray-800">
                    <p className="font-semibold text-blue-600">
                      g(n)
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Cost from the starting node to the
                      current node.
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-4
                    dark:bg-gray-800">
                    <p className="font-semibold text-emerald-600">
                      h(n)
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Estimated cost from the current node
                      to the destination.
                    </p>
                  </div>
                </div>
              </div>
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
                  "A* Search Algorithm",
                  "Heuristic Search",
                  "Pathfinding",
                  "3D Modeling",
                  "Autonomous Navigation",
                  "Simulation",
                  "Graph Traversal",
                  "Algorithm Design",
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
                    Research Developer
                  </p>
                </div>

                <div>
                  <p className="text-gray-400">Organization</p>
                  <p className="mt-1 font-medium text-gray-800
                    dark:text-gray-200">
                    CSULA Research
                  </p>
                </div>

                <div>
                  <p className="text-gray-400">Category</p>
                  <p className="mt-1 font-medium text-gray-800
                    dark:text-gray-200">
                    Research & Development
                  </p>
                </div>

                <div>
                  <p className="text-gray-400">Technologies</p>
                  <p className="mt-1 font-medium text-gray-800
                    dark:text-gray-200">
                    MATLAB, Simulink, Blender
                  </p>
                </div>

              </div>
            </div>

            {/* Technical Focus */}
            <div className="rounded-2xl border border-gray-200
              p-5 dark:border-gray-800">

              <div className="mb-3 flex items-center gap-2">
                <Layers3 size={18} className="text-blue-600" />
                <h3 className="font-semibold text-gray-900
                  dark:text-white">
                  Technical Focus
                </h3>
              </div>

              <p className="text-sm leading-6 text-gray-500">
                Algorithm design, 3D simulation, autonomous
                navigation, and computational pathfinding.
              </p>
            </div>

            {/* Source Code */}
            <div className="rounded-2xl border border-gray-200
              p-5 dark:border-gray-800">

              <div className="mb-3 flex items-center gap-2">
                <Code2 size={18} className="text-blue-600" />
                <h3 className="font-semibold text-gray-900
                  dark:text-white">
                  Project Resources
                </h3>
              </div>

              <p className="mb-4 text-sm leading-6 text-gray-500">
                Explore the project implementation and
                supporting research materials.
              </p>

              <a
                href="https://github.com/tiguila/UAVPathPlanning"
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

export default UAVSimulation;
