import {
  FiGithub,
  FiLinkedin,
  FiAtSign,
  FiYoutube,
  FiMapPin,
  FiClock,
  FiZap,
} from "react-icons/fi";
import { FaPinterestP } from "react-icons/fa";

import imgPortfolio from "../assets/2-img.jpg";
import imgWeather from "../assets/9-img.avif";
import imgTasks from "../assets/4-img.avif";
import imgGrades from "../assets/5-img.avif";
import imgFigma from "../assets/6-img.avif";
import imgLocalBusiness from "../assets/8-img.avif";

export const PROFILE = {
  name: "Melva Suárez",
  brand: "Melvitap",
  brandSuffix: ".Dev",
  role: "Estudiante de Desarrollo de Software & Desarrolladora Frontend Creativa",
  school: "Escuela Politécnica Nacional",
  location: "Quito, Ecuador",
  timezone: "ECT — UTC-5",
  responseTime: "Dentro de 24 horas",
  cvUrl: "/cv-melva-suarez.pdf",
  github: "https://github.com/MelvaSuarez29",
  linkedin: "https://www.linkedin.com/in/melvasu%C3%A1rez/",
  threads: "https://www.threads.com/@melvitap_s",
  youtube: "https://www.youtube.com/@melvitap_s",
  pinterest: "https://pin.it/2dyFTs5us",
};

export const NAV_LINKS = [
  { id: "inicio", label: "Inicio", href: "#inicio" },
  { id: "sobre-mi", label: "Sobre mí", href: "#sobre-mi" },
  { id: "habilidades", label: "Habilidades", href: "#habilidades" },
  { id: "proyectos", label: "Proyectos", href: "#proyectos" },
  { id: "contacto", label: "Contacto", href: "#contacto" },
];

export const SOCIALS = [
  { label: "GitHub", handle: "@MelvaSuarez29", href: PROFILE.github, icon: FiGithub },
  { label: "LinkedIn", handle: "Melva Suárez", href: PROFILE.linkedin, icon: FiLinkedin },
  { label: "Threads", handle: "@melvitap_s", href: PROFILE.threads, icon: FiAtSign },
  { label: "YouTube", handle: "@melvitap_s", href: PROFILE.youtube, icon: FiYoutube },
  { label: "Pinterest", handle: "@melvasuarez", href: PROFILE.pinterest, icon: FaPinterestP },
];

export const HERO_METRICS = [
  { value: 5, suffix: "+", label: "Proyectos Clave", tone: "text-text-primary" },
  { value: 3, suffix: "+", label: "Lenguajes Core", tone: "text-cyan-neon" },
  { value: 100, suffix: "%", label: "Dedicación", tone: "text-purple-vibrant" },
];

export const ABOUT_METRICS = [
  { value: 1, suffix: "+", label: "Año de práctica técnica continua", tone: "text-text-primary" },
  { value: 5, suffix: "+", label: "Proyectos completados con éxito", tone: "text-cyan-neon" },
  { text: "EPN", label: "Rigor politécnico y analítico", tone: "text-purple-vibrant" },
  { value: 100, suffix: "%", label: "Compromiso en cada entrega", tone: "text-success-emerald" },
];

export const SKILLS = [
  { abbr: "Py", name: "Python", level: "Intermedio", color: "#38BDF8" },
  { abbr: "Jv", name: "Java", level: "Spring Boot", color: "#A855F7" },
  { abbr: "C++", name: "C++ / Qt", level: "Estructuras", color: "#b4c5ff" },
  { abbr: "Re", name: "React", level: "Hooks & SPAs", color: "#38BDF8" },
  { abbr: "JS", name: "JavaScript", level: "ES6+ Async", color: "#facc15" },
  { abbr: "H5", name: "HTML5 / CSS3", level: "Semántica", color: "#b4c5ff" },
  { abbr: "Git", name: "Git / GitHub", level: "Flujos CI/CD", color: "#f59e0b" },
  { abbr: "Fi", name: "Figma", level: "Prototipado", color: "#A855F7" },
];

export const SKILL_LEVELS = [
  { name: "Python", value: 78 },
  { name: "Java / Spring Boot", value: 66 },
  { name: "React / JavaScript", value: 74 },
  { name: "C++ / Qt", value: 62 },
];

export const SECONDARY_CHIPS = [
  "PostgreSQL",
  "Spring Boot",
  "Tailwind CSS",
  "Vite",
  "REST APIs",
  "Clean Architecture",
];

export const PROJECT_FILTERS = [
  { id: "todos", label: "Todos" },
  { id: "web", label: "Web" },
  { id: "desktop", label: "Desktop" },
  { id: "diseno", label: "Diseño" },
  { id: "backend", label: "Backend" },
];

