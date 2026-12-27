import { skillGroupsByLocale } from '../content/skills';
import { projectsByLocale } from '../content/projects';
import type { Locale } from '../content/types';

export type BranchId = 'frontend' | 'backend' | 'data' | 'tools' | 'security' | 'ai' | 'transversal';
export type RelationKind = 'foundation' | 'specialization' | 'complement' | 'dependency' | 'cross';
export const branches: { id: BranchId; es: string; en: string }[] = [
  { id: 'frontend', es: 'Frontend', en: 'Frontend' },
  { id: 'backend', es: 'Backend', en: 'Backend' },
  { id: 'data', es: 'Bases de datos', en: 'Databases' },
  { id: 'tools', es: 'Herramientas', en: 'Tooling' },
  { id: 'security', es: 'Seguridad', en: 'Security' },
  { id: 'ai', es: 'IA aplicada', en: 'Applied AI' },
  { id: 'transversal', es: 'Competencias transversales', en: 'Transferable skills' },
];

type Spec = [name: string, branch: BranchId, icon: string, es: string, en: string];

const specs: Spec[] = [
  ['HTML5', 'frontend', 'html5/html5-original', 'Estructura del documento web.', 'Web document structure.'],
  ['CSS3', 'frontend', 'css3/css3-original', 'Presentación y diseño sobre HTML.', 'Presentation and layout for HTML.'],
  ['JavaScript', 'frontend', 'javascript/javascript-original', 'Lenguaje de ejecución del navegador y base de TypeScript.', 'Browser language and foundation for TypeScript.'],
  ['TypeScript', 'frontend', 'typescript/typescript-original', 'Tipado estático sobre JavaScript.', 'Static typing for JavaScript.'],
  ['React', 'frontend', 'react/react-original', 'Componentes con JavaScript o TypeScript.', 'Components with JavaScript or TypeScript.'],
  ['AJAX', 'frontend', '', 'Intercambio asíncrono de datos desde la interfaz.', 'Asynchronous data exchange from the interface.'],
  ['Next.js', 'frontend', 'nextjs/nextjs-original', 'Framework basado en React con capacidades de servidor.', 'React-based framework with server capabilities.'],
  ['Tailwind CSS', 'frontend', 'tailwindcss/tailwindcss-original', 'Clases de utilidad para estilos CSS.', 'Utility classes for CSS styling.'],
  ['shadcn/ui', 'frontend', '', 'Componentes para React que pueden adaptarse al proyecto.', 'Adaptable React components.'],
  ['Zustand', 'frontend', '', 'Gestión de estado en aplicaciones React.', 'State management for React applications.'],
  ['TanStack Query', 'frontend', '', 'Gestión de datos remotos y caché.', 'Remote data and cache management.'],
  ['Bootstrap 5', 'frontend', 'bootstrap/bootstrap-original', 'Componentes y estilos responsivos.', 'Responsive styles and components.'],
  ['Java', 'backend', 'java/java-original', 'Lenguaje utilizado con JDBC en aplicaciones de gestión.', 'Language used with JDBC in management applications.'],
  ['Python', 'backend', 'python/python-original', 'Lenguaje utilizado con Flask y en análisis.', 'Language used with Flask and for analysis.'],
  ['PHP', 'backend', 'php/php-original', 'Lenguaje de servidor utilizado con WordPress.', 'Server language used with WordPress.'],
  ['Node.js', 'backend', 'nodejs/nodejs-original', 'Entorno de ejecución de JavaScript en servidor.', 'JavaScript runtime for server applications.'],
  ['NestJS', 'backend', 'nestjs/nestjs-original', 'Framework de servidor sobre Node.js.', 'Server framework running on Node.js.'],
  ['Flask', 'backend', 'flask/flask-original', 'Framework web de Python.', 'Python web framework.'],
  ['WordPress', 'backend', 'wordpress/wordpress-plain', 'CMS extensible basado en PHP.', 'Extensible PHP-based CMS.'],
  ['Jinja2', 'backend', '', 'Plantillas utilizadas con Flask.', 'Templates used with Flask.'],
  ['WebSockets', 'backend', '', 'Comunicación bidireccional en tiempo real.', 'Bidirectional real-time communication.'],
  ['SQL', 'data', '', 'Lenguaje de consulta para bases relacionales.', 'Query language for relational databases.'],
  ['MySQL', 'data', 'mysql/mysql-original', 'Motor de base de datos relacional.', 'Relational database engine.'],
  ['PostgreSQL', 'data', 'postgresql/postgresql-original', 'Motor de base de datos relacional.', 'Relational database engine.'],
  ['Redis', 'data', 'redis/redis-original', 'Almacén en memoria utilizado en Habit Tracker.', 'In-memory store used in Habit Tracker.'],
  ['Prisma', 'data', 'prisma/prisma-original', 'ORM para acceso a datos desde aplicaciones JavaScript.', 'ORM for data access from JavaScript applications.'],
  ['JDBC', 'data', '', 'Interfaz de Java para conectarse a bases de datos.', 'Java interface for database connectivity.'],
  ['JSON', 'data', '', 'Formato de intercambio de datos.', 'Data interchange format.'],
  ['Git / GitHub', 'tools', 'git/git-original', 'Control de versiones y alojamiento de repositorios.', 'Version control and repository hosting.'],
  ['Docker', 'tools', 'docker/docker-original', 'Contenedores para entornos de desarrollo.', 'Containers for development environments.'],
  ['Docker Compose', 'tools', '', 'Coordinación de servicios en contenedores.', 'Multi-container service configuration.'],
  ['Vercel', 'tools', '', 'Plataforma citada junto a Docker en TCG Store.', 'Platform listed alongside Docker in TCG Store.'],
  ['Vite', 'tools', 'vitejs/vitejs-original', 'Herramienta de desarrollo y compilación.', 'Development and build tooling.'],
  ['Vitest', 'tools', 'vitest/vitest-original', 'Herramienta de pruebas para JavaScript y TypeScript.', 'Testing tool for JavaScript and TypeScript.'],
  ['React Testing Library', 'tools', '', 'Pruebas de interfaces React.', 'Testing React interfaces.'],
  ['Playwright', 'tools', 'playwright/playwright-original', 'Herramienta de automatización incluida en TCG Store.', 'Automation tool listed in TCG Store.'],
  ['Web Scraping', 'tools', '', 'Extracción automatizada de datos web.', 'Automated extraction of web data.'],
  ['Ciberseguridad', 'security', '', 'Seguridad de aplicaciones y protección de datos.', 'Application security and data protection.'],
  ['Auth.js', 'security', '', 'Autenticación en aplicaciones web.', 'Authentication in web applications.'],
  ['JWT', 'security', '', 'Formato de token utilizado en Habit Tracker.', 'Token format used in Habit Tracker.'],
  ['bcrypt', 'security', '', 'Función de hash de contraseñas usada en KakeboApp.', 'Password hashing function used in KakeboApp.'],
  ['Stripe', 'backend', '', 'Integración de pagos de prueba en TCG Store.', 'Test-mode payments in TCG Store.'],
  ['IA aplicada al desarrollo', 'ai', '', 'Uso de IA como apoyo al desarrollo.', 'AI as an aid to software development.'],
  ['Codex', 'ai', '', 'Herramienta de IA incluida en el aprendizaje.', 'AI tool included in current learning.'],
  ['Claude Code', 'ai', '', 'Herramienta de IA incluida en la formación.', 'AI tool included in training.'],
  ['Análisis e investigación', 'transversal', '', 'Análisis de información y metodología de investigación.', 'Information analysis and research methods.'],
  ['Pensamiento crítico', 'transversal', '', 'Evaluación de información y argumentos.', 'Evaluation of information and arguments.'],
  ['Resolución de problemas', 'transversal', '', 'Análisis y resolución de situaciones.', 'Analysis and resolution of problems.'],
  ['Comunicación', 'transversal', '', 'Comunicación en contextos profesionales.', 'Communication in professional contexts.'],
  ['Trabajo en equipo', 'transversal', '', 'Coordinación y colaboración profesional.', 'Professional coordination and collaboration.'],
];

