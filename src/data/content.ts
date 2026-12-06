import type { IconName } from '../components/Icon.astro';

/* ───────────────────────── Competencias (Sobre mí) ───────────────────────── */
export const competencies: { title: string; text: string }[] = [
  { title: 'Desarrollo web y móvil', text: 'Aplicaciones con React, Node.js/Express, Python/Flask y Flutter.' },
  { title: 'Ingeniería de software', text: 'Requerimientos, casos de uso, UML y trazabilidad; calidad con ISO/IEC 25010 e IEEE 830.' },
  { title: 'Bases de datos', text: 'Modelado relacional, API REST con consultas JOIN, MySQL y SQLite.' },
  { title: 'Arquitectura en la nube', text: 'Despliegue, hosting y servicios en la nube como ThingSpeak.' },
  { title: 'Inteligencia de negocios', text: 'Tableros en Power BI con DAX; tablas dinámicas y macros en Excel.' },
  { title: 'Minería de datos', text: 'Análisis de datos y modelos de regresión lineal.' },
  { title: 'Redes e IoT', text: 'Diseño de redes con VLANs y DHCP; sistemas IoT con ESP32 (Cisco Networking Academy).' },
];

/* ───────────────────────────────── Servicios ─────────────────────────────── */
export const services: { title: string; summary: string; deliverables: string[]; icon: IconName }[] = [
  {
    title: 'Páginas web',
    summary:
      'Sitios corporativos, landing pages y portafolios rápidos, adaptables a cualquier pantalla, accesibles y preparados para buscadores.',
    deliverables: ['Diseño responsive', 'Accesibilidad WCAG 2.1 AA', 'SEO técnico básico', 'Publicación con dominio propio'],
    icon: 'web',
  },
  {
    title: 'Software a la medida',
    summary:
      'Aplicaciones que automatizan procesos de tu negocio, como inventarios, reservas o paneles de gestión. Especificadas, probadas y documentadas.',
    deliverables: ['Requisitos según IEEE 830', 'Arquitectura y prototipo', 'Pruebas y manual de uso', 'Entrega del código fuente'],
    icon: 'code',
  },
  {
    title: 'Bases de datos',
    summary:
      'Diseño y optimización de bases de datos relacionales para que tu información sea consistente, segura y fácil de consultar.',
    deliverables: ['Modelo entidad-relación', 'Normalización', 'Consultas e índices', 'Respaldos y migración'],
    icon: 'database',
  },
  {
    title: 'Arquitectura en la nube',
    summary:
      'Despliegue de sitios y aplicaciones en la nube con costos controlados, HTTPS, dominio propio y publicación automatizada.',
    deliverables: ['Hosting estático o serverless', 'Dominio y HTTPS', 'CI/CD con GitHub Actions', 'Diagrama de arquitectura'],
    icon: 'cloud',
  },
  {
    title: 'Inteligencia de negocios y datos',
    summary:
      'Tableros de indicadores y análisis de datos que convierten registros dispersos en decisiones informadas.',
    deliverables: ['Limpieza y modelado (ETL)', 'Tableros de KPI', 'Análisis exploratorio', 'Informe de hallazgos'],
    icon: 'chart',
  },
];

