import type { Locale } from "./types";

export interface Skill {
  name: string;
  context: string;
  evidence: string;
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
}

export const skillGroupsByLocale: Record<Locale, SkillGroup[]> = {
  es: [
    {
      category: "Frontend",
      skills: [
        { name: "React", context: "Cómodo", evidence: "Habit Tracker y otros proyectos personales, utilizando React para interfaces y componentes." },
        { name: "JavaScript", context: "Cómodo", evidence: "Experiencia profesional en una plataforma SaaS con JavaScript y AJAX, además de proyectos personales como ToDo-App." },
        { name: "TypeScript", context: "Cómodo", evidence: "Habit Tracker, utilizando TypeScript junto con React." },
        { name: "HTML5", context: "Cómodo", evidence: "Proyectos web y formación DAW." },
        { name: "CSS3", context: "Cómodo", evidence: "Portfolio, KakeboApp y diferentes proyectos web." },
      ],
    },
    {
      category: "Backend",
      skills: [
        { name: "Java", context: "Cómodo", evidence: "EmpleadosApp y BibliotecaApp, desarrollados con Java y conectados a bases de datos mediante JDBC." },
        { name: "Python", context: "Cómodo", evidence: "KakeboApp desarrollada con Flask y BiasApp para análisis macroeconómico." },
        { name: "PHP", context: "Experiencia práctica", evidence: "Experiencia profesional desarrollando funcionalidades para una plataforma SaaS/e-learning con WordPress, PHP, JavaScript, MySQL y AJAX." },
      ],
    },
    {
      category: "Bases de datos",
      skills: [
        { name: "SQL", context: "Cómodo", evidence: "Uso de SQL en proyectos Java y aplicaciones web con MySQL y PostgreSQL." },
        { name: "MySQL", context: "Cómodo", evidence: "EmpleadosApp, BibliotecaApp, KakeboApp y experiencia profesional en la plataforma SaaS." },
        { name: "PostgreSQL", context: "Cómodo", evidence: "Habit Tracker, utilizando PostgreSQL para la persistencia de datos." },
      ],
    },
    {
      category: "Herramientas y desarrollo",
      skills: [
        { name: "Git / GitHub", context: "Cómodo", evidence: "Utilizados para control de versiones y gestión de proyectos personales." },
        { name: "Docker", context: "Cómodo", evidence: "Utilizado en Habit Tracker junto con Docker Compose para configurar y ejecutar el entorno de desarrollo." },
        { name: "WordPress", context: "Experiencia práctica", evidence: "Experiencia profesional desarrollando funcionalidades para una plataforma SaaS/e-learning con WordPress." },
        { name: "Web Scraping", context: "Experiencia práctica", evidence: "Desarrollo durante las prácticas de un sistema de scraping automático para recopilar datos oficiales." },
        { name: "AJAX", context: "Experiencia práctica", evidence: "Implementación de funcionalidades dinámicas para el campus virtual durante las prácticas." },
      ],
    },
    {
      category: "IA / Desarrollo asistido por IA",
      skills: [
        { name: "IA aplicada al desarrollo", context: "Aprendiendo / exploración activa", evidence: "Formación en Claude Academy y Claude Code, explorando Skills, MCP servers, Hooks y subagents para mejorar flujos de desarrollo y productividad." },
      ],
    },
  ],
  en: [
    {
      category: "Frontend",
      skills: [
        { name: "React", context: "Comfortable", evidence: "Habit Tracker and other personal projects, using React for interfaces and components." },
        { name: "JavaScript", context: "Comfortable", evidence: "Professional experience on a SaaS platform with JavaScript and AJAX, plus personal projects such as ToDo-App." },
        { name: "TypeScript", context: "Comfortable", evidence: "Habit Tracker, using TypeScript together with React." },
        { name: "HTML5", context: "Comfortable", evidence: "Web projects and DAW training." },
        { name: "CSS3", context: "Comfortable", evidence: "Portfolio, KakeboApp and various web projects." },
      ],
    },
    {
      category: "Backend",
      skills: [
        { name: "Java", context: "Comfortable", evidence: "EmpleadosApp and BibliotecaApp, built with Java and connected to databases via JDBC." },
        { name: "Python", context: "Comfortable", evidence: "KakeboApp built with Flask, and BiasApp for macroeconomic analysis." },
        { name: "PHP", context: "Practical experience", evidence: "Professional experience building features for a SaaS/e-learning platform with WordPress, PHP, JavaScript, MySQL and AJAX." },
      ],
    },
    {
      category: "Databases",
      skills: [
        { name: "SQL", context: "Comfortable", evidence: "Used SQL in Java projects and web apps with MySQL and PostgreSQL." },
        { name: "MySQL", context: "Comfortable", evidence: "EmpleadosApp, BibliotecaApp, KakeboApp and professional experience on the SaaS platform." },
        { name: "PostgreSQL", context: "Comfortable", evidence: "Habit Tracker, using PostgreSQL for data persistence." },
      ],
    },
    {
      category: "Tooling & development",
      skills: [
        { name: "Git / GitHub", context: "Comfortable", evidence: "Used for version control and managing personal projects." },
        { name: "Docker", context: "Comfortable", evidence: "Used in Habit Tracker together with Docker Compose to set up and run the dev environment." },
        { name: "WordPress", context: "Practical experience", evidence: "Professional experience building features for a SaaS/e-learning platform with WordPress." },
        { name: "Web Scraping", context: "Practical experience", evidence: "Built an automatic scraping system during my internship to collect official data." },
        { name: "AJAX", context: "Practical experience", evidence: "Implemented dynamic features for the virtual campus during my internship." },
      ],
    },
    {
      category: "AI / AI-assisted development",
      skills: [
        { name: "AI applied to development", context: "Learning / active exploration", evidence: "Training in Claude Academy and Claude Code, exploring Skills, MCP servers, Hooks and subagents to improve development workflows and productivity." },
      ],
    },
  ],
};
