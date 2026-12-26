
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  
  /**
   * Change the value of the variable "base" according to your repository name.
   * 
   * e.g., The repository name for this project is called "_githubusername__.github.io" thus thus...
   * base: "/"
   * 
   * 
   * e.g., your repository is named pokemon-project.
   * base: "/pokemon-project"
   * 
   */
  base: "/",

  devtools: {
    apply: "serve",
  },

  plugins: [
    react(),
    tailwindcss(),
  ],
});
