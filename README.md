# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.



## Requirements and Dependencies
- npm install
- npm install react-router-dom
- npm install tailwindcss @tailwindcss/vite
- npm install lucide-react

- Inside **index.css** remove any default Cascade Style Sheets content and replace it with the following:  
  - @import "tailwindcss";
  - Since we are setting up Tailwind CSS, we can remove the existing Vite starter styles from index.css.
  - Our current file contains default Vite styling, including dark mode, custom colors, centered layout, and heading styles. These can interfere with Tailwind utility classes.




What each section does in index.css
- @import "tailwindcss" – loads Tailwind CSS.
- @custom-variant dark – enables dark: classes based on the .dark class on your HTML element.
- @theme – registers your custom colors as Tailwind utility classes.