export type SkillNode = {
  id: string; name: string; branch: BranchId; icon: string; context: string;
  evidence: string; projects: { id: string; title: string; href?: string; application: string }[];
  source: 'skill' | 'project' | 'learning' | 'career';
};
export const skillId = (name: string) => name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const aliases: Record<string, string[]> = {
  Docker: ['Docker/Vercel'], Vercel: ['Docker/Vercel'],
  'IA aplicada al desarrollo': ['AI applied to development'],
  Ciberseguridad: ['Cybersecurity'],
  'Análisis e investigación': ['Analysis & research'],
};
const careerEvidence: Record<string, Record<Locale, string>> = {
  'Análisis e investigación': { es: 'Grado y prácticas de investigación criminológica en la Universidad de Málaga y el Instituto Andaluz Interuniversitario de Criminología.', en: 'Criminology degree and research internship at the University of Málaga and the Andalusian Interuniversity Institute of Criminology.' },
  'Pensamiento crítico': { es: 'Documentado en la formación universitaria en Criminología.', en: 'Documented in the Criminology degree.' },
  'Resolución de problemas': { es: 'Documentada en el perfil y la formación en Criminología.', en: 'Documented in the profile and Criminology training.' },
  'Comunicación': { es: 'Documentada en mediación, hostelería y comercio.', en: 'Documented in mediation, hospitality and retail.' },
  'Trabajo en equipo': { es: 'Documentado en hostelería y comercio.', en: 'Documented in hospitality and retail.' },
};
export function getNodes(locale: Locale): SkillNode[] {
  const skills = skillGroupsByLocale[locale].flatMap(group => group.skills);
  const projects = projectsByLocale[locale];
  return specs.map(([name, branch, icon, es, en]) => {
    const names = [name, ...(aliases[name] ?? [])];
    const documented = skills.find(skill => names.includes(skill.name));
    const related = projects.filter(project => project.technologies.some(tech => names.includes(tech)));
    const display = locale === 'en' && name === 'Ciberseguridad' ? 'Cybersecurity'
      : locale === 'en' && name === 'IA aplicada al desarrollo' ? 'AI applied to development'
      : locale === 'en' ? ({ 'Análisis e investigación': 'Analysis & research', 'Pensamiento crítico': 'Critical thinking', 'Resolución de problemas': 'Problem-solving', 'Comunicación': 'Communication', 'Trabajo en equipo': 'Teamwork' } as Record<string, string>)[name] ?? name : name;
    const source = documented ? 'skill' : related.length ? 'project' : branch === 'transversal' ? 'career' : 'learning';
    const evidence = documented?.evidence ?? (related.length
      ? related.map(project => project.title).join(' · ')
      : careerEvidence[name] ? careerEvidence[name][locale]
      : name === 'Ciberseguridad' ? (locale === 'es' ? 'Curso Introducción a la Ciberseguridad de Cisco Networking Academy, 6 horas. Formación en curso de ampliación.' : 'Cisco Networking Academy Introduction to Cybersecurity, 6 hours. Further learning in progress.')
        : locale === 'es' ? 'Aprendizaje documentado en la sección de formación y certificaciones.' : 'Documented in learning and certifications.');
    return {
      id: skillId(name), name: display, branch, icon, context: locale === 'es' ? es : en, evidence, source,
      projects: related.map(project => ({ id: project.id, title: project.title, href: project.links?.[0]?.href, application: project.decisions ?? project.description })),
    };
  });
}

