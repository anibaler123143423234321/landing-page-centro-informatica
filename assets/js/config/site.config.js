/**
 * Configuración institucional centralizada del Portal CINF USS.
 * Única fuente de verdad para navegación, sedes, horarios, canales y redes sociales.
 *
 * Archivo: assets/js/config/site.config.js
 */

/**
 * @typedef {Object} NavLinkItem
 * @property {string} label
 * @property {string} href
 * @property {string} [strongPrefix]
 * @property {boolean} [external]
 */

/**
 * @typedef {Object} NavGroup
 * @property {string} label
 * @property {string} href
 * @property {boolean} [external]
 * @property {readonly NavLinkItem[]} [children]
 */

export const SITE_CONFIG = Object.freeze({
  brand: Object.freeze({
    name: 'Centro de Informática USS',
    shortName: 'CINF · PROTECH XP',
    university: 'Universidad Señor de Sipán',
    year: 2026,
    description:
      'Unidad académica de la Universidad Señor de Sipán responsable de la acreditación en computación, capacitación tecnológica y certificación internacional para todas las carreras profesionales.',
    trademarkNotice:
      'Los nombres y logotipos de productos son marcas de sus respectivos dueños.',
    logoUss: 'assets/images/logo-uss.png',
    logoCinf: 'assets/images/logo-cinf-uss.png',
  }),

  contact: Object.freeze({
    whatsappDisplay: '+51 986 724 506',
    whatsappUrl: 'https://wa.me/51986724506',
    phoneDisplay: '(074) 481610',
    phoneHref: 'tel:074481610',
    email: 'centro.informatica@uss.edu.pe',
    mesaPartesEmail: 'mesadepartes@uss.edu.pe',
    campusAddress: 'Km 5 Carretera a Pimentel',
    chiclayoAddress: 'Calle Elías Aguirre 933, Chiclayo',
    scheduleShort: 'Lun - Vie 8am - 6pm | Sáb 9am - 12pm',
    scheduleLong: 'Lun - Vie: 8:00 AM - 6:00 PM | Sáb: 9:00 AM - 12:00 PM',
  }),

  /** @type {readonly NavGroup[]} */
  navigation: Object.freeze([
    {
      label: 'Inicio',
      href: '/',
      children: [
        { label: 'Portada Principal', href: '/' },
        { label: 'Sobre el CINF', href: 'about-us.html' },
        { label: 'Sedes y Horarios', href: 'contact.html' },
      ],
    },
    {
      label: 'Nosotros',
      href: 'about-us.html',
      children: [
        { label: 'Quiénes Somos', href: 'about-us.html' },
        { label: 'Plana Docente', href: 'team.html' },
        { label: 'Testimonios de Alumnos', href: 'testmonial.html' },
        { label: 'Preguntas Frecuentes', href: 'faq.html' },
      ],
    },
    {
      label: 'Acreditación',
      href: 'service.html',
      children: [
        /* {
          strongPrefix: 'Programa GEX',
          label: ' (Adultos que Trabajan)',
          href: '/gex',
        }, */
        { label: 'Ruta PROTECH XP (Word & Excel)', href: 'service-details.html' },
        { label: 'Plan Tradicional (Computación II y III)', href: 'service.html' },
        {
          label: 'Tarifas y Modalidades (Chiclayo y Filial)',
          href: 'pricing-table.html',
        },
      ],
    },
    {
      label: 'Cursos',
      href: 'service.html',
      children: [
        { label: 'Ofimática Word 365 (Protech XP)', href: 'service-details.html' },
        { label: 'Excel 365 y Analítica de Datos', href: 'service.html' },
        { label: 'Power BI Business Intelligence', href: 'service.html' },
        { label: 'AutoCAD 2D / 3D', href: 'service.html' },
        { label: 'Certificación MOS (Microsoft)', href: 'service.html' },
        { label: 'Ver Catálogo Completo', href: 'service.html' },
      ],
    },
    {
      label: 'Atención al Alumno',
      href: '/tickets',
      external: true,
      children: [
        // { strongPrefix: 'Portal GEX', label: ' Computación', href: '/gex' },
        {
          strongPrefix: 'Asistente de Consultas',
          label: ' 24/7',
          href: '/chatbot',
          external: true,
        },
        {
          strongPrefix: 'Mesa de Tickets y Consultas',
          label: '',
          href: '/tickets',
          external: true,
        },
        { label: 'Guía de Pagos y Bancos', href: 'pricing-table.html' },
        { label: 'Mesa de Partes USS', href: 'contact.html' },
      ],
    },
    {
      label: 'Contacto',
      href: 'contact.html',
    },
  ]),

  footerOptions: Object.freeze({
    // Columnas ocultas temporalmente; cambiar a true para volver a mostrarlas
    showNavigation: false,
    showChannels: false,
  }),

  footerLinks: Object.freeze({
    navigation: Object.freeze([
      { label: 'Inicio', href: '/' },
      { label: 'Nosotros', href: 'about-us.html' },
      { label: 'Acreditación', href: 'pricing-table.html' },
      { label: 'Cursos', href: 'service.html' },
      { label: 'Plana Docente', href: 'team.html' },
      { label: 'Contacto', href: 'contact.html' },
    ]),
    channels: Object.freeze([
      { label: 'Asistente de Consultas', href: '/chatbot', external: true },
      { label: 'Mesa de Tickets', href: '/tickets', external: true },
      { label: 'WhatsApp Directo', href: 'https://wa.me/51986724506', external: true },
      {
        label: 'centro.informatica@uss.edu.pe',
        href: 'mailto:centro.informatica@uss.edu.pe',
      },
      {
        label: 'Mesa de Partes USS',
        href: 'mailto:mesadepartes@uss.edu.pe',
      },
    ]),
    legal: Object.freeze([
      { label: 'Términos & Condiciones', href: '/' },
      { label: 'Soporte TI', href: 'contact.html' },
    ]),
  }),

  socials: Object.freeze([
    {
      id: 'facebook',
      label: 'Facebook Centro de Informática USS',
      href: 'https://web.facebook.com/profile.php?id=61562051030745',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn Centro de Informática USS',
      href: 'https://www.linkedin.com/company/centro-de-informatica-uss/posts/',
    },
    {
      id: 'instagram',
      label: 'Instagram USS Oficial',
      href: 'https://www.instagram.com/uss_oficial',
    },
    {
      id: 'youtube',
      label: 'YouTube USS Oficial',
      href: 'https://www.youtube.com/@UniversidadSenordeSipanOficial',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp CINF USS',
      href: 'https://wa.me/51986724506',
    },
  ]),
});
