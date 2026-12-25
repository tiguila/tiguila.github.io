
# React Portfolio

A personal portfolio website built with **React, TypeScript, Vite, and Tailwind CSS**. The application showcases projects, professional experience, and personal information through a responsive interface with light and dark themes.

## Tech Stack

- **React** – Component-based user interface.
- **TypeScript** – Static typing for maintainable and reliable code.
- **Vite** – Fast development server and production build tool.
- **Tailwind CSS** – Utility-first CSS framework for styling and responsive layouts.
- **React Router DOM** – Client-side navigation and routing.
- **Lucide React** – Lightweight and customizable icons.

## Requirements

Before getting started, make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git (optional, for version control)

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/react-portfolio.git
cd react-portfolio
```

### 2. Install Dependencies

Install the project dependencies:

```bash
npm install
```

The main dependencies used in this project include:

```bash
npm install react-router-dom
npm install tailwindcss @tailwindcss/vite
npm install lucide-react
```

### 3. Configure Tailwind CSS

This project uses **Tailwind CSS v4** with the official Vite plugin.

In `vite.config.ts`, configure the Tailwind plugin:

```typescript
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/react-portfolio/",
  plugins: [
    react(),
    tailwindcss(),
  ],
});
```

In your `src/index.css`, remove the default Vite starter styles and add:

```css
@import "tailwindcss";
```

This loads Tailwind CSS and makes its utility classes available throughout the application.

### 4. Customize Tailwind CSS

Tailwind CSS v4 supports CSS-first configuration, allowing custom themes and variants to be defined directly in your CSS file.

**Dark Mode Variant**

```css
@custom-variant dark (&:where(.dark, .dark *));
```

This enables dark mode utilities such as:

```tsx
<div className="bg-white dark:bg-slate-900">
  Content
</div>
```

The dark mode styles are activated when the `.dark` class is applied to the HTML element.

**Custom Theme Colors**

Use the `@theme` directive to register custom colors:

```css
@theme {
  --color-navy-950: #020617;
}
```

This makes the following utility available:

```tsx
<div className="bg-navy-950">
  Content
</div>
```

### 5. Start the Development Server

Run:

```bash
npm run dev
```

Vite will start the local development server. Open the URL displayed in your terminal to view the application.

### 6. Build for Production

To generate an optimized production build:

```bash
npm run build
```

The production-ready files will be generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Routing

The application uses React Router DOM with `BrowserRouter` to support clean URLs.

Example routes:

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/experience` | Experience |
| `/projects` | Projects |
| `/projects/backend/spring-boot` | Spring Boot Project |
| `/projects/frontend/react-banking-app` | React Banking Project |

The application is configured with:

```tsx
<BrowserRouter basename={import.meta.env.BASE_URL}>
```

The Vite `base` configuration ensures that the application works correctly when hosted under the GitHub repository subdirectory.

## Deployment

This portfolio is deployed using **GitHub Pages** and GitHub Actions.

The deployment workflow is located at:

```text
.github/workflows/deploy.yml
```

Every push to the `main` branch automatically triggers the deployment workflow.

The workflow:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs project dependencies.
4. Builds the React application.
5. Uploads the production build.
6. Deploys the application to GitHub Pages.

### GitHub Pages Configuration

In `vite.config.ts`, configure the repository base path:

```typescript
base: "/react-portfolio/",
```

The project also uses a `404.html` fallback to support React Router's client-side routing when users directly access or refresh nested routes.

**Live Portfolio:** [Visit My Portfolio](https://tiguila.github.io/react-portfolio/)

## License

This project is intended to showcase my personal portfolio and development work.
