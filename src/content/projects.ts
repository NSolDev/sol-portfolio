import type { Locale } from "./types";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  problem?: string;
  decisions?: string;
  links?: ProjectLink[];
  image?: string;
  screenshots?: { src: string; caption: Record<Locale, string> }[];
}

const REPO = (label: string, href: string): ProjectLink => ({ label, href });

const studyspaceScreenshots: NonNullable<Project['screenshots']> = [
  { src: '/images/projects/studyspace/resumen.png', caption: { es: 'Resumen y horario', en: 'Summary and schedule' } },
  { src: '/images/projects/studyspace/investigacion.png', caption: { es: 'Investigación', en: 'Research' } },
  { src: '/images/projects/studyspace/tareas.png', caption: { es: 'Tareas', en: 'Tasks' } },
  { src: '/images/projects/studyspace/pizarra.png', caption: { es: 'Pizarra', en: 'Board' } },
  { src: '/images/projects/studyspace/opciones.png', caption: { es: 'Opciones', en: 'Settings' } },
];
const charttingScreenshots: NonNullable<Project['screenshots']> = [
  { src: '/images/projects/chartting/rising-wedge.png', caption: { es: 'Análisis de cuña ascendente', en: 'Rising wedge analysis' } },
  { src: '/images/projects/chartting/double-top.png', caption: { es: 'Análisis de doble techo', en: 'Double top analysis' } },
  { src: '/images/projects/chartting/encyclopedia.png', caption: { es: 'Enciclopedia de patrones', en: 'Pattern encyclopedia' } },
  { src: '/images/projects/chartting/import.png', caption: { es: 'Importación de captura', en: 'Screenshot import' } },
];

const tcgScreenshots: NonNullable<Project['screenshots']> = [
  { src: '/images/projects/tcg-store/1.png', caption: { es: 'Inicio', en: 'Home' } },
  { src: '/images/projects/tcg-store/2.png', caption: { es: 'Cartas destacadas', en: 'Featured cards' } },
  { src: '/images/projects/tcg-store/3.png', caption: { es: 'Cajas destacadas', en: 'Featured boxes' } },
  { src: '/images/projects/tcg-store/4.png', caption: { es: 'Catálogo', en: 'Catalogue' } },
  { src: '/images/projects/tcg-store/5.png', caption: { es: 'Inicio de sesión', en: 'Sign in' } },
];

const kitsuneScreenshots: NonNullable<Project['screenshots']> = [
  { src: '/images/projects/kitsune-pet/habits.png', caption: { es: 'Gestión de hábitos', en: 'Habit management' } },
  { src: '/images/projects/kitsune-pet/settings.png', caption: { es: 'Opciones', en: 'Settings' } },
  { src: '/images/projects/kitsune-pet/companion.png', caption: { es: 'Mascota interactiva', en: 'Interactive pet' } },
  { src: '/images/projects/kitsune-pet/sleeping.png', caption: { es: 'Mascota descansando', en: 'Sleeping pet' } },
  { src: '/images/projects/kitsune-pet/name.png', caption: { es: 'Configuración inicial', en: 'Initial setup' } },
];

const habitTrackerScreenshots: NonNullable<Project['screenshots']> = [
  { src: '/images/projects/habit-tracker/panel.png', caption: { es: 'Panel de hábitos y perfil', en: 'Habits and profile dashboard' } },
  { src: '/images/projects/habit-tracker/extras.png', caption: { es: 'Herramientas y minijuegos', en: 'Tools and mini-games' } },
  { src: '/images/projects/habit-tracker/login.png', caption: { es: 'Inicio de sesión', en: 'Sign in' } },
];

const kakeboScreenshots: NonNullable<Project['screenshots']> = [
  { src: '/images/projects/kakebo-app/dashboard.png', caption: { es: 'Panel mensual', en: 'Monthly dashboard' } },
  { src: '/images/projects/kakebo-app/gastos.png', caption: { es: 'Gestión de gastos', en: 'Expense management' } },
  { src: '/images/projects/kakebo-app/ingresos.png', caption: { es: 'Gestión de ingresos', en: 'Income management' } },
  { src: '/images/projects/kakebo-app/perfil.png', caption: { es: 'Perfil de usuario', en: 'User profile' } },
  { src: '/images/projects/kakebo-app/login.png', caption: { es: 'Inicio de sesión', en: 'Sign in' } },
];

