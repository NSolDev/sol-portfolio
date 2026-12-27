import type { Locale } from "./types";

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  about: string[];
  location?: string;
  availability?: string;
  cvUrl: string | null;
  pronouns?: string;
}

const cvUrl = '/CV_Natasha_Solange_Marcos_Curbalan.pdf';

export const profiles: Record<Locale, Profile> = {
  es: {
    name: "Sol",
    role: "Desarrolladora Full Stack",
    tagline:
      "Desarrollo web con React, JavaScript y Java, con interés en IA aplicada al desarrollo.",
    about: [
      "Soy desarrolladora full stack, titulada en Desarrollo de Aplicaciones Web (DAW), con experiencia práctica en aplicaciones web, plataformas SaaS y proyectos propios.",
      "Trabajo con tecnologías frontend y backend, especialmente React, JavaScript, TypeScript y Java. Actualmente amplío mis conocimientos en desarrollo con IA.",
      "Me caracterizo por mi capacidad de análisis, investigación y resolución de problemas, además de una actitud de aprendizaje continuo. Utilizo la IA como herramienta de apoyo, sin sustituir el criterio técnico.",
    ],
    location: "Dos Hermanas, Sevilla, España",
    availability: "Disponible para trabajo remoto y oportunidades híbridas o presenciales en Sevilla.",
    cvUrl,
    pronouns: "Ella / She",
  },
  en: {
    name: "Sol",
    role: "Full Stack Developer",
    tagline:
      "Web development with React, JavaScript and Java, with an interest in AI applied to development.",
    about: [
      "I'm a full stack developer with a higher vocational degree in Web Application Development (DAW) and hands-on experience with web applications, SaaS platforms and personal projects.",
      "I work with frontend and backend technologies, especially React, JavaScript, TypeScript and Java. I'm currently expanding my knowledge of AI-assisted development.",
      "I bring strong analytical, research and problem-solving skills, along with a continuous-learning mindset. I use AI as a supporting tool without replacing technical judgment.",
    ],
    location: "Dos Hermanas, Seville, Spain",
    availability: "Available for remote work and hybrid or on-site opportunities in Seville.",
    cvUrl,
    pronouns: "She / Her",
  },
};
