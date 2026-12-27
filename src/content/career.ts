import type { Locale } from "./types";

export interface CareerItem {
  date: string;
  title: string;
  subtitle: string;
  description: string;
  badges?: string[];
}

export type CareerTabId = "general" | "programming" | "criminology" | "hospitality";

export interface CareerTab {
  id: CareerTabId;
  label: string;
  items: CareerItem[];
}

export const careerTabsByLocale: Record<Locale, CareerTab[]> = {
  es: [
    {
      id: "general",
      label: "General",
      items: [
        {
          date: "2014 - 2018",
          title: "Grado en Criminología",
          subtitle: "Universidad de Málaga",
          description:
            "Formación universitaria en criminología, investigación, análisis de información, victimología, delito y métodos de investigación.",
          badges: ["Análisis e investigación", "Pensamiento crítico", "Interpretación de información", "Redacción de informes", "Resolución de problemas"],
        },
        {
          date: "2018",
          title: "Prácticas",
          subtitle: "Instituto Andaluz Interuniversitario de Criminología, Málaga",
          description:
            "Participación en un proyecto de investigación sobre robos a pasajeros de cruceros, analizando información y patrones relacionados con este tipo de delito.",
          badges: ["Investigación criminológica", "Análisis de datos", "Detección de patrones", "Metodología de investigación", "Pensamiento analítico"],
        },
        {
          date: "2018",
          title: "Formación/Prácticas en Mediación",
          subtitle: "Mediación y resolución de conflictos",
          description: "Breve formación práctica relacionada con la mediación y la resolución de conflictos.",
          badges: ["Comunicación", "Escucha activa", "Negociación", "Resolución de conflictos", "Análisis de situaciones"],
        },
        {
          date: "2020 - 2021",
          title: "Hostelería",
          subtitle: "Park Hyatt y otros establecimientos",
          description: "Experiencia en hostelería, especialmente en atención al cliente y en entornos exigentes.",
          badges: ["Atención al cliente", "Comunicación", "Trabajo en equipo", "Organización", "Gestión del estrés", "Adaptabilidad"],
        },
        {
          date: "2022",
          title: "Alcampo — Limpieza",
          subtitle: "Supermercado",
          description: "Limpieza y mantenimiento de las instalaciones, organización de materiales y cumplimiento de procedimientos.",
          badges: ["Responsabilidad", "Autonomía", "Organización", "Constancia", "Cumplimiento de procedimientos"],
        },
        {
          date: "2023",
          title: "Mercadona — Cajera/Reponedora",
          subtitle: "Supermercado",
          description: "Atención al cliente, manejo de caja, reposición y organización de productos.",
          badges: ["Responsabilidad", "Precisión", "Atención al cliente", "Organización", "Gestión del tiempo", "Trabajo en equipo"],
        },
        {
          date: "2024 - 2026",
          title: "Grado Superior en Desarrollo de Aplicaciones Web (DAW)",
          subtitle: "Grupo Euroformac",
          description: "Formación especializada en desarrollo frontend y backend, bases de datos, programación y creación de aplicaciones web.",
          badges: ["Programación", "Java", "JavaScript", "Python", "PHP", "HTML", "CSS", "SQL", "Bases de datos", "Git", "Desarrollo web"],
        },
        {
          date: "Mar - Jun 2026",
          title: "Prácticas como desarrolladora",
          subtitle: "Plataforma de oposiciones (Auxilio Judicial)",
          description:
            "Participación en el desarrollo de una plataforma SaaS/e-learning para oposiciones, trabajando principalmente con WordPress, PHP, JavaScript, MySQL y AJAX.",
          badges: ["Desarrollo web", "Programación", "Resolución de problemas", "Desarrollo de funcionalidades", "Gestión de bases de datos", "Web scraping", "Integración de funcionalidades"],
        },
        {
          date: "2026 - Actualidad",
          title: "Especialización tecnológica",
          subtitle: "Desarrollo web · IA · Ciberseguridad",
          description:
            "Sigo ampliando conocimientos en desarrollo web, IA aplicada al desarrollo y, actualmente, también en ciberseguridad.",
          badges: ["Aprendizaje continuo", "Desarrollo con IA", "Herramientas de IA para programar", "Ciberseguridad", "Investigación técnica"],
        },
      ],
    },
    {
      id: "programming",
      label: "Programación",
      items: [
        {
          date: "2024 - 2026",
          title: "Grado Superior en Desarrollo de Aplicaciones Web (DAW)",
          subtitle: "Grupo Euroformac",
          description:
            "Formación profesional centrada en desarrollo web frontend y backend, programación, bases de datos y arquitectura cliente-servidor.",
          badges: ["Java", "JavaScript", "Python", "PHP", "HTML5", "CSS3", "SQL", "MySQL", "PostgreSQL", "Git/GitHub", "APIs", "Persistencia de datos", "Arquitectura cliente-servidor"],
        },
        {
          date: "2024 - 2026",
          title: "Proyectos académicos y personales",
          subtitle: "KakeboApp, EmployeesApp, LibraryApp, ToDo-App, Calendar, BiasApp, Portfolio",
          description: "Desarrollo de varias aplicaciones para aplicar los conocimientos adquiridos durante el ciclo de DAW.",
          badges: ["Programación orientada a objetos", "CRUD", "JDBC", "SQL", "Bases de datos", "Desarrollo web", "Interfaces de usuario", "Persistencia", "Resolución de problemas"],
        },
        {
          date: "Mar - Jun 2026",
          title: "Prácticas — Plataforma de oposiciones (Auxilio Judicial)",
          subtitle: "Plataforma SaaS/e-learning",
          description:
            "Experiencia profesional desarrollando funcionalidades para una plataforma SaaS/e-learning: campus virtual dinámico, scraping de datos oficiales, notificaciones y funcionalidades interactivas.",
          badges: ["Desarrollo profesional", "PHP", "JavaScript", "WordPress", "AJAX", "MySQL", "Web scraping", "Integración de funcionalidades", "Mantenimiento y evolución"],
        },
        // TODO(content): el texto original incluía una 4ª entrada de programación
        // truncada ("...ills · MCP · Hooks · subagents · workflow optimization"),
        // aparentemente sobre herramientas de IA/Claude. Confírmala y añádela.
      ],
    },
    {
      id: "criminology",
      label: "Criminología",
      items: [
        {
          date: "2014 - 2018",
          title: "Grado en Criminología",
          subtitle: "Universidad de Málaga",
          description:
            "Formación universitaria en criminología, investigación, análisis del delito, victimología y metodología de investigación.",
          badges: ["Investigación", "Pensamiento crítico", "Análisis de información", "Reconocimiento de patrones", "Resolución de problemas", "Redacción de informes"],
        },
        {
          date: "2018",
          title: "Prácticas",
          subtitle: "Instituto Andaluz Interuniversitario de Criminología, Málaga",
          description:
            "Participación en una investigación sobre robos a pasajeros de cruceros, trabajando con información relacionada con este tipo de delito.",
          badges: ["Investigación criminológica", "Análisis de información", "Identificación de patrones", "Metodología de investigación", "Interpretación de datos", "Pensamiento analítico"],
        },
        {
          date: "2018",
          title: "Formación/Prácticas en Mediación",
          subtitle: "Mediación y resolución de conflictos",
          description: "Breve formación relacionada con la mediación y la resolución de conflictos.",
          badges: ["Comunicación", "Escucha activa", "Negociación", "Resolución de conflictos", "Gestión de situaciones complejas"],
        },
      ],
    },
    {
      id: "hospitality",
      label: "Hostelería y comercio",
      items: [
        {
          date: "2020 - 2021",
          title: "Park Hyatt",
          subtitle: "Hostelería",
          description:
            "Experiencia en hostelería en un entorno profesional de alto nivel, centrada en el servicio y la experiencia del cliente. Responsabilidades: atención al cliente, servicio, preparación y organización del trabajo, coordinación del equipo y cumplimiento de los estándares de servicio.",
          badges: ["Atención al detalle", "Comunicación", "Trabajo en equipo", "Adaptabilidad", "Organización", "Trabajo bajo presión"],
        },
        {
          date: "2022",
          title: "Alcampo — Limpieza",
          subtitle: "Supermercado",
          description:
            "Responsabilidades relacionadas con la limpieza y el mantenimiento de las instalaciones: limpieza y mantenimiento de espacios, organización de materiales y cumplimiento de procedimientos y horarios.",
          badges: ["Responsabilidad", "Autonomía", "Organización", "Constancia", "Cumplimiento de procedimientos"],
        },
        {
          date: "2023",
          title: "Mercadona — Cajera/Reponedora",
          subtitle: "Supermercado",
          description:
            "Funciones combinadas de atención al cliente, manejo de caja y reposición. Responsabilidades: manejo y gestión de caja, atención al cliente, reposición, organización de productos y mantenimiento de la zona de trabajo.",
          badges: ["Responsabilidad", "Precisión", "Atención al cliente", "Organización", "Gestión del tiempo", "Trabajo en equipo"],
        },
      ],
    },
  ],
  en: [
    {
      id: "general",
      label: "General",
      items: [
        {
          date: "2014 - 2018",
          title: "Bachelor's Degree in Criminology",
          subtitle: "University of Málaga",
          description:
            "University training in criminology, research, information analysis, victimology, crime, and investigative methods.",
          badges: ["Analysis & research", "Critical thinking", "Information interpretation", "Report writing", "Problem-solving"],
        },
        {
          date: "2018",
          title: "Internship",
          subtitle: "Andalusian Interuniversity Institute of Criminology, Málaga",
          description:
            "Participation in a research project on thefts from cruise-ship passengers, analyzing information and patterns related to this type of crime.",
          badges: ["Criminological research", "Data/information analysis", "Pattern detection", "Research methodology", "Analytical thinking"],
        },
        {
          date: "2018",
          title: "Mediation Training / Internship",
          subtitle: "Mediation & conflict resolution",
          description: "Brief practical training related to mediation and conflict resolution.",
          badges: ["Communication", "Active listening", "Negotiation", "Conflict resolution", "Situation analysis"],
        },
        {
          date: "2020 - 2021",
          title: "Hospitality",
          subtitle: "Park Hyatt and other establishments",
          description: "Experience in hospitality, especially customer service and working in demanding environments.",
          badges: ["Customer service", "Communication", "Teamwork", "Organization", "Stress management", "Adaptability"],
        },
        {
          date: "2022",
          title: "Alcampo — Cleaner",
          subtitle: "Supermarket",
          description: "Cleaning and maintenance of facilities, organizing materials, and following procedures.",
          badges: ["Responsibility", "Autonomy", "Organization", "Perseverance", "Following procedures"],
        },
        {
          date: "2023",
          title: "Mercadona — Cashier/Stock Clerk",
          subtitle: "Supermarket",
          description: "Customer service, cash handling, restocking, and product organization.",
          badges: ["Responsibility", "Accuracy", "Customer service", "Organization", "Time management", "Teamwork"],
        },
        {
          date: "2024 - 2026",
          title: "Advanced Vocational Training in Web App Development (DAW)",
          subtitle: "Euroformac Group",
          description: "Specialized training in frontend and backend development, databases, programming, and web application creation.",
          badges: ["Programming", "Java", "JavaScript", "Python", "PHP", "HTML", "CSS", "SQL", "Databases", "Git", "Web development"],
        },
        {
          date: "Mar - Jun 2026",
          title: "Developer Internship",
          subtitle: "Court usher exam-prep platform",
          description:
            "Helped develop a SaaS/e-learning platform for civil-service exams, working mainly with WordPress, PHP, JavaScript, MySQL, and AJAX.",
          badges: ["Web development", "Programming", "Problem-solving", "Feature development", "Database management", "Web scraping", "Feature integration"],
        },
        {
          date: "2026 - Present",
          title: "Technological Specialization",
          subtitle: "Web dev · AI · Cybersecurity",
          description:
            "Continuing to expand my knowledge in web development, AI applied to development, and currently also cybersecurity.",
          badges: ["Continuous learning", "AI development", "AI tools for programming", "Cybersecurity", "Technical research"],
        },
      ],
    },
    {
      id: "programming",
      label: "Programming",
      items: [
        {
          date: "2024 - 2026",
          title: "Advanced Vocational Training in Web App Development (DAW)",
          subtitle: "Euroformac Group",
          description:
            "Vocational training focused on frontend and backend web application development, programming, databases, and client-server architecture.",
          badges: ["Java", "JavaScript", "Python", "PHP", "HTML5", "CSS3", "SQL", "MySQL", "PostgreSQL", "Git/GitHub", "APIs", "Data persistence", "Client-server architecture"],
        },
        {
          date: "2024 - 2026",
          title: "Academic & Personal Projects",
          subtitle: "KakeboApp, EmployeesApp, LibraryApp, ToDo-App, Calendar, BiasApp, Portfolio",
          description: "Built several applications to apply the knowledge gained during the DAW program.",
          badges: ["OOP", "CRUD", "JDBC", "SQL", "Databases", "Web development", "User interfaces", "Persistence", "Problem-solving"],
        },
        {
          date: "Mar - Jun 2026",
          title: "Internship — Usher Exam Preparation",
          subtitle: "SaaS/e-learning platform",
          description:
            "Professional experience developing features for a SaaS/e-learning platform: a dynamic virtual campus, scraping of official data, notifications, and interactive features.",
          badges: ["Professional development", "PHP", "JavaScript", "WordPress", "AJAX", "MySQL", "Web scraping", "Feature integration", "Maintenance & evolution"],
        },
        // TODO(content): the source had a truncated 4th programming entry
        // ("...ills · MCP · Hooks · subagents · workflow optimization"), seemingly
        // about AI/Claude tooling. Confirm and add it.
      ],
    },
    {
      id: "criminology",
      label: "Criminology",
      items: [
        {
          date: "2014 - 2018",
          title: "Bachelor's Degree in Criminology",
          subtitle: "University of Málaga",
          description:
            "University training in criminology, research, crime analysis, victimology, and research methodology.",
          badges: ["Research", "Critical thinking", "Information analysis", "Pattern recognition", "Problem-solving", "Report writing"],
        },
        {
          date: "2018",
          title: "Internship",
          subtitle: "Andalusian Interuniversity Institute of Criminology, Málaga",
          description:
            "Participation in an investigation into thefts from cruise-ship passengers, working with information related to this type of crime.",
          badges: ["Criminological research", "Information analysis", "Pattern identification", "Research methodology", "Data interpretation", "Analytical thinking"],
        },
        {
          date: "2018",
          title: "Mediation Training / Internship",
          subtitle: "Mediation & conflict resolution",
          description: "Brief training related to mediation and conflict resolution.",
          badges: ["Communication", "Active listening", "Negotiation", "Conflict resolution", "Complex situation management"],
        },
      ],
    },
    {
      id: "hospitality",
      label: "Hospitality & Retail",
      items: [
        {
          date: "2020 - 2021",
          title: "Park Hyatt",
          subtitle: "Hospitality",
          description:
            "Hospitality experience in a high-level professional environment, focused on service and the customer experience. Responsibilities: customer service, service delivery, job preparation and organization, team coordination, and compliance with service standards.",
          badges: ["Attention to detail", "Communication", "Teamwork", "Adaptability", "Organization", "Working under pressure"],
        },
        {
          date: "2022",
          title: "Alcampo — Cleaner",
          subtitle: "Supermarket",
          description:
            "Responsibilities related to cleaning and maintaining the facilities: cleaning and upkeep of spaces, organizing materials, and following procedures and schedules.",
          badges: ["Responsibility", "Autonomy", "Organization", "Perseverance", "Following procedures"],
        },
        {
          date: "2023",
          title: "Mercadona — Cashier/Stock Clerk",
          subtitle: "Supermarket",
          description:
            "Combined duties including customer service, cash handling, and restocking. Responsibilities: cash handling and management, customer service, stocking, product organization, and keeping the work area tidy.",
          badges: ["Responsibility", "Accuracy", "Customer service", "Organization", "Time management", "Teamwork"],
        },
      ],
    },
  ],
};
