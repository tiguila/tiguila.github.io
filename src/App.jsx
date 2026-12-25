
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ThemeProvider } from "./context/ThemeContext";

import About from "./pages/About";
import Experience from "./pages/Experience";
import Home from "./pages/Home";
import Navbar from "./pages/Navbar";
import Projects from "./pages/Projects";
import DataAnalysis from "./pages/Projects/DataAnalysis";
import ReactFrontEnd from "./pages/Projects/ReactFrontEnd";
import SocialMedia from "./pages/Projects/SocialMedia";

import SpringBootBackend from "./pages/Projects/SpringBootBackend";
import UAVSimulation from "./pages/Projects/UAVSimulation";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-navy-950 dark:text-white transition-colors">

          <Navbar />

          <Routes>
            {/* Main Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />

            {/* Backend Projects */}
            <Route
              path="/projects/backend/spring-boot"
              element={<SpringBootBackend />}
            />


            <Route
              path="/projects/data-analysis"
              element={<DataAnalysis />}
            />
            <Route
              path="/projects/backend/social-blog"
              element={<SocialMedia/>}
            />
            <Route
              path="/projects/research/uav-simulation"
              element={<UAVSimulation />}
            />









            {/* Frontend Projects */}
            <Route
              path="/projects/frontend/react-banking-app"
              element={<ReactFrontEnd />}
            />

            {/* Unknown routes */}
            <Route path="*" element={<Home />} />

          </Routes>

        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