export const relations: { from: string; to: string; kind: RelationKind }[] = [
  { from: 'html5', to: 'css3', kind: 'complement' },
  { from: 'javascript', to: 'typescript', kind: 'foundation' },
  { from: 'javascript', to: 'react', kind: 'foundation' },
  { from: 'typescript', to: 'react', kind: 'complement' },
  { from: 'react', to: 'next-js', kind: 'dependency' },
  { from: 'react', to: 'zustand', kind: 'complement' },
  { from: 'react', to: 'tanstack-query', kind: 'complement' },
  { from: 'javascript', to: 'node-js', kind: 'cross' },
  { from: 'node-js', to: 'nestjs', kind: 'dependency' },
  { from: 'python', to: 'flask', kind: 'dependency' },
  { from: 'php', to: 'wordpress', kind: 'dependency' },
  { from: 'sql', to: 'mysql', kind: 'specialization' },
  { from: 'sql', to: 'postgresql', kind: 'specialization' },
  { from: 'java', to: 'jdbc', kind: 'complement' },
  { from: 'docker', to: 'docker-compose', kind: 'complement' },
  { from: 'react', to: 'react-testing-library', kind: 'dependency' },
  { from: 'ciberseguridad', to: 'bcrypt', kind: 'cross' },
  { from: 'ciberseguridad', to: 'auth-js', kind: 'cross' },
  { from: 'ciberseguridad', to: 'jwt', kind: 'cross' },
  { from: 'ia-aplicada-al-desarrollo', to: 'codex', kind: 'cross' },
  { from: 'ia-aplicada-al-desarrollo', to: 'claude-code', kind: 'cross' },
];