export const PROJECTS = [
  {
    id: 1,
    title: "Portafolio Personal Interactivo",
    description:
      "Sitio web de portafolio personal de alta fidelidad, con micro-interacciones, diseño modular completamente responsivo y rendimiento óptimo en Lighthouse.",
    tags: [
      { label: "React", tone: "cyan" },
      { label: "CSS Modules", tone: "cyan" },
      { label: "Vite", tone: "cyan" },
    ],
    categories: ["web", "diseno"],
    image: imgPortfolio,
    width: 1584,
    height: 396,
    alt: "Captura del portafolio personal interactivo de Melva Suárez",
    demoLink: "#inicio",
    demoLabel: "Ver Demo en Vivo",
    codeLink: PROFILE.github,
    codeLabel: "Código",
  },
  {
    id: 2,
    title: "App del Clima en Tiempo Real",
    description:
      "Aplicación web meteorológica que consume endpoints REST de OpenWeatherMap. Búsqueda instantánea de ciudades globales con gráficos de variación térmica.",
    tags: [
      { label: "JavaScript", tone: "cyan" },
      { label: "REST APIs", tone: "cyan" },
      { label: "CSS3 Moderno", tone: "cyan" },
    ],
    categories: ["web"],
    image: imgWeather,
    width: 640,
    height: 360,
    alt: "Interfaz de la aplicación del clima en tiempo real",
    demoLink: null,
    demoLabel: "Ver Demo",
    codeLink: "https://github.com/MelvaSuarez29/clima-app",
    codeLabel: "Código",
  },
  {
    id: 3,
    title: "Sistema de Tareas Empresarial",
    description:
      "Arquitectura CRUD completa para la administración de flujos de trabajo. Autenticación con JWT, control de roles y persistencia optimizada en PostgreSQL.",
    tags: [
      { label: "Java", tone: "violet" },
      { label: "Spring Boot", tone: "violet" },
      { label: "PostgreSQL", tone: "violet" },
    ],
    categories: ["backend"],
    image: imgTasks,
    width: 640,
    height: 360,
    alt: "Panel del sistema de tareas empresarial",
    demoLink: null,
    demoLabel: "Ver Demo",
    codeLink: "https://github.com/MelvaSuarez29/tareas-api",
    codeLabel: "Código",
  },
  {
    id: 4,
    title: "Gestión de Notas Académicas",
    description:
      "Aplicación de escritorio construida en C++ con Qt Creator. Control de matrículas, cálculo automático ponderado de promedios y reportes analíticos para docentes.",
    tags: [
      { label: "C++", tone: "cyan" },
      { label: "Qt Creator", tone: "cyan" },
      { label: "Desktop App", tone: "cyan" },
    ],
    categories: ["desktop"],
    image: imgGrades,
    width: 640,
    height: 360,
    alt: "Aplicación de escritorio para gestión de notas académicas",
    demoLink: null,
    demoLabel: "Ver Ejecutable",
    codeLink: "https://github.com/MelvaSuarez29/Gestion-de-Notas",
    codeLabel: "Código",
  },
  {
    id: 5,
    title: "Diseño de Sistema UI/UX en Figma",
    description:
      "Colección completa de sistemas de diseño, wireframes y prototipos interactivos de alta fidelidad, diseñados con variables semánticas, Auto-layout y accesibilidad WCAG.",
    tags: [
      { label: "Figma", tone: "violet" },
      { label: "Design Systems", tone: "violet" },
      { label: "UI/UX", tone: "violet" },
    ],
    categories: ["diseno"],
    image: imgFigma,
    width: 640,
    height: 360,
    alt: "Prototipo de sistema de diseño UI/UX en Figma",
    demoLink: null,
    demoLabel: "Ver Prototipo",
    codeLink: "https://github.com/MelvaSuarez29/figma-disenos",
    codeLabel: "Librería",
  },
  {
    id: 6,
    title: "Plataforma Web para Negocio Local",
    description:
      "Sitio web estático para comercio local en Quito. Incluye catálogo interactivo, formulario de contacto, galería optimizada y mapa de ubicación embebido.",
    tags: [
      { label: "HTML5", tone: "cyan" },
      { label: "CSS3 Grid", tone: "cyan" },
      { label: "JavaScript", tone: "cyan" },
    ],
    categories: ["web"],
    image: imgLocalBusiness,
    width: 640,
    height: 360,
    alt: "Sitio web de un negocio local en Quito",
    demoLink: null,
    demoLabel: "Ver Demo",
    codeLink: "https://github.com/MelvaSuarez29/negocio-local",
    codeLabel: "Código",
  },
];

export const CONTACT_INFO = [
  { label: "Ubicación", value: PROFILE.location, icon: FiMapPin, tone: "text-cyan-neon" },
  { label: "Zona horaria", value: PROFILE.timezone, icon: FiClock, tone: "text-purple-vibrant" },
  {
    label: "Tiempo promedio de respuesta",
    value: PROFILE.responseTime,
    icon: FiZap,
    tone: "text-success-emerald",
  },
];