export const projectsByLocale: Record<Locale, Project[]> = {
  es: [
    {
      id: "studyspace",
      screenshots: studyspaceScreenshots,
      title: "StudySpace",
      description: "Aplicación de escritorio para organizar material de estudio, editar apuntes, crear guías visuales y planificar el estudio en un calendario semanal.",
      problem: "Reunir apuntes, recursos y planificación en un espacio de trabajo que funcione sin conexión.",
      decisions: "Los datos se guardan en SQLite mediante un backend en Rust. Tiptap permite editar los apuntes y React Flow conecta los temas en guías visuales. Las sugerencias de IA requieren confirmación antes de guardarse.",
      technologies: ["Tauri 2", "Rust", "React", "TypeScript", "Vite", "SQLite", "Tiptap", "React Flow"],
    },
    {
      id: "chartting",
      title: "Chartting",
      screenshots: charttingScreenshots,
      description: "Aplicación de escritorio que analiza capturas PNG de gráficos de velas y presenta posibles patrones chartistas junto con su evidencia y sus limitaciones.",
      problem: "Examinar la estructura de un gráfico a partir de una captura con un análisis reproducible que pueda concluir que la evidencia es insuficiente.",
      decisions: "Un motor local en Python y OpenCV extrae la geometría de las velas. La interfaz de Tauri presenta el gráfico, los resultados y el diagnóstico de extracción.",
      technologies: ["Tauri 2", "Rust", "React", "TypeScript", "Vite", "Python", "OpenCV", "NumPy"],
    },
    {
      id: "kitsune-pet",
      title: "KitsunePetApp",
      screenshots: kitsuneScreenshots,
      description: "Aplicación de escritorio para Windows que recuerda hábitos mediante una mascota kitsune de pixel art, con animaciones, mensajes y sonidos configurables.",
      problem: "Facilitar el seguimiento de rutinas con recordatorios visibles y personalizables en el escritorio.",
      decisions: "Se utilizó Tauri 2 con Rust y una interfaz React, TypeScript y Vite. La mascota ocupa una ventana transparente independiente y los hábitos y preferencias se guardan localmente.",
      technologies: ["Tauri 2", "Rust", "React", "TypeScript", "Vite"],
    },
    {
      id: "tcg-store",
      title: "TCG Store",
      screenshots: tcgScreenshots,
      description:
        "E-commerce de cartas coleccionables desarrollado como proyecto personal para profundizar en React, TypeScript y desarrollo full stack moderno. Incluye catálogo, búsqueda y filtros, carrito persistente, autenticación, gestión de pedidos y pagos en modo de prueba.",
      problem:
        "Crear una experiencia de compra completa para un catálogo de productos coleccionables, incluyendo funcionalidades habituales de un e-commerce real.",
      decisions:
        "Uso de Next.js con App Router para integrar frontend y backend en una misma aplicación. Zustand se utiliza para el estado global del carrito y Prisma como ORM para trabajar con PostgreSQL. Se priorizó una arquitectura moderna y escalable, aunque el proyecto continúa en desarrollo.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Zustand", "PostgreSQL", "Prisma", "Auth.js", "Stripe", "Vitest", "React Testing Library", "Playwright", "Docker/Vercel"],
      links: [REPO("Repositorio", "https://github.com/NSolDev/tcg-ecommerce")],
    },
    {
      id: "habit-tracker",
      title: "Habit Tracker",
      screenshots: habitTrackerScreenshots,
      description:
        "Aplicación full stack para seguimiento de hábitos, diseñada como proyecto educativo y personal. Permite registrar hábitos, progreso, objetivos y logros, incorporando funcionalidades en tiempo real y una interfaz personalizable.",
      problem:
        "Facilitar el seguimiento de hábitos y objetivos personales mediante métricas, rachas, gamificación y recordatorios.",
      decisions:
        "Separación entre frontend y backend para practicar una arquitectura full stack. React y Zustand gestionan la interfaz y el estado, mientras NestJS, PostgreSQL y Redis cubren la parte backend y persistencia. Se incorporaron WebSockets para funcionalidades en tiempo real y Docker para facilitar el entorno de desarrollo.",
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "TanStack Query", "NestJS", "Node.js", "PostgreSQL", "Redis", "Prisma", "JWT", "WebSockets", "Docker", "Docker Compose"],
      links: [REPO("Repositorio", "https://github.com/NSolDev/habit-tracker")],
    },
    {
      id: "kakebo-app",
      title: "KakeboApp",
      screenshots: kakeboScreenshots,
      description:
        "Aplicación web para la gestión de finanzas personales basada en el método japonés Kakebo. Permite registrar ingresos y gastos, organizar categorías, establecer objetivos de ahorro y consultar información mediante una interfaz interactiva.",
      problem:
        "Proporcionar una herramienta sencilla para organizar las finanzas personales y realizar un seguimiento de los hábitos financieros.",
      decisions:
        "Se desarrolló con Python y Flask, utilizando MySQL para la persistencia de datos. Se implementaron sesiones seguras, bcrypt y protección CSRF para mejorar la seguridad de la aplicación.",
      technologies: ["Python", "Flask", "MySQL", "HTML5", "CSS3", "Bootstrap 5", "JavaScript", "Jinja2", "bcrypt", "JSON"],
      links: [REPO("Repositorio", "https://github.com/NSolDev/KakeboApp")],
    },
  ],
  en: [
    {
      id: "studyspace",
      screenshots: studyspaceScreenshots,
      title: "StudySpace",
      description: "A desktop app for organizing study materials, editing notes, creating visual study guides and planning study sessions on a weekly calendar.",
      problem: "Bring notes, resources and planning together in a workspace that works offline.",
      decisions: "A Rust backend stores data in SQLite. Tiptap powers the note editor, and React Flow connects topics in visual guides. AI suggestions require confirmation before they are saved.",
      technologies: ["Tauri 2", "Rust", "React", "TypeScript", "Vite", "SQLite", "Tiptap", "React Flow"],
    },
    {
      id: "chartting",
      title: "Chartting",
      screenshots: charttingScreenshots,
      description: "A desktop app that analyzes PNG screenshots of candlestick charts and presents possible chart patterns alongside the evidence and limitations.",
      problem: "Examine chart structure from a screenshot through a reproducible analysis that can conclude that the evidence is insufficient.",
      decisions: "A local Python and OpenCV engine extracts candlestick geometry. The Tauri interface displays the chart, findings and extraction diagnostics.",
      technologies: ["Tauri 2", "Rust", "React", "TypeScript", "Vite", "Python", "OpenCV", "NumPy"],
    },
    {
      id: "kitsune-pet",
      title: "KitsunePetApp",
      screenshots: kitsuneScreenshots,
      description: "A Windows desktop app that reminds users of habits through a pixel-art kitsune companion, with animations, messages and configurable sounds.",
      problem: "Make routines easier to follow through visible, customizable desktop reminders.",
      decisions: "Built with Tauri 2 and Rust, with a React, TypeScript and Vite interface. The pet runs in a separate transparent window, and habits and preferences are stored locally.",
      technologies: ["Tauri 2", "Rust", "React", "TypeScript", "Vite"],
    },
    {
      id: "tcg-store",
      title: "TCG Store",
      screenshots: tcgScreenshots,
      description:
        "A collectible-card e-commerce built as a personal project to go deeper into React, TypeScript and modern full-stack development. It includes a catalogue, search and filters, a persistent cart, authentication, order management and test-mode payments.",
      problem:
        "Build a complete shopping experience for a collectible-product catalogue, including the features you'd expect from a real e-commerce site.",
      decisions:
        "Next.js with the App Router integrates frontend and backend in a single app. Zustand handles the global cart state and Prisma is the ORM for PostgreSQL. The focus was a modern, scalable architecture; the project is still in progress.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Zustand", "PostgreSQL", "Prisma", "Auth.js", "Stripe", "Vitest", "React Testing Library", "Playwright", "Docker/Vercel"],
      links: [REPO("Repository", "https://github.com/NSolDev/tcg-ecommerce")],
    },
    {
      id: "habit-tracker",
      title: "Habit Tracker",
      screenshots: habitTrackerScreenshots,
      description:
        "A full-stack habit-tracking app built as an educational and personal project. It lets you log habits, progress, goals and achievements, with real-time features and a customizable interface.",
      problem:
        "Make it easier to track personal habits and goals through metrics, streaks, gamification and reminders.",
      decisions:
        "Frontend and backend are separated to practise a full-stack architecture. React and Zustand handle the UI and state, while NestJS, PostgreSQL and Redis cover the backend and persistence. WebSockets were added for real-time features and Docker to simplify the dev environment.",
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "TanStack Query", "NestJS", "Node.js", "PostgreSQL", "Redis", "Prisma", "JWT", "WebSockets", "Docker", "Docker Compose"],
      links: [REPO("Repository", "https://github.com/NSolDev/habit-tracker")],
    },
    {
      id: "kakebo-app",
      title: "KakeboApp",
      screenshots: kakeboScreenshots,
      description:
        "A personal-finance web app based on the Japanese Kakebo method. It lets you record income and expenses, organize categories, set savings goals and review your data through an interactive interface.",
      problem:
        "Provide a simple tool to organize personal finances and keep track of financial habits.",
      decisions:
        "Built with Python and Flask, using MySQL for data persistence. Secure sessions, bcrypt and CSRF protection were implemented to improve the app's security.",
      technologies: ["Python", "Flask", "MySQL", "HTML5", "CSS3", "Bootstrap 5", "JavaScript", "Jinja2", "bcrypt", "JSON"],
      links: [REPO("Repository", "https://github.com/NSolDev/KakeboApp")],
    },
  ],
};

