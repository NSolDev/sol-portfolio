import type { Locale } from "./types";

export interface LearningItem {
  name: string;
  reason: string;
  currentLevel: string;
  goal: string;
  technologies: string[];
}

export const learningByLocale: Record<Locale, LearningItem[]> = {
  es: [
    {
      name: "React + TypeScript",
      technologies: ["React", "TypeScript"],
      reason: "Para profundizar en desarrollo frontend moderno y mejorar mi capacidad para crear interfaces mantenibles y escalables.",
      currentLevel: "Cómodo · En desarrollo continuo",
      goal: "Desarrollar aplicaciones frontend profesionales con React y TypeScript, incluyendo gestión de estado, consumo de APIs, testing y buenas prácticas.",
    },
    {
      name: "Ciberseguridad",
      technologies: ["Ciberseguridad"],
      reason: "Para reforzar mis conocimientos de seguridad y aplicarlos al desarrollo de aplicaciones web.",
      currentLevel: "Aprendiendo",
      goal: "Profundizar en seguridad web, protección de datos y prevención de vulnerabilidades.",
    },
    {
      name: "IA / Desarrollo con IA",
      technologies: ["Codex", "Claude Code"],
      reason: "Para aprender a utilizar la IA de forma estratégica dentro del desarrollo de software y comprender los nuevos flujos de trabajo basados en agentes.",
      currentLevel: "Aprendiendo · Exploración activa",
      goal: "Profundizar en desarrollo con IA, agentes y herramientas como Claude Code, aprendiendo a integrar la IA en procesos de desarrollo de forma eficiente y responsable.",
    },
  ],
  en: [
    {
      name: "React + TypeScript",
      technologies: ["React", "TypeScript"],
      reason: "To go deeper into modern frontend development and improve my ability to build maintainable, scalable interfaces.",
      currentLevel: "Comfortable · Ongoing",
      goal: "Build professional frontend apps with React and TypeScript, including state management, API consumption, testing and best practices.",
    },
    {
      name: "Cybersecurity",
      technologies: ["Cybersecurity"],
      reason: "To strengthen my security knowledge and apply it to web application development.",
      currentLevel: "Learning",
      goal: "Explore web security, data protection and vulnerability prevention in greater depth.",
    },
    {
      name: "AI / AI development",
      technologies: ["Codex", "Claude Code"],
      reason: "To learn how to use AI strategically within software development and understand the new agent-based workflows.",
      currentLevel: "Learning · Active exploration",
      goal: "Go deeper into AI development, agents and tools like Claude Code, learning to integrate AI into development efficiently and responsibly.",
    },
  ],
};
