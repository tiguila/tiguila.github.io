import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { setPageTitle } from "../utils/setPageTitle";


function Home() {
  useEffect(() => {
    setPageTitle("Home");
  }, []);

 return (
  <section className="px-4 py-3">
    <div className="mx-auto max-w-6xl min-h-[calc(100vh-100px)] flex items-center justify-center">
      <div className="max-w-3xl text-left">

        <p className="mb-5 text-sm md:text-base font-semibold tracking-wide text-blue-600 dark:text-blue-400">
          Hi, my name is
        </p>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {/* Juan  */}
          <span className="text-blue-600 dark:text-blue-400">Tiguila</span>
        </h1>

        <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-bold leading-snug text-slate-700 dark:text-slate-200">
          I build things that{" "}
          <span className="text-blue-600 dark:text-blue-400">
            evolve the world.
          </span>
        </h2>

        <p className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          I'm a software engineer based in Los Angeles, CA,
          specialized in backend systems including RESTful APIs
          and frontend solutions.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          
          <NavLink to="/projects"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all duration-200">
          Explore my work
          <ArrowRight size={18} />
        </NavLink>
        </div>

      </div>
    </div>
  </section>
);


  
}

export default Home;