/* ───────────────────────────────── Proyectos ─────────────────────────────── */
export interface Project {
  title: string;
  category: string;
  context: string;
  problem: string;
  solution: string;
  stack: string[];
  result: string;
  repo?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: 'Sistema web de inventario y ventas',
    category: 'Desarrollo web',
    context: 'Académico',
    problem: 'Llevar el control de productos, categorías y ventas de forma ordenada y consultable.',
    solution: 'Aplicación CRUD con base de datos relacional, API REST con consultas JOIN e interfaz con validación de formularios.',
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
    result: 'Gestión de productos, categorías y ventas desde una sola aplicación web.',
  },
  {
    title: 'Calculadora de paneles solares',
    category: 'Software a la medida',
    context: 'Académico',
    problem: 'Estimar cuántos paneles solares se necesitan sin hacer cálculos manuales.',
    solution: 'Aplicación web con API que calcula según el consumo, el precio de la energía, el tipo de techo y la región.',
    stack: ['Python', 'Flask', 'SQLite', 'JavaScript'],
    result: 'Cálculo automatizado, con registro de eventos (logging) y pruebas unitarias.',
  },
  {
    title: 'Análisis de datos e inteligencia de negocios',
    category: 'Inteligencia de negocios',
    context: 'Académico',
    problem: 'Convertir datos en indicadores y predicciones útiles para tomar decisiones.',
    solution: 'Modelos con relaciones, medidas DAX y tableros con segmentadores; tablas dinámicas, Kardex y macros en Excel.',
    stack: ['Power BI', 'DAX', 'Excel'],
    result: 'Regresión lineal para predecir el IMC con R² = 0,85.',
  },
  {
    title: 'Aplicación móvil de pedidos para restaurante',
    category: 'Desarrollo móvil',
    context: 'Académico',
    problem: 'Permitir consultar el catálogo de un restaurante y hacer pedidos desde el celular.',
    solution: 'App multipantalla con navegación y catálogo de productos.',
    stack: ['Flutter', 'Dart'],
    result: 'Aplicación probada en emulador Android.',
  },
  {
    title: 'Sistema IoT de temperatura y humedad',
    category: 'IoT y nube',
    context: 'Académico · equipo de 5',
    problem: 'Monitorear temperatura y humedad de forma remota.',
    solution: 'ESP32 con sensor DHT22 que muestra lecturas en una pantalla LCD 16x2 y las envía por Wi-Fi a ThingSpeak; simulado en Wokwi.',
    stack: ['ESP32', 'DHT22', 'ThingSpeak', 'Wokwi'],
    result: 'Lecturas visibles en la pantalla local y en la plataforma ThingSpeak.',
  },
  {
    title: 'Análisis y diseño de software',
    category: 'Ingeniería de software',
    context: 'Académico',
    problem: 'Definir con precisión qué debe hacer una app de pedidos de comida antes de construirla.',
    solution: 'Requerimientos, casos de uso, diagramas de secuencia y matriz de trazabilidad; plan de proyecto para un sistema académico.',
    stack: ['UML', 'PlantUML'],
    result: 'Requerimientos trazables desde la especificación hasta el diseño.',
  },
];

/** Proyectos adicionales, mostrados en formato compacto. */
export const moreProjects: { title: string; text: string; stack: string[] }[] = [
  {
    title: 'SPA con rutas protegidas',
    text: 'Aplicación de una sola página con rutas públicas y privadas, panel, perfil y página 404.',
    stack: ['React', 'React Router'],
  },
  {
    title: 'Red convergente para un coworking',
    text: 'Red para 13 equipos, impresoras y dispositivos multimedia, con VLANs, DHCP, acceso Wi-Fi y presupuesto. Trabajo en equipo.',
    stack: ['Cisco Packet Tracer'],
  },
];

/* ─────────────────────────────── Proceso ─────────────────────────────────── */
export const process: { title: string; text: string; artifact: string }[] = [
  {
    title: 'Descubrimiento',
    text: 'Conversamos sobre tu objetivo, tus usuarios y tus restricciones de tiempo y presupuesto.',
    artifact: 'Alcance inicial',
  },
  {
    title: 'Requisitos',
    text: 'Documento los requisitos funcionales y no funcionales para que ambos sepamos qué se va a entregar.',
    artifact: 'Especificación basada en IEEE 830',
  },
  {
    title: 'Diseño',
    text: 'Arquitectura, modelo de datos y prototipo de interfaz que validas antes de programar.',
    artifact: 'Prototipo y diagramas',
  },
  {
    title: 'Desarrollo iterativo',
    text: 'Entregas cortas y visibles, control de versiones con Git y apoyo de IA con revisión humana en cada paso.',
    artifact: 'Avances revisables',
  },
  {
    title: 'Pruebas y calidad',
    text: 'Verifico funcionalidad, rendimiento, seguridad básica, usabilidad y accesibilidad.',
    artifact: 'Evaluación con ISO/IEC 25010',
  },
  {
    title: 'Despliegue y soporte',
    text: 'Publicación en la nube, documentación técnica y de usuario, y acompañamiento inicial.',
    artifact: 'Sitio en producción y manual',
  },
];

/* ───────────────────────────── Tecnologías ───────────────────────────────── */
export const tech: { group: string; items: string[] }[] = [
  { group: 'Frontend y móvil', items: ['HTML', 'CSS', 'JavaScript', 'React', 'React Router', 'Flutter', 'Dart'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Python', 'Flask', 'APIs REST'] },
  { group: 'Bases de datos', items: ['SQL', 'MySQL', 'SQLite'] },
  { group: 'Datos e inteligencia de negocios', items: ['Power BI', 'DAX', 'Excel (tablas dinámicas y macros)', 'Regresión lineal'] },
  { group: 'IoT, redes y nube', items: ['ESP32', 'ThingSpeak', 'Wokwi', 'Cisco Packet Tracer', 'VLAN y DHCP', '[EDITAR: Git / proveedor cloud]'] },
  { group: 'Ingeniería y calidad', items: ['UML', 'PlantUML', 'ISO/IEC 25010', 'IEEE 830', 'WCAG 2.1', 'Desarrollo asistido por IA'] },
];
