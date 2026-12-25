import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { setPageTitle } from "../utils/setPageTitle";

// Project Pages
function Projects() {
  useEffect(() => {
    setPageTitle("Projects");
  }, []);

  return (
    <section className="px-4 py-3">
      <div className="mx-auto max-w-6xl">
        <NavLink to="/projects/backend/spring-boot"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all duration-200">
          View Spring Boot Project
          <ArrowRight size={18} />
        </NavLink>


        <NavLink
          to="/projects/frontend/react-banking-app"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all duration-200"
        >
          React Banking App
          <ArrowRight size={18} />
        </NavLink>


      </div>
    </section>
  );
}

export default Projects;