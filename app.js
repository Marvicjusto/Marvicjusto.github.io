/* ==========================================================================
   MARVIC JUSTO — Interactive 3D Curve Gallery, Radial Arc & Case Study Modal
   60 FPS GPU-accelerated interactions · Zero external runtime dependencies
   ========================================================================== */

const CASE_STUDIES = {
  corales: {
    kicker: "01 · Residencial Boutique & Inversión · Playa Cucama",
    shortName: "Corales de Cucama",
    logoHtml: `<img src="assets/logo-corales-isotipo.png" alt="Corales de Cucama" class="hw-brand-img" /><span>CORALES DE CUCAMA</span><span class="hw-brand-sub">WEB · RESERVA &amp; ROI</span>`,
    title: "Corales de Cucama Residences",
    liveUrl: "https://corales-de-cucama.vercel.app",
    image: "assets/case-corales-desk.jpg",
    deskImg: "assets/case-corales-desk.jpg",
    mobImg: "assets/case-corales-mob.jpg",
    challenge:
      "Transmitir el lujo sereno y orgánico de 48 residencias frente al mar en Costa Este RD, equilibrando narrativa arquitectónica, detalles de inversión y captura directa de reservas.",
    role:
      "Dirección de diseño UI/UX, arquitectura visual editorial, sistema cromático marfil/terracota, secciones de residencias e inversión ROI y desarrollo frontend desplegado en Vercel.",
    stack: ["UI/UX Editorial", "Diseño Web", "Responsive Mobile", "Vercel"],
    impact:
      "Experiencia web cálida de alta conversión con jerarquía tipográfica editorial, navegación fluida en escritorio y móvil y contacto directo para preventa."
  },
  sig: {
    kicker: "02 · Grupo de Inversión & Desarrollo Inmobiliario",
    shortName: "SIG Investment",
    logoHtml: `<svg viewBox="0 0 28 28" fill="none"><rect x="2.5" y="2.5" width="23" height="23" stroke="#F59E0B" stroke-width="1.6"/><path d="M8 19.5V8.5h4.5c2.2 0 3.6 1.1 3.6 2.8 0 1.3-.8 2.2-2.1 2.5 1.5.3 2.5 1.3 2.5 2.8 0 1.9-1.5 2.9-3.9 2.9H8z" fill="#F3F1EC"/><circle cx="20.2" cy="8.8" r="1.8" fill="#F59E0B"/></svg><span>SIG INVESTMENT</span><span class="hw-brand-sub">WEB CORPORATIVA</span>`,
    title: "SIG · Santana Investment Group",
    liveUrl: "https://sig-santana-investment-group.vercel.app",
    image: "assets/case-sig-desk.jpg",
    deskImg: "assets/case-sig-desk.jpg",
    mobImg: "assets/case-sig-mob.jpg",
    challenge:
      "Proyectar solidez institucional y confianza financiera para un grupo dominicano dedicado al desarrollo inmobiliario, alianzas de capital y financiamiento con Crefinsa.",
    role:
      "Diseño UI corporativo oscuro con acentos áureos, arquitectura multipunto (Nosotros, Negocios, Método, Proyectos, Inversión y Crefinsa) e implementación web responsiva en Vercel.",
    stack: ["UI Corporativo", "Identidad Digital", "React + CSS", "Vercel"],
    impact:
      "Portal ejecutivo de alto contraste con narrativa clara de inversión y financiamiento, tiempos de carga rápidos y lectura impecable en teléfono y escritorio."
  },
  hotel_luca: {
    kicker: "03 · Hospitalidad Boutique & Motor de Reservas",
    shortName: "Hotel Luca",
    logoHtml: `<svg viewBox="0 0 28 28" fill="none"><path d="M7 6v16M21 6v16M7 14h14M11.5 9.5v9M16.5 9.5v9" stroke="#C5A869" stroke-width="1.7" stroke-linecap="square"/></svg><span>HOTEL LUCA</span><span class="hw-brand-sub">HOSPITALIDAD · RESERVAS</span>`,
    title: "Hotel Luca — Life Tasting Hotel",
    liveUrl: "https://hotel-luca.vercel.app",
    image: "assets/case-luca-desk.jpg",
    deskImg: "assets/case-luca-desk.jpg",
    mobImg: "assets/case-luca-mob.jpg",
    challenge:
      "Capturar la atmósfera colonial histórica de un hotel boutique y convertir esa experiencia sensorial en un flujo directo de cotización y reserva de habitaciones.",
    role:
      "Diseño UI/UX bilingüe, barra de reserva interactiva en primer pantallazo, fichas de habitaciones con galería y formulario directo integrado.",
    stack: ["UX Hospitalidad", "Booking Flow UI", "Bilingüe ES/EN", "Vercel"],
    impact:
      "Sitio web elegante con jerarquía fotográfica inmersiva, selector directo de fechas/huéspedes y conversión inmediata sin pasos innecesarios."
  }
};

const CREATIVE_BRANDS = [
  {
    key: "sig",
    format: "slides",
    shortName: "SIG Terra Nova",
    kicker: "01 · Inmobiliaria & Urbanismo · 33 Láminas",
    urlPill: "sig-terra-nova · Presentación 16:10",
    swatches: ["#1A1A1A", "#7FFF00", "#C9CCCF", "#FFFFFF"],
    title: "SIG Terra Nova Developments",
    desc: "Manual de identidad corporativa completo para desarrolladora inmobiliaria: monograma geométrico, paleta tierra/lima, planos topográficos, papelería, bordado piqué y flota.",
    image: "assets/brand-sig-01.jpg",
    slides: [
      { src: "assets/brand-sig-01.jpg", label: "Portada" },
      { src: "assets/brand-sig-02.jpg", label: "Logotipo" },
      { src: "assets/brand-sig-03.jpg", label: "Paleta" },
      { src: "assets/brand-sig-04.jpg", label: "Papelería" },
      { src: "assets/brand-sig-05.jpg", label: "Uniforme" },
      { src: "assets/brand-sig-06.jpg", label: "Flota" }
    ],
    challenge:
      "Unificar bajo una misma firma arquitectónica la identidad visual de un desarrollo residencial: desde señalética de obra, bordados de uniforme y rotación vehicular hasta piezas digitales.",
    role:
      "Conceptualización del logotipo, sistema tipográfico, recurso gráfico con curvas de nivel, aplicaciones físicas (vallas, lona, cascos, polo, vehículos) y guías para redes sociales.",
    stack: ["Logotipo Principal", "Paleta & Tipografía", "Uniformes & Bordado", "Vallas & Flota"],
    impact:
      "Sistema sólido y replicable listo para imprenta, bordado industrial y pauta digital inmobiliaria sin pérdida de consistencia.",
    liveUrl: "https://www.behance.net/marvicjusto"
  },
  {
    key: "miky",
    format: "scroll",
    shortName: "MIKY GH",
    kicker: "02 · Streamer & Merchandising",
    urlPill: "miky-gh · Manual Scroll Completo",
    swatches: ["#FE0606", "#111111", "#E5E5E5", "#FFFFFF"],
    title: "MIKY — Identidad Stream, Esports & Merchandising",
    desc: "Manual vertical completo: evolución de boceto e ilustración del creador, construcción sobre grilla roja, tipografía Long Shot + Poppins, overlays de Twitch y línea textil.",
    image: "assets/brand-miky-full.jpg",
    scrollImage: "assets/brand-miky-full.jpg",
    challenge:
      "Construir un universo visual completo para streamer y creador de contenido con identidad reconocible en overlays en vivo, miniaturas, banderas, t-shirts, gorras y coleccionables.",
    role:
      "Bocetado e ilustración del personaje, diseño de wordmark e ícono M, sistema tipográfico Long Shot + Poppins, escenas Offline/Stream, banners de canal y montajes reales de mercancía.",
    stack: ["Ilustración Mascota", "Grilla Wordmark", "Stream Overlays", "Línea Merch"],
    impact:
      "Sistema de marca de alto contraste empleado en streams, banners multicanal y producción completa de mercancía oficial.",
    liveUrl: "https://www.behance.net/marvicjusto"
  },
  {
    key: "cashoy",
    format: "slides",
    shortName: "Ca$hoy",
    kicker: "03 · Movilidad & Fintech · 25 Páginas",
    urlPill: "cashoy · Manual Uber Drivers 16:10",
    swatches: ["#11EB01", "#01BB02", "#000000", "#FFFFFF"],
    title: "Ca$hoy · Liquidez Diaria para Conductores Uber",
    desc: "Sistema visual de alto impacto urbano en verde neón #11EB01 y negro puro: concepto gráfico de calendario + ventana de vehículo, vallas, rotulación de oficinas, UI móvil y uniformes.",
    image: "assets/brand-cashoy-01.jpg",
    slides: [
      { src: "assets/brand-cashoy-01.jpg", label: "Portada HOY" },
      { src: "assets/brand-cashoy-02.jpg", label: "Logotipo Oficial" },
      { src: "assets/brand-cashoy-03.jpg", label: "Concepto Ventana" },
      { src: "assets/brand-cashoy-04.jpg", label: "Paleta & Tipografía" },
      { src: "assets/brand-cashoy-05.jpg", label: "Usos & Retícula" },
      { src: "assets/brand-cashoy-06.jpg", label: "Mupi Urbano" },
      { src: "assets/brand-cashoy-07.jpg", label: "Carpeta Fecha" },
      { src: "assets/brand-cashoy-08.jpg", label: "Tarjetas QR" },
      { src: "assets/brand-cashoy-09.jpg", label: "Oficina Recepción" },
      { src: "assets/brand-cashoy-10.jpg", label: "Recepción & Carnet" },
      { src: "assets/brand-cashoy-11.jpg", label: "Uniforme Staff" },
      { src: "assets/brand-cashoy-12.jpg", label: "App Cobro Diario" }
    ],
    challenge:
      "Transmitir cobro inmediato y confianza financiera a conductores de Uber con un lenguaje directo de calle, cero tecnicismos bancarios y visibilidad nocturna extrema.",
    role:
      "Dirección creativa, logotipo Ca$hoy con símbolo de calendario diario, encuadre fotográfico en ventana de auto, mupis callejeros, papelería operativa, carnets, señalética de sucursal y UI.",
    stack: ["Logo & Concepto", "Mupis & Vallas", "Señalética Sucursal", "UI & Uniformes"],
    impact:
      "Identidad comercial desplegada en vía pública, atención presencial y piezas digitales de adquisición con reconocimiento instantáneo.",
    liveUrl: "https://www.behance.net/marvicjusto"
  },
  {
    key: "milagros",
    format: "scroll",
    shortName: "Milagros de Amor",
    kicker: "04 · Fundación & Impacto Social",
    urlPill: "milagros-de-amor · Regalando Sonrisas",
    swatches: ["#F2C406", "#1D71B8", "#F3A001", "#113A5C"],
    title: "Milagros de Amor (MA) · Fundación Infantil",
    desc: "Monograma continuo de corazón + iniciales MA en amarillo sol y azul calma, dirección fotográfica humana bajo el lema «Regalando sonrisas», paleta principal/secundaria y patrón gráfico.",
    image: "assets/brand-milagros-full.jpg",
    scrollImage: "assets/brand-milagros-full.jpg",
    challenge:
      "Crear una identidad cálida, optimista y memorable para fundación infantil, evitando clichés asistencialistas y generando cercanía real con donantes y familias.",
    role:
      "Diseño de isotipo enlace corazón MA, máscara orgánica para fotografía documental, sistema cromático dual amarillo/azul con gradientes, patrón de marca y piezas educativas.",
    stack: ["Monograma Corazón", "Dirección Fotográfica", "Paleta & Degradados", "Patrón Visual"],
    impact:
      "Identidad unificada aplicada en campañas de sensibilización, redes sociales y material comunitario de la fundación.",
    liveUrl: "https://www.behance.net/marvicjusto"
  },
  {
    key: "viral",
    format: "scroll",
    shortName: "Viral Studio",
    kicker: "05 · Agencia de Marketing Digital",
    urlPill: "viral-studio · Manual Scroll Continuo",
    swatches: ["#DC3B3B", "#00A8E2", "#F84776", "#2A2A2A"],
    title: "Viral · Agencia de Marketing Digital",
    desc: "Manual vertical continuo para agencia creativa: variaciones de isotipo con destello degradado, área de protección, usos incorrectos, merchandising, banners multicanal y kit social.",
    image: "assets/brand-viral-full.jpg?v=2",
    scrollImage: "assets/brand-viral-full.jpg?v=2",
    challenge:
      "Construir una identidad versátil y memorable para agencia digital que funcionara tanto en fondos claros como oscuros, textiles, señalética de estudio y portadas multicanal.",
    role:
      "Diseño integral del sistema visual, grillas constructivas, paleta de gradientes, papelería corporativa, firmas de correo, merchandising y plantillas para redes.",
    stack: ["Variaciones Isotipo", "Retícula & Usos", "Merch & Textiles", "Kit Redes Sociales"],
    impact:
      "Identidad matriz utilizada activamente por la agencia en propuestas comerciales, redes oficiales y credenciales del equipo.",
    liveUrl: "https://www.behance.net/marvicjusto"
  },
  {
    key: "ora",
    format: "scroll",
    shortName: "ORA Residences",
    kicker: "06 · Real Estate de Lujo · Las Terrenas",
    urlPill: "ora-residences · Las Terrenas Branding",
    swatches: ["#016970", "#B59A8C", "#EEE3DF", "#8FD0D2"],
    title: "ORA Residences · Arquitectura Costera Las Terrenas",
    desc: "Manual inmobiliario completo: logotipo editorial Brolian Black + Raleway Light, paleta verde agua y arena coralina, set de iconografía de amenidades, señalética, uniformes y vallas.",
    image: "assets/brand-ora-full.jpg",
    scrollImage: "assets/brand-ora-full.jpg",
    challenge:
      "Traducir la calma y exclusividad arquitectónica de Las Terrenas en un sistema visual elegante aplicable a rótulos arquitectónicos, llaves, uniformes y pauta exterior.",
    role:
      "Wordmark tipográfico con acento de arco curvo, textura marina en patrón circular, familia de 9 íconos de amenidades, señalética de gimnasio/vías, papelería VIP y vallas.",
    stack: ["Editorial & Wordmark", "9 Íconos Custom", "Señalética Obra", "Vallas & Papelería"],
    impact:
      "Identidad arquitectónica completa lista para comercialización internacional de villas y desarrollo de señalética in situ.",
    liveUrl: "https://www.behance.net/marvicjusto"
  },
  {
    key: "poder",
    format: "scroll",
    shortName: "El Poder del Saber",
    kicker: "07 · Rebrand Educativo · Infantil",
    urlPill: "el-poder-del-saber · Rebrand Completo",
    swatches: ["#5B217F", "#E4007F", "#FFD200", "#1C1464"],
    title: "El Poder del Saber · Transformación & Rebrand Educativo",
    desc: "Comparativa Antiguo vs. Nuevo: evolución hacia mascota cerebro sonriente multicolor, sistema de patrones escolares, carnets estudiantiles/docentes, tazas, flyers y tarjetas QR.",
    image: "assets/brand-poder-full.jpg",
    scrollImage: "assets/brand-poder-full.jpg",
    challenge:
      "Modernizar la imagen tradicional de una institución educativa infantil para conectar con padres jóvenes y transmitir alegría de aprender sin perder seriedad académica.",
    role:
      "Rediseño completo de logotipo, creación de personaje cerebral colorido, patrones doodle educativos, portadas de matrícula, carnets institucionales y papelería corporativa.",
    stack: ["Rebrand Antiguo/Nuevo", "Mascota Educativa", "Patrones Escolares", "Carnets & Flyers"],
    impact:
      "Renovación visual integral que elevó la percepción institucional en materiales escolares, impresos y campañas de inscripción.",
    liveUrl: "https://www.behance.net/marvicjusto"
  }
];

const SOCIAL_CAT_LABELS = {
  salud: "Salud & Dental",
  fundacion: "Fundación",
  fitness: "Fitness & Ads",
  fintech: "Fintech",
  consumo: "Consumo",
  ecommerce: "Retail & Puntos"
};

const CREATIVE_SOCIAL_POSTS = [
  { id: 1, cat: "salud", client: "Odontología Exclusiva", title: "Campaña Preventiva · Salud Bucal", src: "assets/social-post-01.jpg" },
  { id: 2, cat: "salud", client: "Odontología Exclusiva", title: "Aviso Consulta · Odontología", src: "assets/social-post-02.jpg" },
  { id: 3, cat: "salud", client: "Odontología Exclusiva", title: "Carrusel Educativo · Higiene Dental", src: "assets/social-post-03.jpg" },
  { id: 4, cat: "fundacion", client: "Milagros de Amor", title: "Música e Inclusión · Campaña Social", src: "assets/social-post-04.jpg" },
  { id: 5, cat: "fundacion", client: "Milagros de Amor", title: "Una Forma Diferente · Concientización", src: "assets/social-post-05.jpg" },
  { id: 6, cat: "fundacion", client: "Milagros de Amor", title: "Apoyo y Comprensión · Comunidad", src: "assets/social-post-06.jpg" },
  { id: 7, cat: "fitness", client: "Club & Suplementos", title: "Edición Especial · Día del Trabajador", src: "assets/social-post-07.jpg" },
  { id: 8, cat: "fitness", client: "Carnitine Shots", title: "Lanzamiento Producto · Fotomontaje 3D", src: "assets/social-post-08.jpg" },
  { id: 9, cat: "fitness", client: "Entrenamiento & Fuerza", title: "Poster Tipográfico · Disciplina", src: "assets/social-post-09.jpg" },
  { id: 10, cat: "fintech", client: "Financiera Comercial", title: "Alianzas y Crédito Personal", src: "assets/social-post-10.jpg" },
  { id: 11, cat: "fintech", client: "Financiera Comercial", title: "Préstamos Rápidos · Oferta Directa", src: "assets/social-post-11.jpg" },
  { id: 12, cat: "fintech", client: "Financiera Comercial", title: "Financiamiento a Tu Medida · Ads", src: "assets/social-post-12.jpg" },
  { id: 13, cat: "consumo", client: "Jugos Don Miguel", title: "Producto Natural Fresa · Dirección Visual", src: "assets/social-post-13.jpg" },
  { id: 14, cat: "consumo", client: "Jugos Don Miguel", title: "Vitrina Neón Nocturna · Composición", src: "assets/social-post-14.jpg" },
  { id: 15, cat: "consumo", client: "Jugos Don Miguel", title: "Ilustración Mascota Botella · Campaña", src: "assets/social-post-15.jpg" },
  { id: 16, cat: "ecommerce", client: "Mega Points", title: "Campaña Motivación · Retoque Luz Roja", src: "assets/social-post-16.jpg" },
  { id: 17, cat: "ecommerce", client: "Mega Points", title: "¿Are You Ready? · Dinámica Promo", src: "assets/social-post-17.jpg" },
  { id: 18, cat: "ecommerce", client: "Mega Points", title: "Acumula Puntos · Concepto Recompensa", src: "assets/social-post-18.jpg" }
];

const CREATIVO_ARC_STEPS = [
  {
    id: "visual",
    color: "#31A8FF",
    titleHtml: `Dirección visual en <span style="color:#31A8FF">Photoshop</span>`,
    desc: "Mi base de 5 años en Artes Visuales garantiza fotomontajes, retoque comercial y anuncios con cero estética genérica.",
    toolsHtml: `<span class="brand-kw" style="color:#31A8FF">Photoshop</span> · Retoque · Dirección de Arte · Meta Ads`
  },
  {
    id: "illustrator",
    color: "#FF9A00",
    titleHtml: `Branding y vectores en <span style="color:#FF9A00">Illustrator</span>`,
    desc: "Construyo logotipos originales, monogramas, áreas de protección, papelería, bordados y manuales de identidad listos para imprenta o web.",
    toolsHtml: `<span class="brand-kw" style="color:#FF9A00">Illustrator</span> · Logotipos · Manuales de Marca · Vectores`
  },
  {
    id: "video",
    color: "#9999FF",
    titleHtml: `Edición y ritmo en <span style="color:#9999FF">Premiere Pro</span>`,
    desc: "Convierto escenas generadas o rodadas en Reels y TikToks de alta retención: cortes rítmicos, subtítulos dinámicos, diseño sonoro y color.",
    toolsHtml: `<span class="brand-kw" style="color:#9999FF">Premiere Pro</span> · Ritmo Comercial · Subtítulos · Reels`
  },
  {
    id: "gemini",
    color: "#4E8CFF",
    titleHtml: `Cine comercial IA con <span style="color:#4E8CFF">Google Flow &amp; Higgsfield</span>`,
    desc: "Dirijo planos macro, movimiento de cámara, consistencia de producto y secuencias publicitarias fotorrealistas que sustituyen rodajes costosos.",
    toolsHtml: `<span class="brand-kw" style="color:#4E8CFF">Google Flow</span> · <span class="brand-kw" style="color:#8E75FF">Higgsfield</span> · Dirección IA`
  },
  {
    id: "ia",
    color: "#D97757",
    titleHtml: `Guiones y flujo ágil con <span style="color:#D97757">Claude IA</span>`,
    desc: "Uso IA con criterio humano para estructurar hooks de venta, variaciones de copy para pauta y prototipos interactivos de campaña.",
    toolsHtml: `<span class="brand-kw" style="color:#D97757">Claude</span> · Hooks Publicitarios · Copy &amp; Concepto`
  },
  {
    id: "figma",
    color: "#F24E1E",
    titleHtml: `Sistemas visuales en <span style="color:#F24E1E">Figma</span>`,
    desc: "Organizo grillas de Instagram, carruseles editoriales, mockups digitales y vistas de campaña con componentes reutilizables para equipos.",
    toolsHtml: `<span class="brand-kw" style="color:#F24E1E">Figma</span> · Carruseles · Design Systems · UI`
  },
  {
    id: "firebase",
    color: "#FFA000",
    titleHtml: `Ecosistemas con <span style="color:#FFA000">Firebase</span>`,
    desc: "Cuando una campaña creativa necesita captura de leads, catálogo vivo o tablero editorial, lo integro directo con la nube.",
    toolsHtml: `<span class="brand-kw" style="color:#FFA000">Firebase</span> · Campañas Conectadas · Automatización`
  },
  {
    id: "vercel",
    color: "#FFFFFF",
    titleHtml: `Despliegue web en <span style="color:#FFFFFF;text-decoration:underline;text-decoration-color:#E63946;text-underline-offset:5px">Vercel</span>`,
    desc: "Publico landing pages y portafolios ligeros para que tu identidad y tus anuncios vendan desde un enlace rápido y medible.",
    toolsHtml: `<span class="brand-kw" style="color:#FFFFFF">Vercel</span> · Landings de Campaña · Móvil &amp; PC`
  }
];

const ARC_STEPS = [
  {
    id: "figma",
    color: "#F24E1E",
    titleHtml: `Diseño UI humano en <span style="color:#F24E1E">Figma</span>`,
    desc: "Criterio visual, arquitectura UX, jerarquía tipográfica y vistas PC + móvil diseñadas a mano en Figma antes de construir.",
    toolsHtml: `<span class="brand-kw" style="color:#F24E1E">Figma</span> · Auto Layout · Componentes · Prototipos`
  },
  {
    id: "ia",
    color: "#D97757",
    titleHtml: `Human-First + Velocidad con <span style="color:#D97757">Claude</span>`,
    desc: "El diseño y la ética de producto son 100% humanos; uso Claude y agentes de IA con criterio real para transformar interfaces en webs funcionales rápido.",
    toolsHtml: `<span class="brand-kw" style="color:#D97757">Claude</span> · <span class="brand-kw" style="color:#D97757">Antigravity</span> · React / HTML5 · CSS 3D`
  },
  {
    id: "gemini",
    color: "#4E8CFF",
    titleHtml: `Asistencia inteligente con <span style="color:#4E8CFF">Gemini</span>`,
    desc: "Integro Google Gemini para prototipado ágil, generación controlada de assets y módulos interactivos conectados a experiencias reales.",
    toolsHtml: `<span class="brand-kw" style="color:#4E8CFF">Google Gemini</span> · <span class="brand-kw" style="color:#8E75FF">Google Flow</span> · Multimodal IA`
  },
  {
    id: "firebase",
    color: "#FFA000",
    titleHtml: `Sistemas conectados a <span style="color:#FFA000">Firebase</span>`,
    desc: "No entrego maquetas muertas: conecto formularios, catálogos, tableros y flujos reales a bases de datos en la nube.",
    toolsHtml: `<span class="brand-kw" style="color:#FFA000">Firebase Firestore</span> · <span class="brand-kw" style="color:#FFCA28">Storage</span> · Datos en Tiempo Real`
  },
  {
    id: "vercel",
    color: "#FFFFFF",
    titleHtml: `Despliegue real en <span style="color:#FFFFFF;text-decoration:underline;text-decoration-color:#E63946;text-underline-offset:5px">Vercel</span>`,
    desc: "Publico en producción con rutas limpias, activos livianos y rendimiento optimizado para probar al instante en móvil o PC.",
    toolsHtml: `<span class="brand-kw" style="color:#FFFFFF">Vercel</span> · Core Web Vitals · Responsive Real`
  },
  {
    id: "visual",
    color: "#31A8FF",
    titleHtml: `Dirección visual con <span style="color:#31A8FF">Photoshop</span>`,
    desc: "Mi base artística y experiencia práctica en diseño gráfico garantizan composición limpia y cero estética genérica de plantilla.",
    toolsHtml: `<span class="brand-kw" style="color:#31A8FF">Photoshop</span> · Composición · Dirección de Arte`
  },
  {
    id: "illustrator",
    color: "#FF9A00",
    titleHtml: `Identidad vectorial en <span style="color:#FF9A00">Illustrator</span>`,
    desc: "Diseño logotipos, iconografía a medida, grillas gráficas y activos vectoriales limpios listos para web y branding.",
    toolsHtml: `<span class="brand-kw" style="color:#FF9A00">Illustrator</span> · Branding · Iconografía SVG`
  },
  {
    id: "video",
    color: "#9999FF",
    titleHtml: `Video comercial en <span style="color:#9999FF">Premiere Pro</span>`,
    desc: "Cuando un lanzamiento necesita campaña, produzco piezas audiovisuales comerciales con IA y edición rítmica profesional.",
    toolsHtml: `<span class="brand-kw" style="color:#9999FF">Premiere Pro</span> · Higgsfield · Google Flow`
  }
];

/* 1. Continuous Auto-Rotating 3D Concave Cylinder (100% Solid Opacity, Zero Edge Fade!) */
function initCurveGallery() {
  const gallery = document.getElementById("curveGallery");
  if (!gallery) return;

  const originals = Array.from(gallery.querySelectorAll(".curve-panel"));
  const origCount = originals.length;

  // Duplicate panels seamlessly into a full 360-degree cylinder (15 panels for 5 cards -> 345deg)
  // so outer panels ALWAYS exist at full opacity beyond the viewport edges (zero fade-in, zero popping!)
  const clonePasses = origCount <= 5 ? 2 : 1;
  for (let pass = 0; pass < clonePasses; pass++) {
    originals.forEach((orig, cIdx) => {
      const uid = `${pass}_${cIdx}`;
      const clone = orig.cloneNode(true);
      clone.dataset.origIdx = orig.dataset.origIdx || "";
      clone.querySelectorAll("[id]").forEach((el) => {
        const oldId = el.id;
        const newId = `${oldId}-c${uid}`;
        el.id = newId;
        clone.querySelectorAll(`label[for="${oldId}"]`).forEach((lbl) => lbl.setAttribute("for", newId));
      });
      const svgClone = clone.querySelector("[data-fx-svg]");
      if (svgClone) {
        ["wfxGradPos", "wfxGradNeg", "wfxClipPast"].forEach((gid) => {
          const gEl = svgClone.querySelector(`#${gid}`);
          if (gEl) gEl.id = `${gid}-c${uid}`;
        });
        const lineP = svgClone.querySelector("[data-fx-line-past]");
        if (lineP) lineP.setAttribute("clip-path", `url(#wfxClipPast-c${uid})`);
      }
      gallery.appendChild(clone);
    });
  }

  const panels = Array.from(gallery.querySelectorAll(".curve-panel"));
  const n = panels.length;
  const dialIdx = originals.findIndex((el) => el.dataset.widget === "dial");
  let offset = dialIdx >= 0 ? dialIdx : Math.floor(origCount / 2);
  let targetOffset = null;
  let lastCenterIdx = -1;
  let lastCenterWidget = "";

  const statusIdx = document.getElementById("curveIdx");
  const statusTitle = document.getElementById("curveActiveTitle");
  const statusTag = document.getElementById("curveActiveTag");
  const hasReels = panels.some((p) => p.classList.contains("reel-panel"));
  const reelMuteBtn = document.getElementById("reelMuteBtn");
  let reelsMuted = true;
  let lastCenterPanelIdx = -1;

  function syncActiveReelMedia(activeIdx, forcePlay = true) {
    if (!hasReels) return;
    panels.forEach((p, i) => {
      const vid = p.querySelector(".reel-video");
      if (!vid) return;
      if (targetZoom === 1 && i === activeIdx) {
        if (!vid.getAttribute("src") && vid.dataset.reelSrc) {
          vid.src = vid.dataset.reelSrc;
          vid.addEventListener("loadeddata", () => p.classList.add("is-video-ready"), { once: true });
        }
        vid.muted = reelsMuted;
        if (forcePlay) {
          const pr = vid.play();
          p.classList.add("is-playing");
          if (pr && typeof pr.catch === "function") {
            pr.catch(() => {
              vid.muted = true;
              reelsMuted = true;
              if (reelMuteBtn) reelMuteBtn.textContent = "Audio: Off";
              vid.play().catch(() => {});
            });
          }
        }
      } else {
        if (!vid.paused) vid.pause();
        p.classList.remove("is-playing");
      }
    });
  }

  // One-shot Sequential Fan-Out Entrance (Center card pops first, then pulls ±1, ±2, ±3 outward!)
  const instantReveal = window.innerHeight > 1400 || !("IntersectionObserver" in window);
  let fanStarted = instantReveal;
  let fanStartTime = instantReveal ? -9999 : 0;
  let fanDone = instantReveal;

  const galSection = document.getElementById("galeria");
  if (!instantReveal && galSection) {
    const fanIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !fanStarted) {
            fanStarted = true;
            fanStartTime = performance.now();
            fanIO.unobserve(galSection);
          }
        });
      },
      { threshold: 0.42, rootMargin: "0px 0px -16% 0px" }
    );
    fanIO.observe(galSection);
  }

  const wrap = gallery.closest(".curve-gallery-wrap");
  const cameraBackdrop = document.getElementById("cameraFocusBackdrop");
  const cameraExitBtn = document.getElementById("cameraExitBtn");
  const curveZoomBtn = document.getElementById("curveZoomBtn");
  const freeResizeBtn = document.getElementById("freeResizeBtn");
  const freeFrame = document.getElementById("freeResizeFrame");
  const freeDimBadge = document.getElementById("freeDimBadge");
  let cameraZoom = 0;   // Smooth 0 -> 1 real 3D camera dolly progress
  let targetZoom = 0;   // 0 = resting 3D cylinder, 1 = zoomed wide-angle focus camera
  let freeResize = false;
  let freeW = 248;
  let freeH = 380;
  let freeDrag = null;
  let suppressBackdropUntil = 0;
  let zoomOpenedAt = 0;
  let zoomSettledScrollY = 0;
  let touchScrollStartY = null;
  let startX = null;
  let lastX = null;
  let dragged = false;
  let pauseDriftUntil = 0;
  let hoveringWidget = false;

  // Dynamic crisp vector zoom factor (100% razor-sharp native DirectWrite/CoreText, zero GPU texture blur!)
  function getCrispZoom() {
    if (window.innerWidth <= 640) return 1.12;
    return +Math.min(1.26, Math.max(1.06, Math.min((window.innerWidth - 110) / 640, (window.innerHeight - 190) / 420))).toFixed(3);
  }

  function getFreeModeLabel(w, h) {
    if (h <= 195 && w <= 275) return "DYNAMIC ISLAND";
    if (h <= 195 && w <= 454) return "BARRA COMPACTA";
    if (h <= 195) return "DOCK STRIP";
    if (w >= 460 && h >= 250) return "SPLIT DESKTOP";
    if (h <= 295) return "MINIPLAYER 1:1";
    if (w <= 205) return "MINI WIDGET";
    return "APP MÓVIL";
  }

  function syncFreeSize(w, h) {
    const isMobile = window.innerWidth <= 640;
    const cz = getCrispZoom();
    const maxW = Math.min(isMobile ? 330 : 660, Math.floor((window.innerWidth - (isMobile ? 24 : 76)) / cz));
    const maxH = Math.min(isMobile ? 430 : 480, Math.floor((window.innerHeight - 165) / cz));
    freeW = Math.round(Math.max(184, Math.min(maxW, w)));
    freeH = Math.round(Math.max(96, Math.min(maxH, h)));
    if (freeFrame) {
      freeFrame.style.width = `${Math.round(freeW * cz)}px`;
      freeFrame.style.height = `${Math.round(freeH * cz)}px`;
    }
    if (freeDimBadge) {
      freeDimBadge.textContent = `${freeW} × ${freeH} · ${getFreeModeLabel(freeW, freeH)}`;
    }
    const active = gallery.querySelector(".curve-panel.is-free-active");
    if (active) {
      active.style.setProperty("--cz", String(cz));
      active.style.width = `${freeW}px`;
      active.style.height = `${freeH}px`;
    }
  }

  function setFreeResize(active) {
    if (active && targetZoom === 0) setCameraZoom(true);
    freeResize = Boolean(active);
    if (galSection) galSection.classList.toggle("is-free-resize", freeResize);
    if (freeResizeBtn) freeResizeBtn.setAttribute("aria-pressed", String(freeResize));

    if (freeResize) {
      targetOffset = Math.round(offset);
      const isMobile = window.innerWidth <= 640;
      // Start at EXACT card base size (248x380 PC / 214x322 Mobile) with IDENTICAL --cz -> 0px jump, 0% layout change!
      freeW = isMobile ? 214 : 248;
      freeH = isMobile ? 322 : 380;
      applyPositions();
      syncFreeSize(freeW, freeH);
    } else {
      panels.forEach((p) => {
        p.classList.remove("is-free-active", "is-resizing");
        p.style.width = "";
        p.style.height = "";
      });
      if (freeFrame) freeFrame.classList.remove("is-resizing");
      applyPositions();
    }
  }

  let lastRenderedOffset = null;
  let lastRenderedZoom = null;
  let lastRenderedFree = null;
  let lastRenderedW = null;

  function applyPositions(now = performance.now()) {
    const isMobile = window.innerWidth <= 640;
    const z = cameraZoom;
    const cz = getCrispZoom();
    lastRenderedOffset = offset;
    lastRenderedZoom = z;
    lastRenderedFree = freeResize;
    lastRenderedW = window.innerWidth;

    // Wide-angle camera lens tightens smoothly as the camera dollies closer (true continuous concave cinema wall!)
    const persp = isMobile ? (460 - 150 * z) : (460 - 190 * z);
    const perspStr = `${persp.toFixed(1)}px`;
    if (wrap && wrap._persp !== perspStr) {
      wrap._persp = perspStr;
      wrap.style.perspective = perspStr;
    }

    const stepDeg = (isMobile ? 34 : 23) + (isMobile ? 1 : 11) * z;
    const baseZ = (isMobile ? 205 : 330) + (isMobile ? 110 : 205) * z;
    const radiusZ = isMobile ? 420 : 660;
    const hideAngle = (isMobile ? 76 : 102) - (isMobile ? 16 : 42) * z;
    // Match 3D dolly destination scale mathematically to exact crisp zoom `cz` (0.0px pop on hand-off!)
    const perspAt1 = isMobile ? 310 : 270;
    const baseZAt1 = isMobile ? 315 : 535;
    const rCenterTarget = baseZAt1 - perspAt1 * (1 - 1 / cz);
    const centerPull = radiusZ - rCenterTarget;

    const fanElapsed = fanStarted ? (now - fanStartTime) / 1000 : -1;
    if (fanStarted && !fanDone && fanElapsed > 1.35) fanDone = true;

    let closestIdx = 0;
    let closestAbs = Infinity;

    panels.forEach((panel, idx) => {
      let diff = ((idx - offset) % n + n) % n;
      if (diff > n / 2) diff -= n;

      const absDiff = Math.abs(diff);
      if (absDiff < closestAbs) {
        closestAbs = absDiff;
        closestIdx = idx;
      }

      const fullAngle = -diff * stepDeg;
      const isSidePeek = absDiff >= 0.45;
      const isCenterFocus = !isSidePeek && z > 0.35;
      const st = panel._st || (panel._st = {});
      const wInner = panel._wInner || (panel._wInner = panel.querySelector(".w-inner"));
      if (st.side !== isSidePeek) {
        st.side = isSidePeek;
        panel.classList.toggle("is-side-peek", isSidePeek);
        panel.setAttribute("aria-hidden", String(isSidePeek));
      }
      if (st.focus !== isCenterFocus) {
        st.focus = isCenterFocus;
        panel.classList.toggle("is-center-focus", isCenterFocus);
      }
      if (wInner && "inert" in wInner && st.inert !== !isCenterFocus) {
        st.inert = !isCenterFocus;
        wInner.inert = !isCenterFocus;
      }

      const isFreeCenter = freeResize && !isSidePeek;
      if (isFreeCenter) {
        panel.classList.remove("is-crisp-zoom");
        panel.style.setProperty("--cz", String(cz));
        if (!panel.classList.contains("is-free-active")) {
          panel.classList.add("is-free-active");
          panel.style.width = `${freeW}px`;
          panel.style.height = `${freeH}px`;
        }
        panel.style.visibility = "visible";
        panel.style.opacity = "1";
        panel.style.pointerEvents = "auto";
        panel.style.transform = "";
        if (st.flt !== "") { st.flt = ""; panel.style.filter = ""; }
        if (st.slot !== "0") { st.slot = "0"; panel.dataset.slot = "0"; }
        if (st.bc !== "rgba(230, 57, 70, 0.72)") { st.bc = "rgba(230, 57, 70, 0.72)"; panel.style.borderColor = st.bc; }
        return;
      } else if (panel.classList.contains("is-free-active")) {
        panel.classList.remove("is-free-active", "is-resizing");
        panel.style.width = "";
        panel.style.height = "";
      }

      // Settled Zoom 3D center card -> crisp 1:1 native vector zoom (ZERO GPU bitmap blur!)
      const isCrispSettled = fanDone && !freeResize && !isSidePeek && targetZoom === 1 && z >= 0.96 && absDiff < 0.05 && startX === null;
      if (isCrispSettled) {
        panel.classList.add("is-crisp-zoom");
        panel.style.setProperty("--cz", String(cz));
        panel.style.visibility = "visible";
        panel.style.opacity = "1";
        panel.style.pointerEvents = "auto";
        panel.style.transform = "";
        panel.style.zIndex = "55";
        if (st.flt !== "") { st.flt = ""; panel.style.filter = ""; }
        if (st.slot !== "0") { st.slot = "0"; panel.dataset.slot = "0"; }
        if (st.bc !== "rgba(230, 57, 70, 0.72)") { st.bc = "rgba(230, 57, 70, 0.72)"; panel.style.borderColor = st.bc; }
        return;
      } else if (panel.classList.contains("is-crisp-zoom")) {
        panel.classList.remove("is-crisp-zoom");
      }

      if (Math.abs(fullAngle) > hideAngle) {
        if (st.vis !== "hidden") {
          st.vis = "hidden";
          panel.style.visibility = "hidden";
          panel.style.pointerEvents = "none";
        }
        if (st.flt !== "") { st.flt = ""; panel.style.filter = ""; }
      } else if (!fanDone) {
        // Rope pulled straight UP from center: each panel rises cleanly in its OWN column (center -> ±1 -> ±2 -> ±3)!
        const delay = absDiff * 0.105;
        const rawP = fanStarted ? Math.max(0, Math.min(1, (fanElapsed - delay) / 0.58)) : 0;
        const ease = 1 - Math.pow(1 - rawP, 3);
        const yRise = (1 - ease) * 245;
        const nextVis = rawP > 0.01 ? "visible" : "hidden";
        if (st.vis !== nextVis) { st.vis = nextVis; panel.style.visibility = nextVis; }
        panel.style.opacity = String(Math.min(1, rawP * 1.6));
        panel.style.pointerEvents = ease > 0.9 ? "auto" : "none";
        panel.style.transform = `translate3d(-50%, calc(-50% + ${yRise.toFixed(1)}px), ${baseZ.toFixed(1)}px) rotateY(${fullAngle.toFixed(2)}deg) translateZ(-${radiusZ}px)`;
        panel.style.zIndex = String(Math.round(40 - absDiff * 6));
        if (st.flt !== "") { st.flt = ""; panel.style.filter = ""; }
      } else {
        // Continuous Concave Cinema Dolly + Peripheral Chromatic Dispersion ONLY When Zoomed (0 cost on normal scroll!)
        const centerFocus = Math.max(0, 1 - absDiff * 1.35);
        const sideAmount = Math.min(1, absDiff);
        const sign = diff === 0 ? 0 : (diff > 0 ? 1 : -1);

        const rEff = radiusZ
          - centerPull * z * centerFocus
          + (isMobile ? 42 : 28) * z * sideAmount
          + (freeResize ? 150 * sideAmount : 0);
        const xSpread = sign * ((isMobile ? 28 : 35) * z + (freeResize ? 68 : 0)) * sideAmount;

        let dimOpacity = z > 0.01
          ? Math.max(0.46, 1 - Math.max(0, absDiff - 0.3) * 0.28 * z)
          : 1;
        if (freeResize) dimOpacity *= 0.42;

        let nextFilter = "";
        if (z >= 0.02 && absDiff >= 0.45) {
          if (z > 0.55 && !isMobile) {
            nextFilter = diff < 0 ? "url(#lensChromaLeft)" : "url(#lensChromaRight)";
          } else {
            nextFilter = `blur(${(z * (isMobile ? 3.2 : 4.6)).toFixed(1)}px)`;
          }
        }
        if (st.flt !== nextFilter) {
          st.flt = nextFilter;
          panel.style.filter = nextFilter;
        }

        if (st.vis !== "visible") {
          st.vis = "visible";
          panel.style.visibility = "visible";
          panel.style.pointerEvents = "auto";
        }
        panel.style.opacity = dimOpacity.toFixed(3);
        panel.style.transform = `translate3d(calc(-50% + ${xSpread.toFixed(1)}px), -50%, ${baseZ.toFixed(1)}px) rotateY(${fullAngle.toFixed(2)}deg) translateZ(-${rEff.toFixed(1)}px)`;
        panel.style.zIndex = String(Math.round(40 - absDiff * 6));
      }

      const nextSlot = String(Math.round(diff));
      if (st.slot !== nextSlot) { st.slot = nextSlot; panel.dataset.slot = nextSlot; }
      const nextBc = absDiff < 0.45
        ? (z > 0.35 ? "rgba(230, 57, 70, 0.72)" : "rgba(230, 57, 70, 0.58)")
        : "rgba(255, 255, 255, 0.14)";
      if (st.bc !== nextBc) { st.bc = nextBc; panel.style.borderColor = nextBc; }
    });

    lastCenterPanelIdx = closestIdx;
    const logicalIdx = closestIdx % origCount;
    if (logicalIdx !== lastCenterIdx) {
      lastCenterIdx = logicalIdx;
      const activePanel = panels[closestIdx];
      lastCenterWidget = activePanel.dataset.widget || "";
      if (statusIdx) statusIdx.textContent = `0${logicalIdx + 1} / 0${origCount}`;
      if (statusTitle) statusTitle.textContent = (activePanel.dataset.label || "").replace(/^\d+\s*·\s*/, "");
      if (statusTag) statusTag.textContent = activePanel.dataset.tag || "";
      if (hasReels && targetZoom === 1) syncActiveReelMedia(closestIdx, true);
    }
  }

  function step(dir) {
    const base = targetOffset !== null ? Math.round(targetOffset) : Math.round(offset);
    targetOffset = base + dir;
    pauseDriftUntil = performance.now() + (targetZoom === 1 ? 9999999 : 8000);
  }

  function setCameraZoom(active) {
    const next = active ? 1 : 0;
    if (next === targetZoom) return;
    if (!active && freeResize) setFreeResize(false);
    targetZoom = next;
    if (galSection) galSection.classList.toggle("is-camera-zoomed", active);
    if (active) {
      fanDone = true;
      zoomOpenedAt = performance.now();
      zoomSettledScrollY = window.scrollY;
      targetOffset = Math.round(offset);
      pauseDriftUntil = performance.now() + 9999999;
      if (galSection) galSection.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => { if (targetZoom === 1) zoomSettledScrollY = window.scrollY; }, 680);
      if (hasReels) {
        const snapIdx = ((Math.round(offset) % n) + n) % n;
        lastCenterPanelIdx = snapIdx;
        syncActiveReelMedia(snapIdx, true);
      }
    } else {
      if (hasReels) syncActiveReelMedia(-1, false);
      pauseDriftUntil = performance.now() + 3600;
    }
  }

  // Auto-exit 3D Zoom IMMEDIATELY when user scrolls the page (Wheel, Scrollbar, Keyboard, or Vertical Touch!)
  window.addEventListener("wheel", (e) => {
    if (targetZoom === 1 && !freeDrag && !activeDialGauge && !activePayRail && !activeFxBox && !activeMusicWave && !activeMusicDeck && Math.abs(e.deltaY) > 6) {
      setCameraZoom(false);
    }
  }, { passive: true });

  window.addEventListener("scroll", () => {
    if (targetZoom === 1 && performance.now() > zoomOpenedAt + 750 && Math.abs(window.scrollY - zoomSettledScrollY) > 34) {
      setCameraZoom(false);
    }
  }, { passive: true });

  window.addEventListener("touchstart", (e) => {
    if (targetZoom !== 1 || !e.touches.length) return;
    if (e.target.closest("[data-w-dial-drag], [data-w-pay-slide], [data-w-fx-scrub], [data-w-m-scrub], [data-w-m-deck], [data-fr]")) {
      touchScrollStartY = null;
      return;
    }
    touchScrollStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (targetZoom !== 1 || touchScrollStartY === null || !e.touches.length) return;
    if (Math.abs(e.touches[0].clientY - touchScrollStartY) > 28) {
      touchScrollStartY = null;
      setCameraZoom(false);
    }
  }, { passive: true });

  window.addEventListener("touchend", () => { touchScrollStartY = null; }, { passive: true });

  const prevBtn = document.getElementById("curvePrev");
  const nextBtn = document.getElementById("curveNext");
  if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => step(1));
  if (curveZoomBtn) curveZoomBtn.addEventListener("click", () => setCameraZoom(targetZoom === 0));
  if (freeResizeBtn) freeResizeBtn.addEventListener("click", () => { playSwitchClick(1640); setFreeResize(!freeResize); });
  if (reelMuteBtn) {
    reelMuteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      reelsMuted = !reelsMuted;
      reelMuteBtn.textContent = reelsMuted ? "Audio: Off" : "Audio: On";
      reelMuteBtn.setAttribute("aria-pressed", String(!reelsMuted));
      if (hasReels && targetZoom === 1 && lastCenterPanelIdx >= 0) {
        const vid = panels[lastCenterPanelIdx]?.querySelector(".reel-video");
        if (vid) {
          vid.muted = reelsMuted;
          if (vid.paused) vid.play().catch(() => {});
        }
      }
    });
  }
  if (cameraExitBtn) cameraExitBtn.addEventListener("click", () => setCameraZoom(false));
  if (cameraBackdrop) cameraBackdrop.addEventListener("click", () => {
    if (performance.now() < suppressBackdropUntil) return;
    setCameraZoom(false);
  });
  document.addEventListener("keydown", (e) => {
    if (targetZoom !== 1) return;
    const modal = document.getElementById("caseModal");
    if (modal && modal.classList.contains("open")) return;
    if (e.key === "Escape") setCameraZoom(false);
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });

  // Modo Libre Quick Preset Chips (Móvil / Barra / Desktop / Reset)
  const FREE_PRESETS = {
    mobile: [248, 380],
    bar:    [540, 132],
    desk:   [620, 350],
    reset:  [248, 380]
  };
  document.querySelectorAll("[data-free-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.freePreset;
      const dims = FREE_PRESETS[key];
      if (!dims) return;
      playSwitchClick(1560);
      if (!freeResize) setFreeResize(true);
      document.querySelectorAll("[data-free-preset]").forEach((b) => b.classList.toggle("active", b === btn && key !== "reset"));
      syncFreeSize(dims[0], dims[1]);
    });
  });

  // Figma 8-Handle Symmetrical 1:1 Free-Resize Drag Engine (Zoom-Compensated!)
  if (freeFrame) {
    freeFrame.querySelectorAll("[data-fr]").forEach((handle) => {
      handle.addEventListener("pointerdown", (e) => {
        if (!freeResize) return;
        e.stopPropagation();
        e.preventDefault();
        const dir = handle.dataset.fr;
        const sx = dir.includes("e") ? 1 : (dir.includes("w") ? -1 : 0);
        const sy = dir.includes("s") ? 1 : (dir.includes("n") ? -1 : 0);
        freeDrag = { sx, sy, startX: e.clientX, startY: e.clientY, startW: freeW, startH: freeH, cz: getCrispZoom() };
        freeFrame.classList.add("is-resizing");
        const active = gallery.querySelector(".curve-panel.is-free-active");
        if (active) active.classList.add("is-resizing");
        if (handle.setPointerCapture) { try { handle.setPointerCapture(e.pointerId); } catch (_) {} }
        playSwitchClick(1420);
      });
      handle.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        playSwitchClick(1700);
        syncFreeSize(window.innerWidth <= 640 ? 214 : 248, window.innerWidth <= 640 ? 322 : 380);
      });
    });

    window.addEventListener("pointermove", (e) => {
      if (!freeDrag) return;
      const dx = (e.clientX - freeDrag.startX) / (freeDrag.cz || 1);
      const dy = (e.clientY - freeDrag.startY) / (freeDrag.cz || 1);
      syncFreeSize(freeDrag.startW + 2 * freeDrag.sx * dx, freeDrag.startH + 2 * freeDrag.sy * dy);
    });

    window.addEventListener("pointerup", () => {
      if (!freeDrag) return;
      freeDrag = null;
      suppressBackdropUntil = performance.now() + 280;
      freeFrame.classList.remove("is-resizing");
      const active = gallery.querySelector(".curve-panel.is-free-active");
      if (active) active.classList.remove("is-resizing");
    });
  }

  // ---- 7 REAL ARCHETYPE WIDGET CONTROLLERS + REAL WEB AUDIO SYNTH & FOLEY ----
  const MUSIC_TRACKS = [
    {
      title: "Midnight Velvet",
      artist: "Soren Vale",
      meta: "Soren Vale · 76 BPM",
      genre: "chill",
      cover: "assets/album-cover-1.jpg",
      bpm: 76,
      durSec: 80,
      chords: [[293.66, 349.23, 440.0, 523.25], [196.0, 329.63, 392.0, 493.88], [261.63, 329.63, 392.0, 493.88], [220.0, 277.18, 329.63, 392.0]],
      bass: [146.83, 98.0, 130.81, 110.0],
      // Authentic fixed acoustic song silhouette (soft intro -> groove -> chorus crest -> bridge -> final swell -> outro)
      wave: [14,18,24,32,28,44,58,72,62,88,98,82,66,52,40,34,48,68,84,96,90,74,60,78,86,70,54,42,58,64,46,34,26,20,16,12]
    },
    {
      title: "Solar Drift",
      artist: "Elena Vance",
      meta: "Elena Vance · 92 BPM",
      genre: "ambient",
      cover: "assets/album-cover-2.jpg",
      bpm: 92,
      durSec: 72,
      chords: [[349.23, 440.0, 523.25, 659.25], [329.63, 392.0, 493.88, 587.33], [220.0, 261.63, 329.63, 392.0], [261.63, 329.63, 392.0, 523.25]],
      bass: [174.61, 164.81, 110.0, 130.81],
      // Wide breathing ambient horizon contour (long gradual rise -> plateau -> shimmering peak -> calm descent)
      wave: [12,16,22,28,36,46,56,64,70,66,58,62,74,86,94,98,88,78,68,54,44,52,66,80,92,84,72,62,52,44,36,30,24,20,15,12]
    },
    {
      title: "Prism Nocturne",
      artist: "Kaelen Voss",
      meta: "Kaelen Voss · 104 BPM",
      genre: "deep",
      cover: "assets/album-cover-3.jpg",
      bpm: 104,
      durSec: 84,
      chords: [[261.63, 311.13, 392.0, 466.16], [207.65, 261.63, 311.13, 392.0], [174.61, 207.65, 261.63, 311.13], [196.0, 246.94, 293.66, 349.23]],
      bass: [130.81, 103.83, 87.31, 98.0],
      // Deep rhythmic pulse contour (punchy drops separated by crisp minimal valleys)
      wave: [18,34,62,40,26,54,84,96,68,36,24,48,78,94,76,42,22,30,66,92,100,80,46,28,58,86,90,64,38,44,68,52,34,24,18,14]
    }
  ];
  let musicTrack = 0;
  let musicScreen = "player";
  let musicFilter = "all";
  let musicPlaying = false;
  let musicLiked = [false, false, false]; // True per-track favorite state!
  let musicShuffle = false;
  let musicRepeat = "off"; // "off" | "one"
  let musicCoverOnly = false;
  let musicSec = 0;
  let swapInfoTimer = null;

  // Dual Audio Engine: Real <audio> MP3 ready (drop audioUrl on any track!) + Waveform-Synced Dynamic Web Audio Synth
  let audioCtx = null;
  let audioAnalyser = null;
  let audioMaster = null;
  let audioFilter = null;
  let audioStepTimer = null;
  let audioStep = 0;
  let fftBins = null;
  const htmlAudio = typeof Audio !== "undefined" ? new Audio() : null;
  let htmlAudioLoadedIdx = -1;
  if (htmlAudio) {
    htmlAudio.preload = "metadata";
    htmlAudio.addEventListener("ended", () => {
      if (musicRepeat === "one") {
        htmlAudio.currentTime = 0;
        musicSec = 0;
        htmlAudio.play().catch(() => {});
        renderMusicWave();
      } else {
        selectMusicTrack(getNextTrackIdx(1), false);
      }
    });
  }

  function ensureAudio() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    if (!audioCtx) {
      audioCtx = new Ctx();
      audioMaster = audioCtx.createGain();
      audioMaster.gain.value = 0.17;
      audioFilter = audioCtx.createBiquadFilter();
      audioFilter.type = "lowpass";
      audioFilter.frequency.value = 2400;
      audioAnalyser = audioCtx.createAnalyser();
      audioAnalyser.fftSize = 64;
      fftBins = new Uint8Array(audioAnalyser.frequencyBinCount);
      audioMaster.connect(audioFilter);
      audioFilter.connect(audioAnalyser);
      audioAnalyser.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return true;
  }

  function playLikeChime() {
    if (!ensureAudio() || !audioCtx) return;
    const now = audioCtx.currentTime;
    [523.25, 783.99].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.045);
      g.gain.setValueAtTime(0.0001, now + i * 0.045);
      g.gain.linearRampToValueAtTime(0.065, now + i * 0.045 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 0.28);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.32);
    });
  }

  function playSynthStep() {
    if (!audioCtx || !audioMaster || !musicPlaying) return;
    const tr = MUSIC_TRACKS[musicTrack];
    if (tr.audioUrl) return;
    const now = audioCtx.currentTime;
    const beatDur = 60 / tr.bpm;
    const pct = Math.max(0, Math.min(0.999, musicSec / tr.durSec));
    const waveIdx = Math.min(tr.wave.length - 1, Math.floor(pct * tr.wave.length));
    const energy = Math.max(0.18, tr.wave[waveIdx] / 100); // True acoustic energy from the visible waveform bar!
    const sectionShift = pct >= 0.45 && pct <= 0.82 ? 2 : (pct > 0.82 ? 3 : (pct > 0.22 ? 1 : 0));
    const barIdx = (Math.floor(audioStep / 4) + sectionShift) % tr.chords.length;
    const beatInBar = audioStep % 4;

    // Filter opens dynamically on tall chorus peaks & warms softly on quiet valleys!
    if (audioFilter) {
      audioFilter.frequency.setTargetAtTime(980 + energy * 3200, now, 0.06);
    }

    // Warm electric Rhodes chord modulated by waveform energy
    if (beatInBar === 0 || beatInBar === 2) {
      const notes = tr.chords[barIdx];
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = i % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);
        const vel = (beatInBar === 0 ? 0.14 : 0.075) * (0.48 + energy * 0.72);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(vel, now + 0.032);
        g.gain.exponentialRampToValueAtTime(0.0001, now + beatDur * 1.85);
        osc.connect(g);
        g.connect(audioMaster);
        osc.start(now + i * 0.014);
        osc.stop(now + beatDur * 1.95);
      });
    }

    // Melodic upper shimmer arpeggio blooms on energetic waveform peaks (> 55% height)!
    if (energy > 0.55) {
      const notes = tr.chords[barIdx];
      const leadFreq = notes[(audioStep + sectionShift) % notes.length] * 2;
      const lOsc = audioCtx.createOscillator();
      const lg = audioCtx.createGain();
      lOsc.type = "sine";
      lOsc.frequency.setValueAtTime(leadFreq, now);
      lg.gain.setValueAtTime(0.0001, now);
      lg.gain.exponentialRampToValueAtTime(0.055 * energy, now + 0.02);
      lg.gain.exponentialRampToValueAtTime(0.0001, now + beatDur * 0.9);
      lOsc.connect(lg);
      lg.connect(audioMaster);
      lOsc.start(now);
      lOsc.stop(now + beatDur);
    }

    // Warm sub bass pulse on beat 0
    if (beatInBar === 0) {
      const bassOsc = audioCtx.createOscillator();
      const bg = audioCtx.createGain();
      bassOsc.type = "sine";
      bassOsc.frequency.setValueAtTime(tr.bass[barIdx], now);
      bg.gain.setValueAtTime(0.0001, now);
      bg.gain.exponentialRampToValueAtTime(0.24 + energy * 0.14, now + 0.03);
      bg.gain.exponentialRampToValueAtTime(0.0001, now + beatDur * 2.1);
      bassOsc.connect(bg);
      bg.connect(audioMaster);
      bassOsc.start(now);
      bassOsc.stop(now + beatDur * 2.25);
    }

    // Soft muted kick thump (punchier during chorus peaks!)
    if ((beatInBar === 0 || (beatInBar === 2 && energy > 0.36))) {
      const kOsc = audioCtx.createOscillator();
      const kg = audioCtx.createGain();
      kOsc.type = "sine";
      kOsc.frequency.setValueAtTime(118, now);
      kOsc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
      kg.gain.setValueAtTime(0.18 + energy * 0.16, now);
      kg.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      kOsc.connect(kg);
      kg.connect(audioMaster);
      kOsc.start(now);
      kOsc.stop(now + 0.14);
    }

    audioStep += 1;
  }

  function startAudioLoop(immediateSeek = false) {
    const tr = MUSIC_TRACKS[musicTrack];
    if (tr.audioUrl && htmlAudio) {
      if (audioStepTimer) { clearInterval(audioStepTimer); audioStepTimer = null; }
      if (htmlAudioLoadedIdx !== musicTrack) {
        htmlAudio.src = tr.audioUrl;
        htmlAudioLoadedIdx = musicTrack;
      }
      if (immediateSeek || Math.abs(htmlAudio.currentTime - musicSec) > 0.6) {
        try { htmlAudio.currentTime = musicSec; } catch (_) {}
      }
      htmlAudio.play().catch(() => {});
      return;
    }
    if (!ensureAudio()) return;
    if (audioStepTimer) clearInterval(audioStepTimer);
    playSynthStep();
    audioStepTimer = setInterval(playSynthStep, (60 / tr.bpm) * 1000);
  }

  function stopAudioLoop() {
    if (audioStepTimer) { clearInterval(audioStepTimer); audioStepTimer = null; }
    if (htmlAudio && !htmlAudio.paused) htmlAudio.pause();
  }

  function seekMusicTo(pct, opts = {}) {
    const clamped = Math.max(0, Math.min(1, pct));
    const tr = MUSIC_TRACKS[musicTrack];
    musicSec = clamped * tr.durSec;
    audioStep = Math.floor(clamped * 32);
    if (tr.audioUrl && htmlAudio && isFinite(htmlAudio.duration)) {
      try { htmlAudio.currentTime = clamped * htmlAudio.duration; } catch (_) {}
    } else if (musicPlaying && opts.retrigger) {
      startAudioLoop(true);
    }
    renderMusicWave();
  }

  function fmtSec(s) {
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(Math.floor(s % 60)).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  // Live FFT EQ + Time updater for all Music widget instances (carousel + zoomed modal)
  function syncWidgets(widgetType, fn) {
    document.querySelectorAll(`.ui-widget-panel[data-widget="${widgetType}"]`).forEach(fn);
  }

  // ---- SHARED MICRO-FOLEY ENGINE (12ms Tactile Switch, 95Hz Error Thud, Success Chime) ----
  function playSwitchClick(freq = 1480) {
    if (!ensureAudio() || !audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.012);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.085, now + 0.0015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.018);
  }

  function playErrorThud() {
    if (!ensureAudio() || !audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(112, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.16);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  function playSuccessChime() {
    if (!ensureAudio() || !audioCtx) return;
    const now = audioCtx.currentTime;
    [587.33, 880.0, 1174.66].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      g.gain.setValueAtTime(0.0001, now + i * 0.055);
      g.gain.linearRampToValueAtTime(0.06, now + i * 0.055 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.34);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.38);
    });
  }

  // ---- 01 · EDITORIAL 2-SCREEN MUSIC APP (36-Bar True Fixed Song Silhouette: Flat Line on Pause -> Blooms on Play!) ----
  function initMusicWaves() {
    syncWidgets("music", (c) => {
      const w = c.querySelector("[data-m-wave]");
      if (!w || w.childElementCount > 0) return;
      for (let i = 0; i < 36; i += 1) {
        const sp = document.createElement("span");
        sp.style.height = "2px";
        w.appendChild(sp);
      }
    });
  }

  function triggerAnim(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function renderMusicWave(opts = {}) {
    const tr = MUSIC_TRACKS[musicTrack];
    const totalBars = tr.wave.length;
    const pct = Math.max(0, Math.min(1, musicSec / tr.durSec));
    const headIdx = Math.min(totalBars - 1, Math.floor(pct * totalBars));
    const isLiked = Boolean(musicLiked[musicTrack]);

    const nextIdx = (musicTrack + 1) % MUSIC_TRACKS.length;
    const upKey = musicRepeat === "one" ? "Repeating" : (musicShuffle ? "Shuffle" : "Up Next");
    const upVal = musicRepeat === "one" ? `Track · ${musicTrack + 1}` : (musicShuffle ? "Shuffle mix" : MUSIC_TRACKS[nextIdx].title);

    const visibleCount = musicFilter === "all"
      ? MUSIC_TRACKS.length
      : MUSIC_TRACKS.filter((t) => t.genre === musicFilter).length;
    const countTxt = visibleCount === 1 ? `1 track · ${musicFilter}` : `${visibleCount} tracks`;

    if (opts.swap) {
      if (swapInfoTimer) clearTimeout(swapInfoTimer);
      syncWidgets("music", (c) => {
        const info = c.querySelector("[data-m-info]");
        if (info) info.classList.add("is-swap");
      });
      swapInfoTimer = setTimeout(() => {
        const curTr = MUSIC_TRACKS[musicTrack];
        syncWidgets("music", (c) => {
          const info = c.querySelector("[data-m-info]");
          const ttl = c.querySelector("[data-m-title]");
          const ars = c.querySelector("[data-m-artist]");
          if (ttl) ttl.textContent = curTr.title;
          if (ars) ars.textContent = curTr.meta;
          if (info) info.classList.remove("is-swap");
        });
        swapInfoTimer = null;
      }, 110);
    }

    syncWidgets("music", (c) => {
      c.dataset.screen = musicScreen;
      c.dataset.filter = musicFilter;
      c.dataset.playing = String(musicPlaying);
      c.dataset.track = String(musicTrack);
      c.dataset.liked = String(isLiked);
      c.dataset.shuffle = String(musicShuffle);
      c.dataset.repeat = musicRepeat;
      c.dataset.coverOnly = String(musicCoverOnly);

      // Accessible dynamic ARIA states (Spotify / Apple HIG standard)
      c.querySelectorAll(".wm-play").forEach((pb) => {
        pb.setAttribute("aria-label", `${musicPlaying ? "Pause" : "Play"} ${tr.title}`);
      });
      c.querySelectorAll('[data-w-ctrl="m-like"]').forEach((lb) => lb.setAttribute("aria-pressed", String(isLiked)));
      const shBtn = c.querySelector('[data-w-ctrl="m-shuffle"]');
      if (shBtn) shBtn.setAttribute("aria-pressed", String(musicShuffle));
      const rpBtn = c.querySelector('[data-w-ctrl="m-repeat"]');
      if (rpBtn) {
        rpBtn.setAttribute("aria-pressed", String(musicRepeat !== "off"));
        rpBtn.setAttribute("aria-label", musicRepeat === "one" ? "Repeat one" : (musicRepeat === "all" ? "Repeat all" : "Repeat off"));
      }
      const cvBtn = c.querySelector(".wm-cover-btn");
      if (cvBtn) cvBtn.setAttribute("aria-pressed", String(musicCoverOnly));
      const cfView = c.querySelector(".wm-cover-focus");
      if (cfView) cfView.setAttribute("aria-hidden", String(!musicCoverOnly));
      const upK = c.querySelector("[data-m-upk]");
      const upV = c.querySelector("[data-m-upv]");
      if (upK) upK.textContent = upKey;
      if (upV) upV.textContent = upVal;
      const cntEl = c.querySelector("[data-m-count]");
      if (cntEl) cntEl.textContent = countTxt;

      // Sync Cover-Only Ambient View & Adaptive Hairline Edge Progress Bar
      const cfArt = c.querySelector("[data-m-focus-art]");
      const cfTtl = c.querySelector("[data-m-cf-title]");
      const cfArs = c.querySelector("[data-m-cf-artist]");
      if (cfArt && cfArt.getAttribute("src") !== tr.cover) cfArt.setAttribute("src", tr.cover);
      if (cfTtl) cfTtl.textContent = tr.title;
      if (cfArs) cfArs.textContent = tr.meta;
      c.querySelectorAll("[data-m-edge-fill]").forEach((ef) => {
        ef.style.width = `${(pct * 100).toFixed(2)}%`;
      });

      // Cover deck relative positions (-1 left peek, 0 center active, 1 right peek)
      c.querySelectorAll("[data-m-deck]").forEach((card) => {
        const i = Number(card.dataset.mDeck);
        const rel = (i - musicTrack + 3) % 3;
        card.dataset.pos = rel === 0 ? "0" : (rel === 1 ? "1" : "-1");
      });

      // Browse filter pills, albums (dim non-matching!) & track list active state
      c.querySelectorAll('[data-w-ctrl="m-filter"]').forEach((b) => b.classList.toggle("active", b.dataset.val === musicFilter));
      c.querySelectorAll("[data-m-alb]").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.mAlb) === musicTrack);
        b.classList.toggle("is-dimmed", musicFilter !== "all" && b.dataset.genre !== musicFilter);
      });
      c.querySelectorAll("[data-m-row]").forEach((row) => {
        const idx = Number(row.dataset.mRow);
        row.classList.toggle("active", idx === musicTrack);
        row.classList.toggle("is-hidden", musicFilter !== "all" && row.dataset.genre !== musicFilter);
      });

      if (!opts.swap && !swapInfoTimer) {
        const ttl = c.querySelector("[data-m-title]");
        const ars = c.querySelector("[data-m-artist]");
        if (ttl) ttl.textContent = tr.title;
        if (ars) ars.textContent = tr.meta;
      }

      // Sync Browse floating mini-player + ALL timestamps (Now Playing + Cover-Only!)
      const curStr = fmtSec(musicSec);
      const durStr = fmtSec(tr.durSec);
      c.querySelectorAll("[data-m-cur]").forEach((el) => { el.textContent = curStr; });
      c.querySelectorAll("[data-m-dur]").forEach((el) => { el.textContent = durStr; });
      const mart = c.querySelector("[data-m-mini-art]");
      const mttl = c.querySelector("[data-m-mini-title]");
      const mars = c.querySelector("[data-m-mini-artist]");
      if (mart) mart.setAttribute("src", tr.cover);
      if (mttl) mttl.textContent = tr.title;
      if (mars) mars.textContent = tr.artist;

      // Kinetic Micro-Interaction Triggers
      if (opts.pulsePlay) triggerAnim(c.querySelector(".wm-screen-player .wm-play"), "is-pulse");
      if (opts.burstLike) c.querySelectorAll('[data-w-ctrl="m-like"]').forEach((lb) => triggerAnim(lb, "is-burst"));
      if (opts.kickShuf) triggerAnim(shBtn, "is-kick");
      if (opts.spinRep) triggerAnim(rpBtn, "is-spin");
      if (opts.kickStep) triggerAnim(c.querySelector(opts.kickStep < 0 ? ".wm-prev-btn" : ".wm-next-btn"), "is-kick");

      // LIVING ACOUSTIC WAVEFORM: Fixed song contour + smooth playhead breathing synced to real synth phase!
      const beatPhase = musicPlaying ? (musicSec * (tr.bpm / 60) * Math.PI * 2) : 0;
      c.querySelectorAll("[data-m-wave] span").forEach((bar, i) => {
        const dist = Math.abs(i - headIdx);
        bar.classList.toggle("is-past", i < headIdx);
        bar.classList.toggle("is-head", i === headIdx && (musicPlaying || musicSec > 0));
        const localBoost = (musicPlaying && dist <= 3) ? Math.sin(beatPhase - dist * 0.85) * (14 - dist * 3.2) : 0;
        const hPct = Math.max(18, Math.min(100, tr.wave[i] + localBoost));
        bar.style.height = `${hPct.toFixed(1)}%`;
      });
    });
  }

  let musicBag = [];
  function selectMusicTrack(idx, openPlayer = false, kickDir = 0, preservePause = false) {
    const nextIdx = ((idx % MUSIC_TRACKS.length) + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
    const changed = nextIdx !== musicTrack;
    musicTrack = nextIdx;
    if (changed) {
      musicSec = 0;
      audioStep = 0;
    }
    if (!preservePause) musicPlaying = true;
    if (openPlayer) musicScreen = "player";
    if (musicPlaying) startAudioLoop(true);
    renderMusicWave({ swap: changed, pulsePlay: !preservePause, kickStep: kickDir });
  }

  function getNextTrackIdx(dir) {
    if (musicShuffle && dir > 0 && MUSIC_TRACKS.length > 1) {
      musicBag = musicBag.filter((i) => i !== musicTrack && i >= 0 && i < MUSIC_TRACKS.length);
      if (!musicBag.length) {
        musicBag = MUSIC_TRACKS.map((_, i) => i).filter((i) => i !== musicTrack);
        for (let i = musicBag.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [musicBag[i], musicBag[j]] = [musicBag[j], musicBag[i]];
        }
      }
      return musicBag.pop();
    }
    return ((musicTrack + dir) % MUSIC_TRACKS.length + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
  }

  setInterval(() => {
    if (!musicPlaying) return;
    const tr = MUSIC_TRACKS[musicTrack];
    if (tr.audioUrl && htmlAudio && isFinite(htmlAudio.duration) && htmlAudio.duration > 0) {
      musicSec = htmlAudio.currentTime;
      renderMusicWave();
      return;
    }
    if (musicSec + 0.1 >= tr.durSec) {
      if (musicRepeat === "one") {
        musicSec = 0;
        audioStep = 0;
        renderMusicWave();
      } else if (musicRepeat === "all" || musicTrack < MUSIC_TRACKS.length - 1 || musicShuffle) {
        selectMusicTrack(getNextTrackIdx(1), false, 1);
      } else {
        musicSec = 0;
        audioStep = 0;
        musicPlaying = false;
        stopAudioLoop();
        renderMusicWave();
      }
    } else {
      musicSec += 0.1;
      renderMusicWave();
    }
  }, 100);

  // ---- 02 · SWISS VERIFICATION CARD & PASSKEY HUD (R2-B) ----
  let authMode = "passkey";
  let authBio = "idle"; // idle | scanning
  let authOtp = "";
  let authOtpFocus = false;
  let authOtpErr = false;
  let authEmail = "marvic@studio.com";
  let authPass = "";
  let authShowPass = false;
  let authTrusted = true;
  let authState = "form"; // form | loading | ok
  let authMethod = "Passkey · Face ID";
  let authProto = "WebAuthn · ES256";
  let authHash = "SHA-256 · 8F4A…29C";
  let authMsg = "";
  let authMsgKind = "error"; // error | info
  let authErr = "";
  let authOtpExpSec = 30; // 30s live RFC 6238 TOTP window
  let authSessionSec = 0;
  let authTimers = [];

  function clearAuthTimers() {
    authTimers.forEach((id) => clearTimeout(id));
    authTimers = [];
  }

  function scheduleAuthTimer(fn, ms) {
    const id = setTimeout(() => {
      authTimers = authTimers.filter((t) => t !== id);
      fn();
    }, ms);
    authTimers.push(id);
    return id;
  }

  function triggerAuthShake() {
    syncWidgets("auth", (card) => {
      const wrap = card.querySelector("[data-auth-shake]");
      if (!wrap) return;
      wrap.classList.remove("is-shake");
      void wrap.offsetWidth;
      wrap.classList.add("is-shake");
    });
  }

  function validateAuthOtp() {
    if (authOtp.length < 6) return;
    if (authOtp === "482910") {
      authOtpErr = false;
      authMsg = "";
      authMethod = "Código OTP · TOTP";
      authProto = "RFC 6238 · SHA-256";
      authHash = "TOTP-6 · 482…910";
      authSessionSec = 0;
      authState = "ok";
      authBio = "idle";
      playSuccessChime();
      renderAuth();
    } else {
      authOtpErr = true;
      authMsg = "Código incorrecto · Prueba 482 910";
      authMsgKind = "error";
      playErrorThud();
      renderAuth();
      triggerAuthShake();
    }
  }

  function submitAuthPassword() {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authEmail.trim());
    if (!emailOk || authPass.length < 8) {
      authErr = !emailOk
        ? "Ingresa un correo corporativo válido"
        : "La clave requiere mínimo 8 caracteres";
      playErrorThud();
      renderAuth();
      triggerAuthShake();
      return;
    }
    clearAuthTimers();
    authErr = "";
    authState = "loading";
    playSwitchClick(1520);
    renderAuth();
    scheduleAuthTimer(() => {
      authMethod = "Contraseña · Argon2";
      authProto = "TLS 1.3 · SRP-6a";
      authHash = "SHA-256 · 3C9E…71B";
      authSessionSec = 0;
      authState = "ok";
      playSuccessChime();
      renderAuth();
    }, 520);
  }

  function renderAuth(sourceInput = null) {
    const emailClean = authEmail.trim() || "marvic@studio.com";
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean);
    const rLen = authPass.length >= 8;
    const rUp = /[A-Z]/.test(authPass);
    const rNum = /[0-9]/.test(authPass);
    const rSym = /[^A-Za-z0-9]/.test(authPass);
    const lvl = (rLen ? 1 : 0) + (rUp ? 1 : 0) + (rNum ? 1 : 0) + (rSym ? 1 : 0);
    const strLabels = ["0/4 · Mín. 8+", "1/4 · Débil", "2/4 · Media", "3/4 · Buena", "4/4 · Fuerte"];
    const backupLvl = authPass.length > 0 ? Math.max(1, lvl) : 4;
    const backupText = authPass.length > 0 ? strLabels[lvl].replace(" · ", " · ") : "Fuerte · 4/4";
    const expTxt = `Expira ${fmtSec(authOtpExpSec)}`;
    const sesTxt = fmtSec(authSessionSec);

    syncWidgets("auth", (card) => {
      card.dataset.mode = authMode;
      card.dataset.bio = authBio;
      card.dataset.state = authState;
      card.dataset.trusted = String(authTrusted);
      card.dataset.showpass = String(authShowPass);

      card.querySelectorAll('[data-w-ctrl="auth-mode"]').forEach((b) => {
        const isAct = b.dataset.val === authMode;
        b.classList.toggle("active", isAct);
        if (b.getAttribute("role") === "tab") b.setAttribute("aria-selected", String(isAct));
      });

      const sub = card.querySelector("[data-auth-sub]");
      if (sub) {
        if (authState === "ok") sub.textContent = "Sesión verificada";
        else if (authBio === "scanning") sub.textContent = "Escaneando Face ID…";
        else sub.textContent = emailClean;
      }

      const pkT = card.querySelector("[data-auth-pk-title]");
      const pkS = card.querySelector("[data-auth-pk-sub]");
      const pkA = card.querySelector("[data-auth-pk-arrow]");
      if (pkT) pkT.textContent = authBio === "scanning" ? "Verificando Touch ID…" : "Touch ID / Passkey";
      if (pkS) pkS.textContent = authBio === "scanning" ? "Toca o pulsa Esc para cancelar" : "iCloud Keychain · Un toque";
      if (pkA) pkA.textContent = authBio === "scanning" ? "×" : "→";

      const vLbl = card.querySelector("[data-auth-vault-lbl]");
      if (vLbl) {
        if (authState === "ok") vLbl.textContent = "Identidad verificada";
        else if (authBio === "scanning") vLbl.textContent = "Verificando…";
        else vLbl.textContent = "Passkey lista";
      }

      const otpInp = card.querySelector('[data-w-input="otp"]');
      if (otpInp && otpInp !== sourceInput && otpInp.value !== authOtp) otpInp.value = authOtp;
      const otpBox = card.querySelector("[data-auth-otp-box]");
      if (otpBox) {
        otpBox.classList.toggle("is-error", authOtpErr);
        otpBox.classList.toggle("is-valid", authState === "ok" && authOtp === "482910");
      }
      const activeIdx = Math.min(authOtp.length, 5);
      card.querySelectorAll("[data-auth-otp] .wa-otp-cell").forEach((cell, i) => {
        const ch = authOtp[i] || "";
        cell.textContent = ch;
        cell.classList.toggle("filled", Boolean(ch));
        cell.classList.toggle("is-active", authOtpFocus && authState !== "ok" && i === activeIdx);
      });

      const expEl = card.querySelector("[data-auth-exp]");
      if (expEl) expEl.textContent = expTxt;

      const msgEl = card.querySelector("[data-auth-msg]");
      if (msgEl) {
        msgEl.textContent = authMsg;
        msgEl.classList.toggle("is-show", Boolean(authMsg));
        msgEl.classList.toggle("is-info", authMsgKind === "info");
      }

      const trustBtn = card.querySelector('[data-w-ctrl="auth-trust"]');
      if (trustBtn) trustBtn.setAttribute("aria-checked", String(authTrusted));

      const confirmBtn = card.querySelector("[data-auth-confirm-lbl]");
      if (confirmBtn) {
        confirmBtn.textContent = authBio === "scanning"
          ? "Cancelar"
          : (authOtp.length === 6 ? "Validar OTP →" : "Confirmar →");
      }

      const pwBtn = card.querySelector("[data-auth-pw-cta]");
      if (pwBtn) pwBtn.textContent = authState === "loading" ? "Verificando…" : "Entrar →";

      const barCta = card.querySelector("[data-auth-bar-cta]");
      if (barCta) {
        barCta.textContent = authState === "ok"
          ? "Activa ✓"
          : (authBio === "scanning" ? "Cancelar" : "Verificar →");
      }
      const islCta = card.querySelector("[data-auth-island-cta]");
      if (islCta) islCta.textContent = authState === "ok" ? "✓" : (authBio === "scanning" ? "×" : "→");

      const em = card.querySelector('[data-w-input="email"]');
      const pw = card.querySelector('[data-w-input="pass"]');
      if (em && em !== sourceInput && em.value !== authEmail) em.value = authEmail;
      if (pw) {
        if (pw !== sourceInput && pw.value !== authPass) pw.value = authPass;
        pw.type = authShowPass ? "text" : "password";
      }
      const eyeBtn = card.querySelector('[data-w-ctrl="auth-eye"]');
      if (eyeBtn) {
        eyeBtn.setAttribute("aria-pressed", String(authShowPass));
        eyeBtn.setAttribute("aria-label", authShowPass ? "Ocultar contraseña" : "Mostrar contraseña");
      }
      const ec = card.querySelector("[data-auth-echeck]");
      if (ec) ec.classList.toggle("valid", emailOk);
      const bars = card.querySelector("[data-auth-bars]");
      if (bars) bars.dataset.lvl = String(lvl);
      const strTxt = card.querySelector("[data-auth-str-txt]");
      if (strTxt) strTxt.textContent = strLabels[lvl];
      const mapR = { len: rLen, up: rUp, num: rNum, sym: rSym };
      Object.entries(mapR).forEach(([k, ok]) => {
        const el = card.querySelector(`[data-rule="${k}"]`);
        if (el) el.classList.toggle("met", ok);
      });
      const errEl = card.querySelector("[data-auth-err]");
      if (errEl) errEl.textContent = authErr;

      // Live Cryptographic Session Certificate Sync (Full Screen on ok + Live Split Right Pane)
      const cBadge = card.querySelector("[data-auth-cert-badge]");
      const cTitle = card.querySelector("[data-auth-cert-title]");
      const cSub = card.querySelector("[data-auth-cert-sub]");
      const cWho = card.querySelector("[data-auth-cert-who]");
      const cMeth = card.querySelector("[data-auth-cert-method]");
      const cProto = card.querySelector("[data-auth-cert-proto]");
      const cDev = card.querySelector("[data-auth-cert-dev]");
      const cHash = card.querySelector("[data-auth-cert-hash]");
      const cBkp = card.querySelector("[data-auth-cert-backup]");
      const cBars = card.querySelector("[data-auth-cert-bars]");
      const cCta = card.querySelector("[data-auth-cert-cta]");

      if (cBadge) {
        cBadge.textContent = authState === "ok"
          ? "SESIÓN ACTIVA"
          : (authBio === "scanning" || authState === "loading" ? "VERIFICANDO" : "LISTA");
      }
      if (cTitle) {
        cTitle.textContent = authState === "ok"
          ? "Identidad verificada"
          : "Certificado de sesión";
      }
      if (cSub) {
        cSub.textContent = authState === "ok"
          ? (authTrusted ? "Credencial validada · 30 días" : "Credencial criptográfica validada")
          : `${authProto} · Lista para firmar`;
      }
      if (cWho) cWho.textContent = emailClean;
      if (cMeth) cMeth.textContent = authState === "ok" ? authMethod : (authMode === "password" ? "Contraseña · TLS" : "Passkey · Touch ID");
      if (cProto) cProto.textContent = authProto;
      if (cDev) cDev.textContent = authState === "ok" ? `MacBook Pro · ${sesTxt}` : "MacBook Pro · Listo";
      if (cHash) cHash.textContent = authHash;
      if (cBkp) cBkp.textContent = backupText;
      if (cBars) cBars.dataset.lvl = String(backupLvl);
      if (cCta) cCta.textContent = authState === "ok" ? "Cerrar sesión" : "Confirmar →";
    });
  }

  // Live 1s TOTP Expiry & Verified Session Uptime Ticker
  setInterval(() => {
    authOtpExpSec = authOtpExpSec > 1 ? authOtpExpSec - 1 : 30;
    if (authState === "ok") authSessionSec += 1;
    syncWidgets("auth", (card) => {
      const expEl = card.querySelector("[data-auth-exp]");
      if (expEl) expEl.textContent = `Expira ${fmtSec(authOtpExpSec)}`;
      if (authState === "ok") {
        const cDev = card.querySelector("[data-auth-cert-dev]");
        if (cDev) cDev.textContent = `MacBook Pro · ${fmtSec(authSessionSec)}`;
      }
    });
  }, 1000);

  // ---- 05 · BOOKING + STAY PASS (R2 Warm Sand · Real Photos · 0-CLS Warm Skeleton · Perforated Pass) ----
  const BK_PHOTOS = [
    { src: "assets/villa-coral-1.jpg", label: "Terraza Mar · Cap Cana" },
    { src: "assets/proj-hotel-1.jpg",  label: "Suite King · Cap Cana" },
    { src: "assets/proj-hotel-3.jpg",  label: "Vista Jardín · Cap Cana" }
  ];
  let bkScreen = "listing"; // listing | pass
  let bkLoading = false;
  let bkPhoto = 0;
  let bkLiked = false;
  let bkNights = 2;
  let bkGuests = 2;
  let bkBooked = false;
  let bkNfc = false;
  let bkTimer = null;

  function renderBooking() {
    const subtotal = bkNights * (185 + Math.max(0, bkGuests - 2) * 25);
    const total = Math.round(subtotal * 1.12);
    const checkoutDay = 14 + bkNights;
    const photoObj = BK_PHOTOS[bkPhoto] || BK_PHOTOS[0];

    syncWidgets("booking", (card) => {
      card.dataset.screen = bkScreen;
      card.dataset.loading = String(bkLoading);
      card.dataset.photo = String(bkPhoto);
      card.dataset.liked = String(bkLiked);
      card.dataset.nights = String(bkNights);
      card.dataset.guests = String(bkGuests);
      card.dataset.booked = String(bkBooked);
      card.dataset.nfc = String(bkNfc);

      card.querySelectorAll('[data-w-ctrl="bk-nights"]').forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.val) === bkNights);
      });
      card.querySelectorAll("[data-bk-pdots] i").forEach((d, i) => d.classList.toggle("active", i === bkPhoto));
      const img = card.querySelector("[data-bk-img]");
      if (img && !img.getAttribute("src").endsWith(photoObj.src)) img.setAttribute("src", photoObj.src);
      const heart = card.querySelector('[data-w-ctrl="bk-like"]');
      if (heart) heart.setAttribute("aria-pressed", String(bkLiked));
      const pl = card.querySelector("[data-bk-plabel]");
      const tx = card.querySelector("[data-bk-tax]");
      const isub = card.querySelector("[data-bk-isub]");
      const gv = card.querySelector("[data-bk-gval]");
      const t = card.querySelector("[data-bk-total]");
      const cta = card.querySelector("[data-bk-cta]");
      const stamp = card.querySelector("[data-bk-stamp]");
      const acc = card.querySelector("[data-bk-access]");
      const co = card.querySelector("[data-bk-checkout]");
      const pg = card.querySelector("[data-bk-pg]");
      const pt = card.querySelector("[data-bk-ptot]");
      const nfcBtn = card.querySelector('[data-w-ctrl="bk-nfc"]');
      const nfcLbl = card.querySelector("[data-bk-nfc-lbl]");

      if (pl) pl.textContent = photoObj.label;
      if (tx) tx.textContent = `14–${checkoutDay} Nov · Incl. 12% imp.`;
      if (isub) isub.textContent = `$${total} · ${bkNights}n`;
      if (gv) gv.textContent = String(bkGuests);
      if (t) t.textContent = `$${total}`;
      if (cta) cta.textContent = bkBooked ? "✓ Ver pase" : "Reservar";
      if (stamp) stamp.textContent = bkBooked ? "CONFIRMADO" : "VISTA PREVIA";
      if (acc) acc.textContent = bkBooked ? "Puerta 4B · Wi-Fi Coral" : "Incluido al confirmar";
      if (co) co.textContent = `${checkoutDay} NOV`;
      if (pg) pg.textContent = String(bkGuests);
      if (pt) pt.textContent = `$${total}`;
      if (nfcBtn) nfcBtn.setAttribute("aria-pressed", String(bkNfc));
      if (nfcLbl) nfcLbl.textContent = bkBooked ? (bkNfc ? "NFC activa · Puerta 4B" : "Llave digital · Lista") : "Disponible al reservar";
    });
  }

  // ---- 06 · GRÁFICA SCRUB & FX (R2 Swiss Porcelain Light · Fritsch-Carlson Spline · Dynamic 1:1 ViewBox · Optical Blur) ----
  const FX_RATES = {
    USD: { sym: "$", mul: 1,    code: "USD", name: "Treasury",   pair: "EUR", pairRate: 0.92,   icoCls: "is-dark" },
    EUR: { sym: "€", mul: 0.92, code: "EUR", name: "SEPA Pro",   pair: "USD", pairRate: 1.087,  icoCls: "is-em"   },
    GBP: { sym: "£", mul: 0.79, code: "GBP", name: "Faster Pay", pair: "USD", pairRate: 1.2658, icoCls: "is-sl"   }
  };
  const FX_CUR_LIST = ["USD", "EUR", "GBP"];
  const FX_SERIES = {
    "1D": {
      tag: "Hoy · 1D",
      labels: [
        "09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30",
        "14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00","HOY · 18:30"
      ],
      // Authentic bearish crimson intraday dip (-0.84% at close, -1.08% at 15:00!)
      factors: [
        1.0085, 1.0094, 1.0108, 1.0096, 1.0072, 1.0079, 1.0054, 1.0041, 1.0028, 1.0033,
        1.0008, 0.9994, 0.9976, 0.9985, 0.9992, 0.9989, 0.9996, 0.9993, 0.9998, 1.0000
      ]
    },
    "1W": {
      tag: "7D",
      labels: [
        "19 Nov","20 Nov","20 Nov","21 Nov","21 Nov","22 Nov","22 Nov","22 Nov","23 Nov","23 Nov",
        "23 Nov","24 Nov","24 Nov","24 Nov","25 Nov","25 Nov","25 Nov","26 Nov","26 Nov","HOY · 14:30"
      ],
      factors: [
        0.9819, 0.9834, 0.9822, 0.9851, 0.9866, 0.9849, 0.9878, 0.9894, 0.9885, 0.9912,
        0.9906, 0.9934, 0.9949, 0.9938, 0.9961, 0.9975, 0.9968, 0.9988, 0.9994, 1.0000
      ]
    },
    "1M": {
      tag: "1M",
      labels: [
        "01 Nov","02 Nov","04 Nov","05 Nov","07 Nov","08 Nov","10 Nov","11 Nov","13 Nov","14 Nov",
        "16 Nov","17 Nov","19 Nov","20 Nov","21 Nov","22 Nov","23 Nov","24 Nov","25 Nov","26 Nov · 14:30"
      ],
      // Exact R2 sync: 19 Nov = 0.9760 ($55,120.40), Close = $56,475.80 (+4.67% vs 01 Nov!)
      factors: [
        0.9554, 0.9582, 0.9618, 0.9602, 0.9636, 0.9624, 0.9665, 0.9698, 0.9682, 0.9724,
        0.9756, 0.9739, 0.9760, 0.9812, 0.9845, 0.9832, 0.9894, 0.9938, 0.9964, 1.0000
      ]
    },
    "1Y": {
      tag: "1A",
      labels: [
        "Dic 25","Ene","Ene","Feb","Mar","Mar","Abr","May","May","Jun",
        "Jul","Jul","Ago","Sep","Sep","Oct","Oct","Nov","Nov","HOY · 14:30"
      ],
      factors: [
        0.8445, 0.8560, 0.8510, 0.8690, 0.8820, 0.8760, 0.8950, 0.9080, 0.9010, 0.9190,
        0.9310, 0.9270, 0.9460, 0.9590, 0.9540, 0.9720, 0.9810, 0.9890, 0.9950, 1.0000
      ]
    }
  };
  const FX_BASE_USD = 56475.80;
  let fxScreen = "chart"; // chart | convert
  let fxCur = "USD";
  let fxTf = "1M";
  let fxHidden = false;
  let fxScrubIdx = -1;
  let fxConvFrom = "USD";
  let fxConvTo = "EUR";
  let fxConvAmt = 10000;

  function fmtMoneyParts(sym, num) {
    const fixed = Math.abs(num).toFixed(2);
    const [whole, dec] = fixed.split(".");
    const withComma = Number(whole).toLocaleString("en-US");
    return { intPart: `${sym}${withComma}`, decPart: `.${dec}`, full: `${sym}${withComma}.${dec}` };
  }

  // Smooth Fritsch-Carlson Monotone Cubic Spline (Zero overshoot, true financial curve!)
  function buildSplinePath(pts) {
    if (!pts.length) return "";
    if (pts.length === 1) return `M${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
    const n = pts.length;
    const dx = [];
    const dy = [];
    const sl = [];
    for (let i = 0; i < n - 1; i += 1) {
      dx.push(pts[i + 1].x - pts[i].x);
      dy.push(pts[i + 1].y - pts[i].y);
      sl.push(dy[i] / (dx[i] || 1));
    }
    const m = [sl[0]];
    for (let i = 1; i < n - 1; i += 1) {
      if (sl[i - 1] * sl[i] <= 0) m.push(0);
      else m.push((sl[i - 1] + sl[i]) * 0.5);
    }
    m.push(sl[n - 2]);
    // Full Fritsch-Carlson overshoot clamping (α² + β² <= 9)
    for (let i = 0; i < n - 1; i += 1) {
      if (Math.abs(sl[i]) < 1e-9) {
        m[i] = 0;
        m[i + 1] = 0;
      } else {
        const a = m[i] / sl[i];
        const b = m[i + 1] / sl[i];
        const s = a * a + b * b;
        if (s > 9) {
          const tau = 3 / Math.sqrt(s);
          m[i] = tau * a * sl[i];
          m[i + 1] = tau * b * sl[i];
        }
      }
    }
    let d = `M${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
    for (let i = 0; i < n - 1; i += 1) {
      const h = dx[i] / 3;
      const c1x = pts[i].x + h;
      const c1y = pts[i].y + m[i] * h;
      const c2x = pts[i + 1].x - h;
      const c2y = pts[i + 1].y - m[i + 1] * h;
      d += ` C${c1x.toFixed(2)} ${c1y.toFixed(2)} ${c2x.toFixed(2)} ${c2y.toFixed(2)} ${pts[i + 1].x.toFixed(2)} ${pts[i + 1].y.toFixed(2)}`;
    }
    return d;
  }

  function renderFX() {
    const d = FX_RATES[fxCur] || FX_RATES.USD;
    const ser = FX_SERIES[fxTf] || FX_SERIES["1M"];
    const pts = ser.factors;
    const activeIdx = fxScrubIdx >= 0 ? Math.min(pts.length - 1, fxScrubIdx) : pts.length - 1;
    const factor = pts[activeIdx];
    const startVal = FX_BASE_USD * d.mul * pts[0];
    const curVal = FX_BASE_USD * d.mul * factor;
    const diffVal = curVal - startVal;
    const pctChange = ((factor / pts[0]) - 1) * 100;
    const isNeg = pctChange < 0;
    const money = fmtMoneyParts(d.sym, curVal);
    const diffParts = fmtMoneyParts(d.sym, Math.abs(diffVal));
    const signPct = pctChange >= 0 ? `+${pctChange.toFixed(2)}%` : `−${Math.abs(pctChange).toFixed(2)}%`;
    const arrow = isNeg ? "↘" : "↗";
    const deltaShort = `${arrow} ${signPct}`;
    const diffSignStr = diffVal >= 0 ? `+${diffParts.full}` : `−${diffParts.full}`;
    const deltaFull = fxHidden
      ? `${arrow} ${signPct} · ${ser.tag}`
      : `${arrow} ${signPct} · ${diffSignStr}`;
    const tsText = fxHidden
      ? "Saldo protegido · Toca para revelar"
      : (fxScrubIdx >= 0 ? `${ser.labels[activeIdx].toUpperCase()} · SCRUB` : `${ser.labels[activeIdx].toUpperCase()}`);
    const rateFooter = `1 ${d.code} = ${d.pairRate.toFixed(2)} ${d.pair}`;

    // Converter calculations (USD pivot)
    const fObj = FX_RATES[fxConvFrom] || FX_RATES.USD;
    const tObj = FX_RATES[fxConvTo] || FX_RATES.EUR;
    const crossRate = tObj.mul / fObj.mul;
    const convOut = fxConvAmt * crossRate;
    const fromMoney = fmtMoneyParts(fObj.sym, fxConvAmt);
    const toMoney = fmtMoneyParts(tObj.sym, convOut);
    const convRateTxt = `1 ${fObj.code} = ${crossRate.toFixed(4)} ${tObj.code} · Interbancario`;
    const strokeCol = isNeg ? "#B91C1C" : "#047857";
    const fillUrl = isNeg ? "url(#wfxGradNeg)" : "url(#wfxGradPos)";

    syncWidgets("fx", (card) => {
      card.dataset.screen = fxScreen;
      card.dataset.cur = fxCur;
      card.dataset.tf = fxTf;
      card.dataset.hidden = String(fxHidden);
      card.dataset.neg = String(isNeg);
      card.dataset.scrubbing = String(fxScrubIdx >= 0);

      card.querySelectorAll('[data-w-ctrl="fx"]').forEach((b) => b.classList.toggle("active", b.dataset.val === fxCur));
      card.querySelectorAll('[data-w-ctrl="fx-tf"]').forEach((b) => b.classList.toggle("active", b.dataset.val === fxTf));
      card.querySelectorAll('[data-w-ctrl="fx-amt"]').forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.val) === fxConvAmt);
        const kVal = Math.round(Number(b.dataset.val) / 1000);
        if (kVal > 0) b.textContent = `${fObj.sym}${kVal}k`;
      });
      card.querySelectorAll('[data-w-ctrl="fx-hide"]').forEach((b) => b.setAttribute("aria-pressed", String(fxHidden)));

      const q = (sel) => card.querySelector(sel);
      if (q("[data-fx-cur-lbl]")) q("[data-fx-cur-lbl]").textContent = d.code;
      if (q("[data-fx-bar-cur]")) q("[data-fx-bar-cur]").textContent = d.code;
      if (q("[data-fx-ts]"))      q("[data-fx-ts]").textContent = tsText;
      if (q("[data-fx-int]"))     q("[data-fx-int]").textContent = money.intPart;
      if (q("[data-fx-cents]"))   q("[data-fx-cents]").textContent = money.decPart;
      if (q("[data-fx-delta]")) {
        const compactW = card.clientWidth <= 454 && card.clientHeight <= 195;
        const squareW = card.clientWidth <= 459 && card.clientHeight >= 196 && card.clientHeight <= 295;
        q("[data-fx-delta]").textContent = (compactW || squareW) ? deltaShort : deltaFull;
      }
      if (q("[data-fx-rate]"))      q("[data-fx-rate]").textContent = rateFooter;
      if (q("[data-fx-edge-fill]")) q("[data-fx-edge-fill]").style.width = `${Math.max(14, Math.round(((activeIdx + 1) / pts.length) * 100))}%`;

      // Screen 2 Converter bindings
      if (q("[data-fx-from-sym]"))  { q("[data-fx-from-sym]").textContent = fObj.sym; q("[data-fx-from-sym]").className = `wfx-ccy-ico ${fObj.icoCls}`; }
      if (q("[data-fx-from-code]")) q("[data-fx-from-code]").textContent = fObj.code;
      if (q("[data-fx-from-val]"))  q("[data-fx-from-val]").textContent = fromMoney.full;
      if (q("[data-fx-to-sym]"))    { q("[data-fx-to-sym]").textContent = tObj.sym; q("[data-fx-to-sym]").className = `wfx-ccy-ico ${tObj.icoCls}`; }
      if (q("[data-fx-to-code]"))   q("[data-fx-to-code]").textContent = tObj.code;
      if (q("[data-fx-to-val]"))    q("[data-fx-to-val]").textContent = toMoney.full;
      if (q("[data-fx-conv-rate]")) q("[data-fx-conv-rate]").textContent = convRateTxt;

      // Dynamic 1:1 SVG ViewBox matching real box pixel dimensions (ZERO oval dot distortion!)
      const box = q("[data-w-fx-scrub]");
      const svg = q("[data-fx-svg]");
      if (box && svg) {
        const bw = Math.max(44, Math.round(box.clientWidth || 200));
        const bh = Math.max(28, Math.round(box.clientHeight || 96));
        svg.setAttribute("viewBox", `0 0 ${bw} ${bh}`);
        const isTiny = bh < 62;
        const padX = isTiny ? 5 : 8;
        const padTop = isTiny ? 6 : 26;
        const padBot = isTiny ? 6 : 10;
        const usableW = Math.max(10, bw - padX * 2);
        const usableH = Math.max(10, bh - padTop - padBot);

        const minF = Math.min(...pts);
        const maxF = Math.max(...pts);
        const span = Math.max(0.002, maxF - minF);
        const coords = pts.map((f, i) => ({
          x: padX + (i / (pts.length - 1)) * usableW,
          y: padTop + (1 - (f - minF) / span) * usableH
        }));

        const fullD = buildSplinePath(coords);
        const pastPts = coords.slice(0, activeIdx + 1);
        const pastD = buildSplinePath(pastPts);
        const baseY = (bh - padBot + 2).toFixed(1);
        const areaD = pastPts.length > 1
          ? `${pastD} L${pastPts[pastPts.length - 1].x.toFixed(2)} ${baseY} L${pastPts[0].x.toFixed(2)} ${baseY} Z`
          : "";
        const pt = coords[activeIdx];
        const minValFmt = fmtMoneyParts(d.sym, FX_BASE_USD * d.mul * minF).full;
        const maxValFmt = fmtMoneyParts(d.sym, FX_BASE_USD * d.mul * maxF).full;
        if (q("[data-fx-bmax]") && !isTiny) q("[data-fx-bmax]").textContent = fxHidden ? "••••" : maxValFmt;
        if (q("[data-fx-bmin]") && !isTiny) q("[data-fx-bmin]").textContent = fxHidden ? "••••" : minValFmt;

        const baseLn = q("[data-fx-base]");
        if (baseLn) {
          const y0 = coords[0].y.toFixed(1);
          baseLn.setAttribute("x1", String(padX));
          baseLn.setAttribute("x2", String(bw - padX));
          baseLn.setAttribute("y1", y0);
          baseLn.setAttribute("y2", y0);
        }
        const clipRect = q("[data-fx-clip-rect]");
        if (clipRect) {
          clipRect.setAttribute("width", pt.x.toFixed(2));
          clipRect.setAttribute("height", String(bh));
        }
        const areaEl = q("[data-fx-area]");
        const gradId = isNeg ? "wfxGradNeg" : "wfxGradPos";
        const svgDefsGrad = svg.querySelector(`[id^="${gradId}"]`);
        const activeFillUrl = svgDefsGrad ? `url(#${svgDefsGrad.id})` : fillUrl;
        if (areaEl) { areaEl.setAttribute("d", areaD); areaEl.setAttribute("fill", activeFillUrl); }
        const pastEl = q("[data-fx-line-past]");
        if (pastEl) { pastEl.setAttribute("d", fullD); pastEl.setAttribute("stroke", strokeCol); pastEl.setAttribute("stroke-width", isTiny ? "1.7" : "2.1"); }
        const restEl = q("[data-fx-line-rest]");
        if (restEl) { restEl.setAttribute("d", fullD); restEl.setAttribute("stroke-width", isTiny ? "1.4" : "1.8"); }
        const cv = q("[data-fx-cross-v]");
        if (cv) {
          cv.setAttribute("x1", pt.x.toFixed(1));
          cv.setAttribute("x2", pt.x.toFixed(1));
          cv.setAttribute("y1", String(padTop - 4));
          cv.setAttribute("y2", String(bh - padBot + 2));
          cv.setAttribute("opacity", fxScrubIdx >= 0 && !isTiny ? "1" : "0");
        }
        const ch = q("[data-fx-cross-h]");
        if (ch) {
          ch.setAttribute("x1", String(padX));
          ch.setAttribute("x2", String(bw - padX));
          ch.setAttribute("y1", pt.y.toFixed(1));
          ch.setAttribute("y2", pt.y.toFixed(1));
          ch.setAttribute("opacity", fxScrubIdx >= 0 && !isTiny ? "1" : "0");
        }
        const ring = q("[data-fx-ring]");
        if (ring) {
          ring.setAttribute("cx", pt.x.toFixed(1));
          ring.setAttribute("cy", pt.y.toFixed(1));
          ring.setAttribute("r", isTiny ? "3.8" : "6.2");
          ring.setAttribute("opacity", isTiny ? "0.6" : "1");
        }
        const dot = q("[data-fx-dot]");
        if (dot) {
          dot.setAttribute("cx", pt.x.toFixed(1));
          dot.setAttribute("cy", pt.y.toFixed(1));
          dot.setAttribute("r", isTiny ? "2.4" : "4");
          dot.setAttribute("stroke-width", isTiny ? "1.4" : "2.2");
          dot.setAttribute("fill", strokeCol);
        }

        // Clamped floating two-tone dark tooltip (Privacy-safe!)
        const tip = q("[data-fx-tip]");
        if (tip && !isTiny) {
          const tv = q("[data-fx-tip-val]");
          const td = q("[data-fx-tip-dt]");
          if (tv) tv.textContent = fxHidden ? signPct : money.full;
          if (td) td.textContent = ` · ${ser.labels[activeIdx].replace(" · 14:30", "").replace("HOY · ", "")}`;
          const pctX = Math.max(26, Math.min(74, (pt.x / bw) * 100));
          tip.style.left = `${pctX.toFixed(1)}%`;
        }
      }
    });
  }

  // Observe container resize so dynamic 1:1 SVG viewBox ALWAYS stays crisp across all 8 Modo Libre sizes!
  if (typeof ResizeObserver !== "undefined") {
    const fxRO = new ResizeObserver(() => renderFX());
    gallery.querySelectorAll(".w-fintech-light [data-w-fx-scrub]").forEach((el) => fxRO.observe(el));
  }

  // ---- 04 · SMART CLIMATE (R2-A PRECISION THERMAL RULER · MULTI-ROOM · PURE WEB AUDIO FOLEY) ----
  const DIAL_ROOMS = [
    { name: "Sala Principal", floor: "Planta 2", loc: "Casa · Planta 2 · Santo Domingo", temp: 21, amb: 22, hum: 48, mins: 12 },
    { name: "Estudio",        floor: "Planta 1", loc: "Casa · Planta 1 · Santo Domingo", temp: 18, amb: 20, hum: 41, mins: 9 },
    { name: "Dormitorio",     floor: "Planta 2", loc: "Casa · Planta 2 · Santo Domingo", temp: 26, amb: 24, hum: 34, mins: 8 }
  ];
  const DIAL_MODES = {
    cool: { label: "Enfriando · Brisa fría", defaultTemp: 17, zone: "cold" },
    eco:  { label: "Eco · Brisa serena",     defaultTemp: 21, zone: "eco"  },
    heat: { label: "Calor radiante · Suave", defaultTemp: 28, zone: "heat" }
  };
  let dialRoomIdx = 0;
  let dialScreen = "control"; // control | zones
  let dialOn = true;
  let dialEcoNight = true;

  function getDialZone(temp) {
    if (temp <= 19) return "cold";
    if (temp >= 25) return "heat";
    return "eco";
  }

  function playDialTick(temp) {
    if (!ensureAudio() || !audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    // Higher crystalline detent in cold, crisp neutral in eco, velvet lower in heat
    const pitch = temp <= 19 ? 1560 - (temp - 16) * 45 : (temp >= 25 ? 980 - (temp - 25) * 35 : 1240);
    osc.type = "triangle";
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.015);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.095, now + 0.0018);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.02);
  }

  function playColdChime() {
    if (!ensureAudio() || !audioCtx) return;
    const now = audioCtx.currentTime;
    [1318.5, 1975.5].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.045);
      g.gain.setValueAtTime(0.0001, now + i * 0.045);
      g.gain.linearRampToValueAtTime(0.045 - i * 0.012, now + i * 0.045 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 0.36);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.38);
    });
  }

  function playHeatSwell() {
    if (!ensureAudio() || !audioCtx) return;
    const now = audioCtx.currentTime;
    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(380, now);
    lp.frequency.linearRampToValueAtTime(620, now + 0.16);
    lp.frequency.exponentialRampToValueAtTime(240, now + 0.48);
    lp.connect(audioCtx.destination);
    [146.83, 220.0, 293.66].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.032 - i * 0.006, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
      osc.connect(g);
      g.connect(lp);
      osc.start(now);
      osc.stop(now + 0.5);
    });
  }

  function playEcoBreeze() {
    if (!ensureAudio() || !audioCtx) return;
    const now = audioCtx.currentTime;
    [523.25, 698.46].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.05);
      g.gain.setValueAtTime(0.0001, now + i * 0.05);
      g.gain.linearRampToValueAtTime(0.038, now + i * 0.05 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.24);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.26);
    });
  }

  function initDialTicks() {
    syncWidgets("dial", (card) => {
      const row = card.querySelector("[data-dial-ticks]");
      if (!row || row.childElementCount > 0) return;
      for (let i = 0; i < 29; i += 1) {
        const sp = document.createElement("span");
        sp.className = i % 4 === 0 ? "wd-vt is-major" : "wd-vt";
        row.appendChild(sp);
      }
    });
  }

  const TK_STATUS = {
    ready:   { cls: "is-ready",   label: "• Ready",   next: "review"  },
    review:  { cls: "is-review",  label: "↻ Review",  next: "shipped" },
    shipped: { cls: "is-shipped", label: "✓ Shipped", next: "ready"   }
  };
  const TK_ACC = {
    red:   { hex: "#E63946", name: "Rojo"  },
    blue:  { hex: "#2563EB", name: "Azul"  },
    green: { hex: "#059669", name: "Verde" },
    amber: { hex: "#D97706", name: "Ámbar" }
  };
  const TK_ACC_LIST = ["red", "blue", "green", "amber"];
  const TK_THEMES = {
    light: { name: "PAPER", bg: "#FFFFFF", ink: "#111216" },
    dark:  { name: "DARK",  bg: "#0C0D11", ink: "#F4F4F6" },
    hc:    { name: "HC",    bg: "#000000", ink: "#FFFFFF" }
  };
  const TK_THEME_LIST = ["light", "dark", "hc"];

  let tkScreen = "lab"; // lab | export
  let tkTheme = "light";
  let tkAccent = "amber";
  let tkRad = "12";
  let tkStatus = "ready";
  let tkSpec = true;
  let tkAutoInk = true;
  let tkFmt = "css"; // css | json | figma
  let tkCopyTimer = null;
  let tkCopiedFmt = "";

  // True W3C sRGB Relative Luminance WCAG 2.1 Contrast Engine
  function hexLum(hex) {
    const h = hex.replace("#", "");
    const rgb = [0, 2, 4].map((i) => {
      const c = parseInt(h.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }

  function wcagRatio(hexA, hexB) {
    const l1 = hexLum(hexA);
    const l2 = hexLum(hexB);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function buildTokensPayload(fmt) {
    const th = TK_THEMES[tkTheme] || TK_THEMES.light;
    const acc = TK_ACC[tkAccent] || TK_ACC.amber;
    const wRatio = wcagRatio(acc.hex, "#FFFFFF");
    const bRatio = wcagRatio(acc.hex, "#0A0B0E");
    const bestHex = wRatio >= 4.5 ? "#FFFFFF" : (bRatio >= wRatio ? "#0A0B0E" : "#FFFFFF");
    const onAcc = tkAutoInk ? bestHex : "#FFFFFF";
    if (fmt === "json") {
      return JSON.stringify({
        surface: { $value: th.bg, $type: "color" },
        ink: { $value: th.ink, $type: "color" },
        accent: { $value: acc.hex, $type: "color" },
        onAccent: { $value: onAcc, $type: "color" },
        radius: { $value: `${tkRad}px`, $type: "dimension" },
        spacePad: { $value: "12px", $type: "dimension" }
      }, null, 2);
    }
    if (fmt === "figma") {
      return `color/surface=${th.bg}\ncolor/ink/primary=${th.ink}\ncolor/accent/solid=${acc.hex}\ncolor/accent/ink=${onAcc}\nradius/card=${tkRad}px\nspace/pad=12px`;
    }
    return `:root {\n  --ds-surface: ${th.bg};\n  --ds-ink: ${th.ink};\n  --ds-accent: ${acc.hex};\n  --ds-on-accent: ${onAcc};\n  --ds-radius: ${tkRad}px;\n  --ds-space-pad: 12px;\n}`;
  }

  function renderTokens() {
    const th = TK_THEMES[tkTheme] || TK_THEMES.light;
    const acc = TK_ACC[tkAccent] || TK_ACC.amber;
    const st = TK_STATUS[tkStatus] || TK_STATUS.ready;
    const whiteRatio = wcagRatio(acc.hex, "#FFFFFF");
    const darkRatio = wcagRatio(acc.hex, "#0A0B0E");
    const surfRatio = wcagRatio(th.bg, th.ink);
    const whitePasses = whiteRatio >= 4.5;
    const autoInkHex = whitePasses ? "#FFFFFF" : "#0A0B0E";
    const autoRatio = whitePasses ? whiteRatio : darkRatio;
    const activeInkHex = tkAutoInk ? autoInkHex : "#FFFFFF";
    const activeRatio = tkAutoInk ? autoRatio : whiteRatio;
    const rawGrade = whiteRatio >= 7 ? "AAA" : (whiteRatio >= 4.5 ? "AA" : "FAIL");
    const activeGrade = activeRatio >= 7 ? "AAA" : (activeRatio >= 4.5 ? "AA" : "FAIL");
    const surfGrade = surfRatio >= 7 ? "AAA" : (surfRatio >= 4.5 ? "AA" : "FAIL");
    const rescued = tkAutoInk && !whitePasses;

    const noteTxt = rescued
      ? `Blanco falla AA (<4.5:1) sobre ${acc.hex} → tinta #0A0B0E.`
      : (!tkAutoInk && !whitePasses
        ? `Auto-Ink apagado: #FFF falla AA (${whiteRatio.toFixed(2)}:1) sobre ${acc.hex}.`
        : `#FFFFFF supera AA (${whiteRatio.toFixed(2)}:1) sobre ${acc.hex} sin rescate.`);

    const meterPct = Math.max(12, Math.min(100, ((activeRatio - 1) / 6.5) * 100));
    const fmtUpper = tkFmt === "figma" ? "Figma" : tkFmt.toUpperCase();
    const copyLabel = tkCopiedFmt === "main" ? "✓ Copiado" : `Copiar ${fmtUpper}`;
    const jsonLabel = tkCopiedFmt === "json" ? "✓ JSON" : "JSON ↓";

    const rows = tkFmt === "json"
      ? [
          ["\"surface\"", `\"${th.bg}\"`, false],
          ["\"ink\"", `\"${th.ink}\"`, false],
          ["\"accent\"", `\"${acc.hex}\"`, true],
          ["\"onAccent\"", `\"${activeInkHex}\"`, false],
          ["\"radius\"", `\"${tkRad}px\"`, false],
          ["\"spacePad\"", "\"12px\"", false]
        ]
      : (tkFmt === "figma"
        ? [
            ["color/surface", th.bg, false],
            ["color/ink/primary", th.ink, false],
            ["color/accent/solid", acc.hex, true],
            ["color/accent/ink", activeInkHex, false],
            ["radius/card", `${tkRad}px`, false],
            ["space/pad", "12px", false]
          ]
        : [
            ["--ds-surface", th.bg, false],
            ["--ds-ink", th.ink, false],
            ["--ds-accent", acc.hex, true],
            ["--ds-on-accent", activeInkHex, false],
            ["--ds-radius", `${tkRad}px`, false],
            ["--ds-space-pad", "12px", false]
          ]);

    syncWidgets("tokens", (card) => {
      card.dataset.screen = tkScreen;
      card.dataset.theme = tkTheme;
      card.dataset.accent = tkAccent;
      card.dataset.rad = tkRad;
      card.dataset.status = tkStatus;
      card.dataset.spec = String(tkSpec);
      card.dataset.autoink = String(tkAutoInk);
      card.dataset.fmt = tkFmt;
      card.style.setProperty("--tk-on-acc", activeInkHex);

      card.querySelectorAll('[data-w-ctrl="tk-theme"]').forEach((b) => b.classList.toggle("active", b.dataset.val === tkTheme));
      card.querySelectorAll('[data-w-ctrl="tk-acc"]').forEach((b) => b.classList.toggle("active", b.dataset.val === tkAccent));
      card.querySelectorAll('[data-w-ctrl="tk-rad"]').forEach((b) => b.classList.toggle("active", b.dataset.val === tkRad));
      card.querySelectorAll('[data-w-ctrl="tk-fmt"]').forEach((b) => b.classList.toggle("active", b.dataset.val === tkFmt));
      card.querySelectorAll('[data-w-ctrl="tk-spec"]').forEach((b) => b.setAttribute("aria-pressed", String(tkSpec)));
      card.querySelectorAll('[data-w-ctrl="tk-autoink"]').forEach((b) => b.setAttribute("aria-checked", String(tkAutoInk)));

      const q = (sel) => card.querySelector(sel);
      if (q("[data-tk-xrad]"))    q("[data-tk-xrad]").textContent = `r: ${tkRad}`;
      if (q("[data-tk-sp-sub]"))  q("[data-tk-sp-sub]").textContent = tkAutoInk ? "Design System · Auto-Ink" : "Design System · Manual #FFF";
      if (q("[data-tk-pill]"))    { q("[data-tk-pill]").className = `wtk-status-pill ${st.cls}`; q("[data-tk-pill]").textContent = st.label; }

      // Contrast Lab cards
      const rawCard = q("[data-tk-cmp-raw]");
      const resCard = q("[data-tk-cmp-res]");
      if (rawCard) rawCard.className = `wtk-cmp-card ${whitePasses ? "is-pass" : "is-fail"}`;
      if (resCard) resCard.className = `wtk-cmp-card ${activeGrade === "FAIL" ? "is-fail" : "is-pass"}`;
      if (q("[data-tk-raw-lbl]"))   q("[data-tk-raw-lbl]").textContent = `#FFF / ${acc.name}`;
      if (q("[data-tk-raw-badge]")) { q("[data-tk-raw-badge]").textContent = rawGrade; q("[data-tk-raw-badge]").className = `wtk-badge ${whitePasses ? "is-pass" : "is-fail"}`; }
      if (q("[data-tk-raw-ratio]")) q("[data-tk-raw-ratio]").textContent = `${whiteRatio.toFixed(2)}:1`;
      if (q("[data-tk-res-lbl]"))   q("[data-tk-res-lbl]").textContent = tkAutoInk ? `${activeInkHex} Auto` : "#FFFFFF Fijo";
      if (q("[data-tk-res-badge]")) { q("[data-tk-res-badge]").textContent = activeGrade; q("[data-tk-res-badge]").className = `wtk-badge ${activeGrade === "FAIL" ? "is-fail" : "is-pass"}`; }
      if (q("[data-tk-res-ratio]")) q("[data-tk-res-ratio]").textContent = `${activeRatio.toFixed(2)}:1`;
      if (q("[data-tk-note]"))      q("[data-tk-note]").textContent = noteTxt;
      if (q("[data-tk-meter-fill]")) {
        q("[data-tk-meter-fill]").style.width = `${meterPct.toFixed(0)}%`;
        q("[data-tk-meter-fill]").style.background = activeGrade === "FAIL"
          ? "#dc2626"
          : "linear-gradient(90deg, #d97706 0%, #059669 100%)";
      }
      if (q("[data-tk-meter-aa]")) {
        const mAa = q("[data-tk-meter-aa]");
        mAa.textContent = activeGrade === "FAIL" ? "4.5 AA ✕" : "4.5 AA ✓";
        mAa.classList.toggle("is-fail", activeGrade === "FAIL");
      }

      // Compact Island & Toolbar bindings
      if (q("[data-tk-isl-ratio]")) q("[data-tk-isl-ratio]").textContent = `${activeRatio.toFixed(2)}:1`;
      if (q("[data-tk-isl-sub]"))   q("[data-tk-isl-sub]").textContent = tkAutoInk ? `Auto-Ink ${activeInkHex}` : "Manual #FFF";
      if (q("[data-tk-isl-grade]")) { q("[data-tk-isl-grade]").textContent = activeGrade; q("[data-tk-isl-grade]").className = `wtk-grade-pill ${activeGrade === "FAIL" ? "is-fail" : "is-pass"}`; }
      if (q("[data-tk-bar-meta]"))  q("[data-tk-bar-meta]").textContent = `${acc.hex} · r:${tkRad}px`;
      if (q("[data-tk-bar-copy]"))  q("[data-tk-bar-copy]").textContent = copyLabel;

      // Screen 2 Multi-Format Exporter bindings
      if (q("[data-tk-tiles-kicker]")) q("[data-tk-tiles-kicker]").textContent = `TOKENS DE COLOR · ${th.name}`;
      if (q("[data-tk-sq-surf]")) q("[data-tk-sq-surf]").style.background = th.bg;
      if (q("[data-tk-sq-ink]"))  q("[data-tk-sq-ink]").style.background = th.ink;
      if (q("[data-tk-sq-acc]"))  q("[data-tk-sq-acc]").style.background = acc.hex;
      if (q("[data-tk-sq-on]"))   q("[data-tk-sq-on]").style.background = activeInkHex;
      if (q("[data-tk-hex-surf]")) q("[data-tk-hex-surf]").textContent = th.bg;
      if (q("[data-tk-hex-ink]"))  q("[data-tk-hex-ink]").textContent = th.ink;
      if (q("[data-tk-hex-acc]"))  q("[data-tk-hex-acc]").textContent = acc.hex;
      if (q("[data-tk-hex-on]"))   q("[data-tk-hex-on]").textContent = activeInkHex;
      if (q("[data-tk-on-lbl]"))   q("[data-tk-on-lbl]").textContent = tkAutoInk ? "accent-ink · Auto" : "accent-ink · Fijo";
      if (q("[data-tk-sb-raw]"))   q("[data-tk-sb-raw]").textContent = `#FFF ${whiteRatio.toFixed(2)} ${rawGrade}`;
      if (q("[data-tk-sb-res]")) {
        const sbRes = q("[data-tk-sb-res]");
        sbRes.textContent = `→ ${activeInkHex} · ${activeRatio.toFixed(2)} ${activeGrade}`;
        sbRes.className = activeGrade === "FAIL" ? "is-fail" : "is-pass";
      }
      if (q("[data-tk-out-pill]")) q("[data-tk-out-pill]").textContent = `${activeGrade} ${activeRatio.toFixed(2)}:1 · ${surfGrade} ${surfRatio.toFixed(1)}:1`;

      const list = q("[data-tk-out-list]");
      if (list) {
        list.innerHTML = rows.map(([k, v, isAcc]) =>
          `<div class="wtk-out-row"><span class="wtk-out-k">${k}</span><strong class="wtk-out-v${isAcc ? " is-acc" : ""}">${v}</strong></div>`
        ).join("");
      }
      if (q("[data-tk-copy-lbl]")) q("[data-tk-copy-lbl]").textContent = copyLabel;
      if (q("[data-tk-json-lbl]")) q("[data-tk-json-lbl]").textContent = jsonLabel;
    });
  }

  function renderDial(bump = false) {
    const room = DIAL_ROOMS[dialRoomIdx];
    const tVal = room.temp;
    const pct = Math.max(0, Math.min(1, (tVal - 16) / 14));
    const ambPct = Math.max(0, Math.min(1, (room.amb - 16) / 14));
    const zone = getDialZone(tVal);
    const mode = zone === "cold" ? "cool" : (zone === "heat" ? "heat" : "eco");
    const modeName = mode === "cool" ? "Frío" : (mode === "heat" ? "Calor" : "Eco");
    const sub = !dialOn
      ? "Sistema en reposo"
      : (zone === "cold" ? "Enfriando · Brisa fría" : (zone === "heat" ? "Calor radiante · Suave" : "Eco · Brisa serena"));
    const diff = tVal - room.amb;
    const diffTxt = diff === 0 ? "Equilibrado" : `Δ ${diff > 0 ? "+" : "−"}${Math.abs(diff)}°`;
    const minP = Math.min(pct, ambPct) * 100;
    const spanP = Math.abs(pct - ambPct) * 100;
    const tIdx = Math.round(pct * 28);
    const aIdx = Math.round(ambPct * 28);
    const loIdx = Math.min(tIdx, aIdx);
    const hiIdx = Math.max(tIdx, aIdx);

    syncWidgets("dial", (card) => {
      card.dataset.screen = dialScreen;
      card.dataset.mode = mode;
      card.dataset.zone = zone;
      card.dataset.temp = String(tVal);
      card.dataset.on = String(dialOn);
      card.dataset.ecoNight = String(dialEcoNight);

      const rm = card.querySelector("[data-dial-room]");
      const lc = card.querySelector("[data-dial-loc]");
      const tEl = card.querySelector("[data-dial-temp]");
      const sEl = card.querySelector("[data-dial-sub]");
      const ambEl = card.querySelector("[data-dial-amb]");
      const objEl = card.querySelector("[data-dial-obj]");
      const difEl = card.querySelector("[data-dial-diff]");
      const needle = card.querySelector("[data-dial-needle]");
      const ambPin = card.querySelector("[data-dial-amb-pin]");
      const delta = card.querySelector("[data-dial-delta]");
      const track = card.querySelector("[data-w-dial-drag]");
      const fogLbl = card.querySelector("[data-dial-fog-lbl]");
      const mbMode = card.querySelector("[data-dial-mb-mode]");
      const edgeF = card.querySelector("[data-dial-edge-fill]");
      const pwrBtn = card.querySelector('[data-w-ctrl="dial-pwr"]');
      const ecoSw = card.querySelector('[data-w-ctrl="dial-eco-night"]');
      const backLbl = card.querySelector("[data-dial-back-lbl]");

      if (rm) rm.textContent = room.name;
      if (lc) lc.textContent = room.loc;
      if (tEl) {
        tEl.textContent = `${tVal}°`;
        if (bump) {
          tEl.classList.add("is-bump");
          clearTimeout(tEl._bt);
          tEl._bt = setTimeout(() => tEl.classList.remove("is-bump"), 140);
        }
      }
      if (sEl) sEl.textContent = sub;
      if (ambEl) ambEl.textContent = `Actual ${room.amb}° · ${room.hum}% HR`;
      if (objEl) objEl.innerHTML = `Objetivo <strong>${tVal}°</strong>`;
      if (difEl) difEl.textContent = `Ambiente ${room.amb}° · ${diffTxt}`;
      if (needle) needle.style.left = `${(pct * 100).toFixed(1)}%`;
      if (ambPin) ambPin.style.left = `${(ambPct * 100).toFixed(1)}%`;
      if (delta) {
        delta.style.left = `${minP.toFixed(1)}%`;
        delta.style.width = `${spanP.toFixed(1)}%`;
      }
      if (track) {
        track.setAttribute("aria-valuenow", String(tVal));
        track.setAttribute("aria-valuetext", `${tVal} grados · ${modeName}`);
      }
      if (fogLbl) {
        const etaTxt = Math.abs(diff) === 0 ? "Objetivo alcanzado" : `${Math.max(4, Math.abs(diff) * 6)} min`;
        fogLbl.textContent = dialOn ? `Clima activo · ${etaTxt}` : "En reposo · Tocar para activar";
      }
      if (mbMode) mbMode.textContent = dialOn ? modeName : "Reposo";
      if (edgeF) edgeF.style.width = `${Math.max(8, pct * 100).toFixed(1)}%`;
      if (pwrBtn) pwrBtn.setAttribute("aria-pressed", String(dialOn));
      if (ecoSw) ecoSw.setAttribute("aria-checked", String(dialEcoNight));
      if (backLbl) backLbl.textContent = `Volver a ${room.name}`;

      card.querySelectorAll("[data-dial-ticks] .wd-vt").forEach((tk, idx) => {
        tk.classList.toggle("is-span", dialOn && idx >= loIdx && idx <= hiIdx);
      });
      card.querySelectorAll('[data-w-ctrl="dial-mode"]').forEach((b) => {
        b.classList.toggle("active", b.dataset.val === mode);
      });

      const zList = card.querySelector("[data-dial-zlist]");
      if (zList) {
        zList.innerHTML = DIAL_ROOMS.map((r, idx) => {
          const rz = getDialZone(r.temp);
          const rLbl = rz === "cold" ? "Enfriando" : (rz === "heat" ? "Calor suave" : "Eco Brisa");
          return `
            <button type="button" class="wd-z-item${idx === dialRoomIdx ? " active" : ""}" data-w-ctrl="dial-room" data-val="${idx}">
              <span class="wd-z-dot" data-z="${rz}" aria-hidden="true"></span>
              <span class="wd-z-copy"><strong>${r.name}</strong><small>${r.floor} · ${rLbl} · Actual ${r.amb}°</small></span>
              <span class="wd-z-temp">${r.temp}°</span>
            </button>`;
        }).join("");
      }
    });
  }

  function setDialTemp(nextTemp, opts = {}) {
    const room = DIAL_ROOMS[dialRoomIdx];
    const clamped = Math.max(16, Math.min(30, Math.round(nextTemp)));
    const prevTemp = room.temp;
    const prevZone = getDialZone(prevTemp);
    const nextZone = getDialZone(clamped);
    if (clamped === prevTemp && dialOn && !opts.forceZoneSound) {
      if (nextTemp < 16 || nextTemp > 30) playErrorThud();
      return;
    }
    const changed = clamped !== prevTemp || !dialOn;
    dialOn = true;
    room.temp = clamped;
    if (changed || opts.forceTick) playDialTick(clamped);
    if (nextZone !== prevZone || opts.forceZoneSound) {
      if (nextZone === "cold") playColdChime();
      else if (nextZone === "heat") playHeatSwell();
      else if (opts.forceZoneSound) playEcoBreeze();
    }
    renderDial(changed);
  }

  // ---- 03 · PAYNX MINERAL LIME SLIDE-TO-PAY + RECOVERABLE ERROR + LEDGER ----
  const PAY_CONTACTS = [
    { av: "AM", name: "Alina Morales", handle: "@alina.m", concept: "Diseño UI sprint" },
    { av: "MR", name: "Mateo Ríos", handle: "@mateo.r", concept: "Render 3D pack" },
    { av: "SP", name: "Studio Pay", handle: "@studio.pay", concept: "Retainer mensual" }
  ];
  let payContactIdx = 0;
  let payCard = "visa"; // visa | frozen
  let payScreen = "compose"; // compose | receipt | activity
  let payState = "idle"; // idle | loading | error | ok
  let payAmt = 240;
  let payBalance = 1240;
  let payHint = "";
  let payCopied = false;
  let payLedger = [
    { av: "AM", name: "Alina Morales", amt: 240, src: "Visa ••4821", concept: "Diseño UI sprint", ref: "#PX-8492", time: "Hoy, 14:32 · Instantáneo" },
    { av: "MR", name: "Mateo Ríos", amt: 180, src: "Visa ••4821", concept: "Render 3D pack", ref: "#PX-8471", time: "Ayer · Instantáneo" },
    { av: "SP", name: "Studio Pay", amt: 95, src: "Visa ••4821", concept: "Retainer mensual", ref: "#PX-8450", time: "24 Nov · Instantáneo" }
  ];
  let payActiveTx = 0;
  let paySeq = 8493;
  let payTimers = [];

  function clearPayTimers() {
    payTimers.forEach((id) => clearTimeout(id));
    payTimers = [];
  }

  function schedulePayTimer(fn, ms) {
    const id = setTimeout(() => {
      payTimers = payTimers.filter((t) => t !== id);
      fn();
    }, ms);
    payTimers.push(id);
    return id;
  }

  function renderPay(opts = {}) {
    const contact = PAY_CONTACTS[payContactIdx];
    const tx = payLedger[payActiveTx] || payLedger[0];
    const pctBal = Math.min(100, Math.max(4, (payAmt / Math.max(100, payBalance)) * 100));

    syncWidgets("pay", (card) => {
      card.dataset.screen = payScreen;
      card.dataset.state = payState;
      card.dataset.card = payCard;
      card.dataset.amt = String(payAmt);

      const av = card.querySelector("[data-pay-av]");
      const nm = card.querySelector("[data-pay-name]");
      const hd = card.querySelector("[data-pay-handle]");
      const cn = card.querySelector("[data-pay-concept]");
      const cd = card.querySelector("[data-pay-card-lbl]");
      const am = card.querySelector("[data-pay-amt]");
      const bf = card.querySelector("[data-pay-bal-fill]");
      const bl = card.querySelector("[data-pay-bal-line]");
      const cta = card.querySelector("[data-pay-cta]");
      const ctaF = card.querySelector("[data-pay-cta-front]");
      const knob = card.querySelector("[data-pay-knob]");
      const fill = card.querySelector("[data-pay-fill]");
      const rail = card.querySelector("[data-w-pay-slide]");
      const hintEl = card.querySelector("[data-pay-hint]");
      const islIco = card.querySelector("[data-pay-island-ico]");
      const cnt = card.querySelector("[data-pay-cnt]");

      if (av) av.textContent = contact.av;
      if (nm) nm.textContent = contact.name;
      if (hd) hd.textContent = contact.handle;
      if (cn) cn.textContent = contact.concept;
      if (cd) cd.textContent = payCard === "frozen" ? "••9012 Bloq." : "Visa ••4821";
      if (am) {
        am.textContent = String(payAmt);
        const disp = am.closest(".wp-amt-display");
        if (disp && opts.roll) {
          disp.classList.add("is-roll");
          clearTimeout(disp._rt);
          disp._rt = setTimeout(() => disp.classList.remove("is-roll"), 170);
        }
      }
      if (bf) bf.style.width = `${pctBal.toFixed(1)}%`;
      if (bl) {
        bl.textContent = payState === "error"
          ? "Monto conservado · Sin cargo aplicado"
          : `Disponible $${payBalance.toLocaleString("en-US")} · Comisión $0 · Instantáneo`;
      }
      const railText = payState === "loading"
        ? "Autorizando…"
        : (payState === "ok" ? `Enviado · $${payAmt} ✓` : `Desliza · $${payAmt} ››`);
      if (cta) cta.textContent = railText;
      if (ctaF) {
        ctaF.textContent = railText;
        if (rail) ctaF.style.width = `${rail.clientWidth || 216}px`;
      }
      if (rail) rail.setAttribute("aria-valuenow", payState === "ok" ? "100" : "0");
      if (payState === "idle") {
        if (knob) knob.style.transform = "translateX(0px)";
        if (fill) fill.style.setProperty("--wp-fill", "0px");
      }
      if (hintEl) {
        hintEl.textContent = payHint;
        hintEl.classList.toggle("is-show", Boolean(payHint));
      }
      if (islIco) islIco.textContent = payState === "ok" ? "✓" : (payState === "loading" ? "…" : "→");
      if (cnt) cnt.textContent = `${payLedger.length} envíos recientes`;

      card.querySelectorAll('[data-w-ctrl="pay-set"]').forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.val) === payAmt);
      });
      const minusBtn = card.querySelector('[data-w-ctrl="pay-amt"][data-val="-20"]');
      const plusBtn = card.querySelector('[data-w-ctrl="pay-amt"][data-val="20"]');
      if (minusBtn) minusBtn.disabled = payAmt <= 40;
      if (plusBtn) plusBtn.disabled = payAmt >= 980;

      // Sync Receipt & Session Ledger Pane
      const pTitle = card.querySelector("[data-pay-paper-title]");
      const sRef = card.querySelector("[data-pay-split-ref]");
      const rTot = card.querySelector("[data-pay-rec-total]");
      const rTime = card.querySelector("[data-pay-rec-time]");
      const rTo = card.querySelector("[data-pay-rec-to]");
      const rSrc = card.querySelector("[data-pay-rec-src]");
      const rCon = card.querySelector("[data-pay-rec-con]");
      const rRef = card.querySelector("[data-pay-ref]");
      if (pTitle) pTitle.textContent = payScreen === "activity" ? "Actividad" : "Comprobante";
      if (sRef) sRef.textContent = tx.ref;
      if (rTot) rTot.textContent = `$${tx.amt}.00`;
      if (rTime) rTime.textContent = tx.time;
      if (rTo) rTo.textContent = tx.name;
      if (rSrc) rSrc.textContent = tx.src;
      if (rCon) rCon.textContent = tx.concept;
      if (rRef) rRef.textContent = payCopied ? "Copiado ✓" : tx.ref;

      const ledgerEl = card.querySelector("[data-pay-ledger]");
      if (ledgerEl) {
        ledgerEl.innerHTML = payLedger.slice(0, 3).map((item, idx) => `
          <button type="button" class="wp-led-row${idx === payActiveTx ? " active" : ""}" data-w-ctrl="pay-pick-tx" data-val="${idx}">
            <span class="wp-led-av">${item.av}</span>
            <span class="wp-led-copy"><strong>${item.name}</strong><small>${item.time.split("·")[0].trim()} · ${item.ref}</small></span>
            <strong class="wp-led-amt">$${item.amt}</strong>
          </button>`).join("");
      }
    });
  }

  function commitPayTransfer() {
    clearPayTimers();
    payHint = "";
    if (payCard === "frozen") {
      payState = "error";
      payScreen = "compose";
      playErrorThud();
      renderPay();
      return;
    }
    payState = "loading";
    playSwitchClick(1740);
    syncWidgets("pay", (card) => {
      const rail = card.querySelector("[data-w-pay-slide]");
      const knob = card.querySelector("[data-pay-knob]");
      const fill = card.querySelector("[data-pay-fill]");
      if (rail && knob && fill) {
        const maxX = Math.max(40, rail.clientWidth - knob.offsetWidth - 10);
        knob.style.transform = `translateX(${maxX}px)`;
        fill.style.setProperty("--wp-fill", "100%");
      }
    });
    renderPay();
    schedulePayTimer(() => {
      const c = PAY_CONTACTS[payContactIdx];
      const ref = `#PX-${paySeq++}`;
      payBalance = Math.max(120, payBalance - payAmt);
      payLedger.unshift({
        av: c.av,
        name: c.name,
        amt: payAmt,
        src: "Visa ••4821",
        concept: c.concept,
        ref,
        time: "Ahora mismo · Instantáneo"
      });
      payLedger = payLedger.slice(0, 5);
      payActiveTx = 0;
      payState = "ok";
      payScreen = "receipt";
      playSuccessChime();
      renderPay();
    }, 620);
  }

  function setPayState(st, opts = {}) {
    clearPayTimers();
    payState = st || "idle";
    if (st === "ok") payScreen = "receipt";
    else if (st === "idle") payScreen = "compose";
    renderPay(opts);
  }

  function handleWidgetControl(ctrl, ev) {
    const type = ctrl.dataset.wCtrl;
    const val = ctrl.dataset.val;
    pauseDriftUntil = performance.now() + 9000;

    if (type === "m-play") {
      playSwitchClick(1520);
      musicPlaying = !musicPlaying;
      if (musicPlaying) startAudioLoop(); else stopAudioLoop();
      renderMusicWave({ pulsePlay: true });
    } else if (type === "m-like") {
      const nextLiked = !musicLiked[musicTrack];
      musicLiked[musicTrack] = nextLiked;
      if (nextLiked) playLikeChime(); else playSwitchClick(1160);
      renderMusicWave({ burstLike: nextLiked });
    } else if (type === "m-cover") {
      playSwitchClick(1640);
      musicCoverOnly = !musicCoverOnly;
      renderMusicWave();
    } else if (type === "m-screen") {
      playSwitchClick(1600);
      musicCoverOnly = false;
      musicScreen = val === "browse" ? "browse" : "player";
      renderMusicWave();
    } else if (type === "m-filter") {
      playSwitchClick(1480);
      musicFilter = val || "all";
      renderMusicWave();
    } else if (type === "m-pick") {
      playSwitchClick(1420);
      musicCoverOnly = false;
      selectMusicTrack(Number(val) || 0, true);
    } else if (type === "m-shuffle") {
      playSwitchClick(1540);
      musicShuffle = !musicShuffle;
      renderMusicWave({ kickShuf: true });
    } else if (type === "m-repeat") {
      musicRepeat = musicRepeat === "off" ? "all" : (musicRepeat === "all" ? "one" : "off");
      playSwitchClick(musicRepeat === "one" ? 1680 : (musicRepeat === "all" ? 1520 : 1240));
      renderMusicWave({ spinRep: true });
    } else if (type === "m-step") {
      const dir = Number(val) || 1;
      playSwitchClick(dir > 0 ? 1420 : 1280);
      if (dir < 0 && musicSec > 3) {
        seekMusicTo(0, { retrigger: true });
        return;
      }
      const nextIdx = getNextTrackIdx(dir);
      const keepPaused = !musicPlaying && !ev?.currentTarget?.closest?.("[data-m-upnext]");
      selectMusicTrack(nextIdx, false, dir, keepPaused);
    } else if (type === "auth-mode") {
      clearAuthTimers();
      playSwitchClick(1460);
      authMode = val === "password" ? "password" : "passkey";
      authState = "form";
      authBio = "idle";
      authOtp = "";
      authOtpErr = false;
      authProto = authMode === "password" ? "TLS 1.3 · SRP-6a" : "WebAuthn · ES256";
      authHash = authMode === "password" ? "SHA-256 · 3C9E…71B" : "SHA-256 · 8F4A…29C";
      authMsg = "";
      authErr = "";
      renderAuth();
    } else if (type === "auth-scan") {
      if (authBio === "scanning") {
        clearAuthTimers();
        authBio = "idle";
        authMsg = "Verificación cancelada · Reintentar o usar OTP";
        authMsgKind = "info";
        playSwitchClick(1160);
        renderAuth();
        return;
      }
      clearAuthTimers();
      playSwitchClick(1700);
      authMode = "passkey";
      authState = "form";
      authBio = "scanning";
      authOtpErr = false;
      authMsg = "";
      renderAuth();
      scheduleAuthTimer(() => {
        authBio = "idle";
        authMethod = "Passkey · Face ID";
        authProto = "WebAuthn · ES256";
        authHash = "SHA-256 · 8F4A…29C";
        authSessionSec = 0;
        authState = "ok";
        playSuccessChime();
        renderAuth();
      }, 900);
    } else if (type === "auth-otp") {
      clearAuthTimers();
      const code = "482910";
      authMode = "passkey";
      authState = "form";
      authBio = "idle";
      authOtp = "";
      authOtpErr = false;
      authMsg = "";
      renderAuth();
      code.split("").forEach((ch, i) => {
        scheduleAuthTimer(() => {
          authOtp = code.slice(0, i + 1);
          playSwitchClick(1320 + i * 90);
          renderAuth();
          if (i === code.length - 1) {
            scheduleAuthTimer(() => validateAuthOtp(), 300);
          }
        }, i * 70);
      });
    } else if (type === "auth-trust") {
      authTrusted = !authTrusted;
      playSwitchClick(authTrusted ? 1620 : 1280);
      renderAuth();
    } else if (type === "auth-confirm") {
      if (authBio === "scanning") {
        clearAuthTimers();
        authBio = "idle";
        authMsg = "Verificación cancelada · Reintentar o usar OTP";
        authMsgKind = "info";
        playSwitchClick(1160);
        renderAuth();
      } else if (authOtp.length === 6) {
        validateAuthOtp();
      } else if (authOtp.length > 0) {
        authMsg = "Completa los 6 dígitos (o pulsa Pegar 482 910)";
        authMsgKind = "info";
        playErrorThud();
        renderAuth();
        triggerAuthShake();
        const inp = ctrl.closest(".w-auth")?.querySelector('[data-w-input="otp"]');
        if (inp) inp.focus();
      } else {
        // Trigger clean Face ID verification directly
        clearAuthTimers();
        playSwitchClick(1700);
        authBio = "scanning";
        authMsg = "";
        renderAuth();
        scheduleAuthTimer(() => {
          authBio = "idle";
          authMethod = "Passkey · Face ID";
          authProto = "WebAuthn · ES256";
          authHash = "SHA-256 · 8F4A…29C";
          authSessionSec = 0;
          authState = "ok";
          playSuccessChime();
          renderAuth();
        }, 900);
      }
    } else if (type === "auth-bar-cta") {
      if (authState === "ok") {
        clearAuthTimers();
        playSwitchClick(1220);
        authState = "form";
        authBio = "idle";
        authOtp = "";
        authOtpErr = false;
        authMsg = "";
        renderAuth();
      } else if (authOtp.length === 6) {
        validateAuthOtp();
      } else {
        const fakeCtrl = { dataset: { wCtrl: "auth-scan" }, closest: () => ctrl.closest(".w-auth") };
        handleWidgetControl(fakeCtrl, ev);
      }
    } else if (type === "auth-eye") {
      playSwitchClick(1550);
      authShowPass = !authShowPass;
      renderAuth();
    } else if (type === "auth-submit") {
      submitAuthPassword();
    } else if (type === "auth-switch-method") {
      clearAuthTimers();
      playSwitchClick(1380);
      authState = "form";
      authBio = "idle";
      authMode = authMode === "passkey" ? "password" : "passkey";
      authOtpErr = false;
      authMsg = "";
      authErr = "";
      renderAuth();
    } else if (type === "auth-cert-cta") {
      if (authState === "ok") {
        clearAuthTimers();
        playSwitchClick(1220);
        authState = "form";
        authBio = "idle";
        authOtp = "";
        authOtpErr = false;
        authMsg = "";
        authErr = "";
        renderAuth();
      } else if (authMode === "password") {
        submitAuthPassword();
      } else {
        const fakeCtrl = { dataset: { wCtrl: "auth-confirm" }, closest: () => ctrl.closest(".w-auth") };
        handleWidgetControl(fakeCtrl, ev);
      }
    } else if (type === "fx" && FX_RATES[val]) {
      playSwitchClick(1480);
      fxCur = val;
      renderFX();
    } else if (type === "fx-cycle-cur") {
      playSwitchClick(1500);
      fxCur = FX_CUR_LIST[(FX_CUR_LIST.indexOf(fxCur) + 1) % FX_CUR_LIST.length];
      renderFX();
    } else if (type === "fx-tf" && FX_SERIES[val]) {
      playSwitchClick(1580);
      fxTf = val;
      fxScrubIdx = -1;
      renderFX();
    } else if (type === "fx-hide") {
      playSwitchClick(1400);
      fxHidden = !fxHidden;
      renderFX();
    } else if (type === "fx-unhide") {
      if (fxHidden) {
        playSwitchClick(1540);
        fxHidden = false;
        renderFX();
      }
    } else if (type === "fx-screen") {
      playSwitchClick(1460);
      fxScreen = val === "convert" ? "convert" : "chart";
      renderFX();
    } else if (type === "fx-amt") {
      playSwitchClick(1540);
      fxConvAmt = Number(val) || 10000;
      renderFX();
    } else if (type === "fx-from") {
      playSwitchClick(1460);
      fxConvFrom = FX_CUR_LIST[(FX_CUR_LIST.indexOf(fxConvFrom) + 1) % FX_CUR_LIST.length];
      if (fxConvFrom === fxConvTo) fxConvTo = FX_CUR_LIST[(FX_CUR_LIST.indexOf(fxConvTo) + 1) % FX_CUR_LIST.length];
      renderFX();
    } else if (type === "fx-to") {
      playSwitchClick(1460);
      fxConvTo = FX_CUR_LIST[(FX_CUR_LIST.indexOf(fxConvTo) + 1) % FX_CUR_LIST.length];
      if (fxConvTo === fxConvFrom) fxConvFrom = FX_CUR_LIST[(FX_CUR_LIST.indexOf(fxConvFrom) + 1) % FX_CUR_LIST.length];
      renderFX();
    } else if (type === "fx-swap") {
      playSwitchClick(1640);
      const tmp = fxConvFrom;
      fxConvFrom = fxConvTo;
      fxConvTo = tmp;
      syncWidgets("fx", (c) => {
        const b = c.querySelector(".wfx-swap-btn");
        if (b) { b.classList.remove("is-flip"); void b.offsetWidth; b.classList.add("is-flip"); setTimeout(() => b.classList.remove("is-flip"), 240); }
      });
      renderFX();
    } else if (type === "pay-contact") {
      clearPayTimers();
      payContactIdx = (payContactIdx + 1) % PAY_CONTACTS.length;
      playSwitchClick(1480);
      renderPay();
    } else if (type === "pay-card") {
      clearPayTimers();
      payCard = payCard === "visa" ? "frozen" : "visa";
      payState = "idle";
      payHint = payCard === "frozen" ? "Tarjeta congelada · Desliza para ver recuperación" : "";
      playSwitchClick(payCard === "frozen" ? 1120 : 1620);
      renderPay();
    } else if (type === "pay-amt") {
      const next = Math.max(40, Math.min(980, payAmt + Number(val)));
      if (next !== payAmt) {
        payAmt = next;
        payState = "idle";
        payHint = "";
        playSwitchClick(val > 0 ? 1580 : 1280);
        renderPay({ roll: true });
      }
    } else if (type === "pay-set") {
      const next = Number(val) || 240;
      if (next !== payAmt) {
        payAmt = next;
        payState = "idle";
        payHint = "";
        playSwitchClick(1520);
        renderPay({ roll: true });
      }
    } else if (type === "pay-cycle") {
      const presets = [100, 240, 500];
      const idx = presets.indexOf(payAmt);
      payAmt = presets[(idx + 1) % presets.length];
      payState = "idle";
      playSwitchClick(1520);
      renderPay({ roll: true });
    } else if (type === "pay-recover") {
      clearPayTimers();
      payCard = "visa";
      payState = "idle";
      payHint = "Visa ••4821 activa · Desliza para enviar";
      playSwitchClick(1620);
      renderPay();
    } else if (type === "pay-cancel-err") {
      clearPayTimers();
      payCard = "visa";
      payState = "idle";
      payHint = "";
      playSwitchClick(1220);
      renderPay();
    } else if (type === "pay-quick-send") {
      if (payState === "ok") {
        payState = "idle";
        payScreen = "compose";
        playSwitchClick(1240);
        renderPay();
      } else {
        commitPayTransfer();
      }
    } else if (type === "pay-screen") {
      clearPayTimers();
      playSwitchClick(1460);
      payScreen = val === "activity" ? "activity" : (val === "receipt" ? "receipt" : "compose");
      if (payScreen === "compose" && payState === "ok") payState = "idle";
      renderPay();
    } else if (type === "pay-pick-tx") {
      payActiveTx = Number(val) || 0;
      payScreen = "receipt";
      playSwitchClick(1500);
      renderPay();
    } else if (type === "pay-copy") {
      const tx = payLedger[payActiveTx] || payLedger[0];
      try { Promise.resolve(navigator.clipboard?.writeText(tx.ref)).catch(() => {}); } catch (_) {}
      payCopied = true;
      playSwitchClick(1680);
      renderPay();
      schedulePayTimer(() => { payCopied = false; renderPay(); }, 1300);
    } else if (type === "pay-new") {
      clearPayTimers();
      payState = "idle";
      payScreen = "compose";
      payHint = "";
      playSwitchClick(1320);
      renderPay();
    } else if (type === "dial-pwr") {
      dialOn = !dialOn;
      playDialTick(dialOn ? DIAL_ROOMS[dialRoomIdx].temp : 16);
      renderDial(true);
    } else if (type === "dial-step") {
      setDialTemp(DIAL_ROOMS[dialRoomIdx].temp + Number(val));
    } else if (type === "dial-mode" && DIAL_MODES[val]) {
      setDialTemp(DIAL_MODES[val].defaultTemp, { forceZoneSound: true });
    } else if (type === "dial-cycle-mode") {
      const z = getDialZone(DIAL_ROOMS[dialRoomIdx].temp);
      const nextM = z === "cold" ? "eco" : (z === "eco" ? "heat" : "cool");
      setDialTemp(DIAL_MODES[nextM].defaultTemp, { forceZoneSound: true });
    } else if (type === "dial-screen") {
      playSwitchClick(1460);
      dialScreen = val === "zones" ? "zones" : "control";
      renderDial();
    } else if (type === "dial-room") {
      dialRoomIdx = Math.max(0, Math.min(DIAL_ROOMS.length - 1, Number(val) || 0));
      dialScreen = "control";
      playSwitchClick(1540);
      renderDial(true);
    } else if (type === "dial-eco-night") {
      dialEcoNight = !dialEcoNight;
      playSwitchClick(dialEcoNight ? 1620 : 1240);
      renderDial();
    } else if (type === "bk-screen") {
      if (bkTimer) { clearTimeout(bkTimer); bkTimer = null; }
      bkLoading = false;
      bkScreen = val === "pass" ? "pass" : "listing";
      playSwitchClick(1440);
      renderBooking();
    } else if (type === "bk-photo") {
      playSwitchClick(1620);
      bkPhoto = (bkPhoto + Number(val) + BK_PHOTOS.length) % BK_PHOTOS.length;
      renderBooking();
    } else if (type === "bk-like") {
      bkLiked = !bkLiked;
      if (bkLiked) playLikeChime(); else playSwitchClick(1240);
      renderBooking();
    } else if (type === "bk-guests") {
      const next = Math.max(1, Math.min(6, bkGuests + Number(val)));
      if (next !== bkGuests) {
        playSwitchClick(val > 0 ? 1600 : 1320);
        bkGuests = next;
        bkBooked = false;
        renderBooking();
      }
    } else if (type === "bk-nights") {
      const nextN = Number(val) || 2;
      if (nextN === bkNights && !bkLoading) return;
      if (bkTimer) clearTimeout(bkTimer);
      playSwitchClick(1500);
      bkNights = nextN;
      bkBooked = false;
      bkLoading = true;
      renderBooking();
      bkTimer = setTimeout(() => {
        bkLoading = false;
        playSwitchClick(1680);
        renderBooking();
      }, 480);
    } else if (type === "bk-book") {
      if (bkTimer) { clearTimeout(bkTimer); bkTimer = null; }
      bkLoading = false;
      bkBooked = true;
      bkScreen = "pass";
      playSuccessChime();
      renderBooking();
    } else if (type === "bk-nfc") {
      bkNfc = !bkNfc;
      playSwitchClick(bkNfc ? 1760 : 1280);
      renderBooking();
    } else if (type === "tk-theme" && TK_THEMES[val]) {
      playSwitchClick(1480);
      tkTheme = val;
      renderTokens();
    } else if (type === "tk-rad") {
      playSwitchClick(1500);
      tkRad = val === "0" || val === "24" ? val : "12";
      renderTokens();
    } else if (type === "tk-acc" && TK_ACC[val]) {
      playSwitchClick(1540);
      tkAccent = val;
      renderTokens();
    } else if (type === "tk-cycle-acc") {
      playSwitchClick(1560);
      tkAccent = TK_ACC_LIST[(TK_ACC_LIST.indexOf(tkAccent) + 1) % TK_ACC_LIST.length];
      renderTokens();
    } else if (type === "tk-status") {
      playSwitchClick(1500);
      tkStatus = (TK_STATUS[tkStatus] || TK_STATUS.ready).next;
      renderTokens();
    } else if (type === "tk-spec") {
      playSwitchClick(1740);
      tkSpec = !tkSpec;
      renderTokens();
    } else if (type === "tk-autoink") {
      playSwitchClick(tkAutoInk ? 1240 : 1680);
      tkAutoInk = !tkAutoInk;
      renderTokens();
    } else if (type === "tk-screen") {
      playSwitchClick(1460);
      tkScreen = val === "export" ? "export" : "lab";
      renderTokens();
    } else if (type === "tk-fmt") {
      playSwitchClick(1520);
      tkFmt = val === "json" || val === "figma" ? val : "css";
      renderTokens();
    } else if (type === "tk-copy" || type === "tk-copy-json") {
      const payload = buildTokensPayload(type === "tk-copy-json" ? "json" : tkFmt);
      try { Promise.resolve(navigator.clipboard?.writeText(payload)).catch(() => {}); } catch (_) {}
      playSuccessChime();
      tkCopiedFmt = type === "tk-copy-json" ? "json" : "main";
      renderTokens();
      if (tkCopyTimer) clearTimeout(tkCopyTimer);
      tkCopyTimer = setTimeout(() => { tkCopiedFmt = ""; renderTokens(); }, 1400);
    }
  }

  // Real <input> typing, OTP paste & Enter submit (works inside BOTH 3D carousel AND Zoomed/Modo Libre!)
  document.addEventListener("input", (e) => {
    const inp = e.target.closest("[data-w-input]");
    if (!inp) return;
    pauseDriftUntil = performance.now() + 12000;
    if (inp.dataset.wInput === "otp") {
      clearAuthTimers();
      const digits = inp.value.replace(/\D/g, "").slice(0, 6);
      inp.value = digits;
      authOtp = digits;
      authOtpErr = false;
      authMsg = "";
      if (digits.length > 0) playSwitchClick(1300 + digits.length * 80);
      renderAuth(inp);
      if (digits.length === 6) {
        scheduleAuthTimer(() => validateAuthOtp(), 180);
      }
      return;
    }
    if (inp.dataset.wInput === "email") authEmail = inp.value;
    if (inp.dataset.wInput === "pass") authPass = inp.value;
    authErr = "";
    renderAuth(inp);
  });

  document.addEventListener("paste", (e) => {
    const inp = e.target.closest('[data-w-input="otp"]');
    if (!inp) return;
    const raw = (e.clipboardData || window.clipboardData)?.getData("text") || "";
    const digits = raw.replace(/\D/g, "").slice(0, 6);
    if (!digits) return;
    e.preventDefault();
    clearAuthTimers();
    inp.value = digits;
    authOtp = digits;
    authOtpErr = false;
    authMsg = "";
    playSwitchClick(1620);
    renderAuth(inp);
    if (digits.length === 6) scheduleAuthTimer(() => validateAuthOtp(), 200);
  });

  document.addEventListener("focusin", (e) => {
    if (e.target.matches('[data-w-input="otp"]')) {
      authOtpFocus = true;
      renderAuth(e.target);
    }
  });

  document.addEventListener("focusout", (e) => {
    if (e.target.matches('[data-w-input="otp"]')) {
      authOtpFocus = false;
      renderAuth();
    }
  });

  // ---- KEYBOARD NAVIGATION + SPACE PLAY/PAUSE + AUTH ENTER/ESC FOR 3D CAMERA DOLLY ZOOM ----
  document.addEventListener("keydown", (e) => {
    const wInp = e.target && typeof e.target.closest === "function" ? e.target.closest("[data-w-input]") : null;
    if (wInp) {
      if (e.key === "Enter") {
        e.preventDefault();
        if (wInp.dataset.wInput === "otp") {
          if (authOtp.length === 6) validateAuthOtp();
          else {
            authMsg = "Completa los 6 dígitos (o pulsa Pegar 482 910)";
            authMsgKind = "info";
            playErrorThud();
            renderAuth(wInp);
            triggerAuthShake();
          }
        } else {
          submitAuthPassword();
        }
      } else if (e.key === "Escape") {
        wInp.blur();
      }
      return;
    }
    if (targetZoom === 0) return;
    if (e.target && typeof e.target.closest === "function" && e.target.closest("input, textarea")) return;
    if (e.key === "Escape") {
      if (authBio === "scanning") {
        clearAuthTimers();
        authBio = "idle";
        authMsg = "Verificación cancelada · Reintentar o usar OTP";
        authMsgKind = "info";
        playSwitchClick(1160);
        renderAuth();
        return;
      }
      if (musicCoverOnly) { musicCoverOnly = false; renderMusicWave(); return; }
      if (lastCenterWidget === "pay" && (payScreen !== "compose" || payState === "error")) {
        clearPayTimers();
        payScreen = "compose";
        payState = "idle";
        payHint = "";
        playSwitchClick(1220);
        renderPay();
        return;
      }
      if (lastCenterWidget === "dial" && dialScreen === "zones") {
        dialScreen = "control";
        playSwitchClick(1240);
        renderDial();
        return;
      }
      if (lastCenterWidget === "booking" && bkScreen === "pass") {
        bkScreen = "listing";
        playSwitchClick(1240);
        renderBooking();
        return;
      }
      if (lastCenterWidget === "fx" && fxScreen === "convert") {
        fxScreen = "chart";
        playSwitchClick(1240);
        renderFX();
        return;
      }
      if (lastCenterWidget === "tokens" && tkScreen === "export") {
        tkScreen = "lab";
        playSwitchClick(1240);
        renderTokens();
        return;
      }
      setCameraZoom(false);
      return;
    }
    const centerTk = lastCenterWidget === "tokens";
    if (centerTk && (e.key === "s" || e.key === "S")) {
      tkSpec = !tkSpec; playSwitchClick(1700); renderTokens(); return;
    }
    if (centerTk && (e.key === "a" || e.key === "A")) {
      tkAutoInk = !tkAutoInk; playSwitchClick(1560); renderTokens(); return;
    }
    if (centerTk && (e.key === "e" || e.key === "E")) {
      tkScreen = tkScreen === "export" ? "lab" : "export"; playSwitchClick(1460); renderTokens(); return;
    }
    if (centerTk && (e.key === "t" || e.key === "T")) {
      tkTheme = TK_THEME_LIST[(TK_THEME_LIST.indexOf(tkTheme) + 1) % TK_THEME_LIST.length]; playSwitchClick(1480); renderTokens(); return;
    }
    const centerFx = lastCenterWidget === "fx";
    if (centerFx && (e.key === "1" || e.key === "2" || e.key === "3" || e.key === "4")) {
      const map = { "1": "1D", "2": "1W", "3": "1M", "4": "1Y" };
      fxTf = map[e.key];
      fxScrubIdx = -1;
      playSwitchClick(1540);
      renderFX();
      return;
    }
    if (centerFx && (e.key === "p" || e.key === "P")) {
      fxHidden = !fxHidden;
      playSwitchClick(1400);
      renderFX();
      return;
    }
    if (centerFx && (e.key === "c" || e.key === "C")) {
      fxScreen = fxScreen === "convert" ? "chart" : "convert";
      playSwitchClick(1460);
      renderFX();
      return;
    }
    if (centerFx && (e.key === "x" || e.key === "X")) {
      const tmp = fxConvFrom; fxConvFrom = fxConvTo; fxConvTo = tmp;
      playSwitchClick(1620);
      renderFX();
      return;
    }
    const centerDial = lastCenterWidget === "dial";
    if (centerDial && (e.key === "ArrowUp" || e.key === "+" || e.key === "=")) {
      e.preventDefault();
      setDialTemp(DIAL_ROOMS[dialRoomIdx].temp + 1);
      return;
    }
    if (centerDial && (e.key === "ArrowDown" || e.key === "-")) {
      e.preventDefault();
      setDialTemp(DIAL_ROOMS[dialRoomIdx].temp - 1);
      return;
    }
    const centerPay = lastCenterWidget === "pay";
    if (centerPay && (e.key === "+" || e.key === "=" || e.key === "ArrowUp")) {
      e.preventDefault();
      const next = Math.min(980, payAmt + 20);
      if (next !== payAmt) { payAmt = next; payState = "idle"; playSwitchClick(1580); renderPay({ roll: true }); }
      return;
    }
    if (centerPay && (e.key === "-" || e.key === "ArrowDown")) {
      e.preventDefault();
      const next = Math.max(40, payAmt - 20);
      if (next !== payAmt) { payAmt = next; payState = "idle"; playSwitchClick(1280); renderPay({ roll: true }); }
      return;
    }
    if (centerPay && (e.key === "Enter" || e.code === "Space") && payScreen === "compose" && payState === "idle" && document.activeElement?.hasAttribute("data-w-pay-slide")) {
      e.preventDefault();
      commitPayTransfer();
      return;
    }
    const centerMusic = lastCenterWidget === "music";
    if (centerMusic && e.code === "Space") {
      e.preventDefault(); // Prevents page scroll & accidental scroll auto-exit!
      playSwitchClick(1520);
      musicPlaying = !musicPlaying;
      if (musicPlaying) startAudioLoop(); else stopAudioLoop();
      renderMusicWave({ pulsePlay: true });
      return;
    }
    if (centerMusic && (e.key === "l" || e.key === "L")) {
      const nextLiked = !musicLiked[musicTrack];
      musicLiked[musicTrack] = nextLiked;
      if (nextLiked) playLikeChime(); else playSwitchClick(1160);
      renderMusicWave({ burstLike: nextLiked });
      return;
    }
    if (centerMusic && (e.key === "f" || e.key === "F")) {
      playSwitchClick(1640);
      musicCoverOnly = !musicCoverOnly;
      renderMusicWave();
      return;
    }
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // ---- LINEAR PRECISION VERNIER RULER DRAG & WHEEL (Widget 04: Zero atan2 wraparound + 3D-Safe Wheel!) ----
  let activeDialGauge = null;
  function updateDialFromPointer(track, clientX) {
    const r = track.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
    const nextTemp = Math.round(16 + pct * 14);
    setDialTemp(nextTemp);
  }

  gallery.querySelectorAll("[data-w-dial-drag]").forEach((track) => {
    track.addEventListener("pointerdown", (e) => {
      if (targetZoom === 0 && !freeResize) return;
      const panel = track.closest(".curve-panel");
      if (panel && panel.classList.contains("is-side-peek")) return;
      e.stopPropagation();
      e.preventDefault();
      activeDialGauge = track;
      track.classList.add("is-dragging");
      pauseDriftUntil = performance.now() + 12000;
      if (track.setPointerCapture) {
        try { track.setPointerCapture(e.pointerId); } catch (_) {}
      }
      updateDialFromPointer(track, e.clientX);
    });
    track.addEventListener("wheel", (e) => {
      if (targetZoom === 0 && !freeResize) return;
      const panel = track.closest(".curve-panel");
      if (panel && panel.classList.contains("is-side-peek")) return;
      e.preventDefault();
      e.stopPropagation();
      pauseDriftUntil = performance.now() + 12000;
      setDialTemp(DIAL_ROOMS[dialRoomIdx].temp + (e.deltaY < 0 ? 1 : -1));
    }, { passive: false });
    track.addEventListener("keydown", (e) => {
      if (targetZoom === 0 && !freeResize) return;
      const panel = track.closest(".curve-panel");
      if (panel && panel.classList.contains("is-side-peek")) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        pauseDriftUntil = performance.now() + 12000;
        setDialTemp(DIAL_ROOMS[dialRoomIdx].temp - 1);
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        pauseDriftUntil = performance.now() + 12000;
        setDialTemp(DIAL_ROOMS[dialRoomIdx].temp + 1);
      }
    });
  });

  // ---- #05 BOOKING PHOTO HORIZONTAL SWIPE ----
  gallery.querySelectorAll("[data-bk-photo]").forEach((photoEl) => {
    let bkSwipeStartX = null;
    photoEl.addEventListener("pointerdown", (e) => {
      if (targetZoom === 0 && !freeResize) return;
      const panel = photoEl.closest(".curve-panel");
      if (panel && panel.classList.contains("is-side-peek")) return;
      if (e.target.closest("button")) return;
      bkSwipeStartX = e.clientX;
      e.stopPropagation();
      pauseDriftUntil = performance.now() + 12000;
    });
    photoEl.addEventListener("pointerup", (e) => {
      if (bkSwipeStartX === null) return;
      const dx = e.clientX - bkSwipeStartX;
      bkSwipeStartX = null;
      if (Math.abs(dx) > 34) {
        const dir = dx < 0 ? 1 : -1;
        playSwitchClick(1620);
        bkPhoto = (bkPhoto + dir + BK_PHOTOS.length) % BK_PHOTOS.length;
        renderBooking();
      }
    });
    photoEl.addEventListener("pointercancel", () => { bkSwipeStartX = null; });
  });

  window.addEventListener("pointermove", (e) => {
    if (!activeDialGauge) return;
    pauseDriftUntil = performance.now() + 12000;
    updateDialFromPointer(activeDialGauge, e.clientX);
  });

  window.addEventListener("pointerup", () => {
    if (activeDialGauge) {
      activeDialGauge.classList.remove("is-dragging");
      activeDialGauge = null;
    }
  });
  window.addEventListener("pointercancel", () => {
    if (activeDialGauge) {
      activeDialGauge.classList.remove("is-dragging");
      activeDialGauge = null;
    }
  });

  // ---- MAGNETIC DUAL CLIP-PATH SLIDE-TO-PAY (Widget 03: Zero Ghost-Click + Velocity Flick + pointercancel) ----
  let activePayRail = null;
  let paySlideStartX = 0;
  let paySlideMax = 140;
  let paySlideScale = 1;
  let paySlidePct = 0;
  let payLastX = 0;
  let payLastT = 0;
  let payVelX = 0;

  gallery.querySelectorAll("[data-w-pay-slide]").forEach((rail) => {
    rail.addEventListener("pointerdown", (e) => {
      if (targetZoom === 0 && !freeResize) return;
      const panel = rail.closest(".curve-panel");
      if (panel && panel.classList.contains("is-side-peek")) return;
      if (payState === "loading") return;
      e.stopPropagation();
      e.preventDefault();
      activePayRail = rail;
      paySlideStartX = e.clientX;
      payLastX = e.clientX;
      payLastT = performance.now();
      payVelX = 0;
      const knob = rail.querySelector("[data-pay-knob]");
      const kw = knob ? knob.offsetWidth : 34;
      paySlideScale = rail.clientWidth > 0 ? (rail.getBoundingClientRect().width / rail.clientWidth) : 1;
      paySlideMax = Math.max(40, rail.clientWidth - kw - 10);
      paySlidePct = 0;
      rail.classList.add("is-sliding");
      const front = rail.querySelector("[data-pay-cta-front]");
      if (front) front.style.width = `${rail.clientWidth}px`;
      pauseDriftUntil = performance.now() + 12000;
      if (rail.setPointerCapture) {
        try { rail.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });
  });

  window.addEventListener("pointermove", (e) => {
    if (!activePayRail) return;
    const now = performance.now();
    const dt = Math.max(1, now - payLastT);
    payVelX = ((e.clientX - payLastX) / paySlideScale) / dt;
    payLastX = e.clientX;
    payLastT = now;
    const dx = Math.max(0, Math.min(paySlideMax, (e.clientX - paySlideStartX) / paySlideScale));
    paySlidePct = dx / paySlideMax;
    const knob = activePayRail.querySelector("[data-pay-knob]");
    const fill = activePayRail.querySelector("[data-pay-fill]");
    const kw = knob ? knob.offsetWidth : 34;
    if (knob) knob.style.transform = `translateX(${dx.toFixed(1)}px)`;
    if (fill) fill.style.setProperty("--wp-fill", `${(kw + 8 + dx).toFixed(1)}px`);
    activePayRail.setAttribute("aria-valuenow", String(Math.round(paySlidePct * 100)));
  });

  function finishPaySlide(cancelled = false) {
    if (!activePayRail) return;
    const rail = activePayRail;
    activePayRail = null;
    rail.classList.remove("is-sliding");
    const knob = rail.querySelector("[data-pay-knob]");
    const fill = rail.querySelector("[data-pay-fill]");

    if (!cancelled && (paySlidePct >= 0.78 || (paySlidePct >= 0.52 && payVelX > 0.65))) {
      commitPayTransfer();
    } else {
      if (knob) knob.style.transform = "translateX(0px)";
      if (fill) fill.style.setProperty("--wp-fill", "0px");
      rail.setAttribute("aria-valuenow", "0");
      if (!cancelled && paySlidePct < 0.04) {
        // Nudge hint instead of accidental ghost-click payment!
        payHint = "Desliza la perilla hasta el final →";
        playSwitchClick(1180);
        renderPay();
        if (knob) {
          knob.classList.remove("is-nudge");
          void knob.offsetWidth;
          knob.classList.add("is-nudge");
        }
        schedulePayTimer(() => { payHint = ""; renderPay(); }, 1800);
      }
    }
  }

  window.addEventListener("pointerup", () => finishPaySlide(false));
  window.addEventListener("pointercancel", () => finishPaySlide(true));

  // ---- INTERACTIVE SCRUB-TO-HEADER CHART (Widget 06: 20-Point Fritsch-Carlson Hover + Touch Drag Crosshair!) ----
  let activeFxBox = null;
  function scrubFxAt(box, clientX) {
    const r = box.getBoundingClientRect();
    const padRatio = (r.height || 96) < 62 ? 5 / Math.max(44, r.width) : 8 / Math.max(44, r.width);
    const raw = (clientX - r.left) / Math.max(1, r.width);
    const pct = Math.max(0, Math.min(1, (raw - padRatio) / Math.max(0.1, 1 - padRatio * 2)));
    const idx = Math.round(pct * 19);
    if (idx !== fxScrubIdx) {
      fxScrubIdx = idx;
      playSwitchClick(1180 + idx * 28);
      renderFX();
    }
  }

  gallery.querySelectorAll("[data-w-fx-scrub]").forEach((box) => {
    box.addEventListener("pointerdown", (e) => {
      if (targetZoom === 0 && !freeResize) return;
      const panel = box.closest(".curve-panel");
      if (panel && panel.classList.contains("is-side-peek")) return;
      e.stopPropagation();
      e.preventDefault();
      activeFxBox = box;
      if (box.setPointerCapture) { try { box.setPointerCapture(e.pointerId); } catch (_) {} }
      pauseDriftUntil = performance.now() + 12000;
      scrubFxAt(box, e.clientX);
    });
    box.addEventListener("pointermove", (e) => {
      if (targetZoom === 0 && !freeResize) return;
      const panel = box.closest(".curve-panel");
      if (panel && panel.classList.contains("is-side-peek")) return;
      if (activeFxBox === box || e.pointerType === "mouse") {
        pauseDriftUntil = performance.now() + 9000;
        scrubFxAt(box, e.clientX);
      }
    });
    box.addEventListener("pointerleave", () => {
      if (!activeFxBox && fxScrubIdx !== -1) {
        fxScrubIdx = -1;
        renderFX();
      }
    });
    box.addEventListener("pointercancel", () => {
      activeFxBox = null;
      if (fxScrubIdx !== -1) { fxScrubIdx = -1; renderFX(); }
    });
  });

  window.addEventListener("pointerup", () => {
    if (activeFxBox) {
      activeFxBox = null;
      if (fxScrubIdx !== -1) {
        fxScrubIdx = -1;
        renderFX();
      }
    }
  });

  // ---- RAUNO "FEEDBACK FIRST" WAVEFORM & EDGE HAIRLINE REAL AUDIO SCRUB + SWIPEABLE COVER DECK ----
  let activeMusicWave = null;
  let lastMusicScrubBar = -1;
  let activeMusicDeck = null;

  function showWavePreview(waveEl, clientX, commitSeek, retriggerAudio = false) {
    const r = waveEl.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
    const tr = MUSIC_TRACKS[musicTrack];
    const barIdx = Math.min(tr.wave.length - 1, Math.floor(pct * tr.wave.length));
    const block = waveEl.closest(".wm-wave-block");
    if (block) {
      block.classList.add("is-scrubbing");
      const tip = block.querySelector("[data-m-tip]");
      if (tip) {
        tip.textContent = fmtSec(pct * tr.durSec);
        tip.style.left = `${Math.max(10, Math.min(90, pct * 100)).toFixed(1)}%`;
      }
    }
    if (waveEl.hasAttribute("data-m-wave")) {
      waveEl.querySelectorAll("span").forEach((sp, i) => sp.classList.toggle("is-hover", i === barIdx));
    }
    if (commitSeek) {
      const barChanged = barIdx !== lastMusicScrubBar;
      if (barChanged) {
        lastMusicScrubBar = barIdx;
        playSwitchClick(1280 + barIdx * 16);
      }
      seekMusicTo(pct, { retrigger: retriggerAudio });
    }
  }

  function clearWavePreview(waveEl) {
    const block = waveEl.closest(".wm-wave-block");
    if (block) block.classList.remove("is-scrubbing");
    waveEl.querySelectorAll("span.is-hover").forEach((sp) => sp.classList.remove("is-hover"));
  }

  gallery.querySelectorAll("[data-w-m-scrub]").forEach((waveEl) => {
    waveEl.addEventListener("pointerdown", (e) => {
      if (targetZoom === 0 && !freeResize) return;
      const panel = waveEl.closest(".curve-panel");
      if (panel && panel.classList.contains("is-side-peek")) return;
      e.stopPropagation();
      e.preventDefault();
      activeMusicWave = waveEl;
      pauseDriftUntil = performance.now() + 12000;
      if (waveEl.setPointerCapture) { try { waveEl.setPointerCapture(e.pointerId); } catch (_) {} }
      showWavePreview(waveEl, e.clientX, true, true);
    });
    waveEl.addEventListener("pointermove", (e) => {
      if (targetZoom === 0 && !freeResize) return;
      const panel = waveEl.closest(".curve-panel");
      if (panel && panel.classList.contains("is-side-peek")) return;
      if (activeMusicWave === waveEl) {
        pauseDriftUntil = performance.now() + 12000;
        showWavePreview(waveEl, e.clientX, true, false);
      } else if (e.pointerType === "mouse") {
        showWavePreview(waveEl, e.clientX, false, false);
      }
    });
    waveEl.addEventListener("pointerleave", () => {
      if (activeMusicWave !== waveEl) clearWavePreview(waveEl);
    });
  });

  // Swipeable Horizontal Cover Deck (Flick Left/Right with Velocity OR Tap Center for Pure Cover-Only View!)
  gallery.querySelectorAll("[data-w-m-deck]").forEach((deck) => {
    deck.addEventListener("pointerdown", (e) => {
      if (targetZoom === 0 && !freeResize) return;
      const panel = deck.closest(".curve-panel");
      if (panel && panel.classList.contains("is-side-peek")) return;
      e.stopPropagation();
      const cardBtn = e.target.closest(".wm-deck-card");
      activeMusicDeck = {
        el: deck,
        startX: e.clientX,
        dx: 0,
        t0: performance.now(),
        cardPos: cardBtn ? cardBtn.dataset.pos : null,
        cardIdx: cardBtn ? Number(cardBtn.dataset.val) : null
      };
      deck.classList.add("is-dragging");
      pauseDriftUntil = performance.now() + 12000;
      if (deck.setPointerCapture) { try { deck.setPointerCapture(e.pointerId); } catch (_) {} }
    });
  });

  window.addEventListener("pointermove", (e) => {
    if (activeMusicWave) {
      pauseDriftUntil = performance.now() + 12000;
      showWavePreview(activeMusicWave, e.clientX, true, false);
      return;
    }
    if (activeMusicDeck) {
      pauseDriftUntil = performance.now() + 12000;
      const dx = Math.max(-120, Math.min(120, e.clientX - activeMusicDeck.startX));
      activeMusicDeck.dx = dx;
      activeMusicDeck.el.style.setProperty("--drag-x", `${dx.toFixed(1)}px`);
    }
  });

  window.addEventListener("pointerup", () => {
    if (activeMusicWave) {
      clearWavePreview(activeMusicWave);
      activeMusicWave = null;
      lastMusicScrubBar = -1;
    }
    if (activeMusicDeck) {
      const d = activeMusicDeck;
      activeMusicDeck = null;
      d.el.classList.remove("is-dragging");
      d.el.style.setProperty("--drag-x", "0px");
      const dt = Math.max(16, performance.now() - d.t0);
      const vel = Math.abs(d.dx) / dt; // px per ms
      if (Math.abs(d.dx) > 42 || (Math.abs(d.dx) > 16 && vel > 0.35)) {
        const dir = d.dx < 0 ? 1 : -1;
        playSwitchClick(dir > 0 ? 1420 : 1280);
        selectMusicTrack(getNextTrackIdx(dir), false, dir);
      } else if (Math.abs(d.dx) < 8) {
        if (d.cardPos === "0") {
          playSwitchClick(1640);
          musicCoverOnly = !musicCoverOnly;
          renderMusicWave();
        } else if (d.cardIdx !== null && d.cardIdx !== musicTrack) {
          playSwitchClick(1360);
          selectMusicTrack(d.cardIdx, false, d.cardPos === "1" ? 1 : -1);
        }
      }
    }
  });

  initMusicWaves();
  renderMusicWave();
  initDialTicks();
  renderDial();
  renderAuth();
  renderBooking();
  renderFX();
  renderTokens();
  renderPay();

  gallery.querySelectorAll(".ui-widget-panel").forEach((wp) => {
    wp.addEventListener("pointerenter", () => { hoveringWidget = true; });
    wp.addEventListener("pointerleave", () => { hoveringWidget = false; });
  });

  if (wrap) {
    wrap.addEventListener("pointerdown", (e) => {
      if (freeResize || freeDrag) return;
      const panel = e.target.closest(".curve-panel");
      if ((targetZoom === 1 || freeResize) && panel && !panel.classList.contains("is-side-peek") && e.target.closest("[data-w-ctrl], [data-w-input], [data-w-dial-drag], [data-w-pay-slide], [data-w-fx-scrub], [data-w-m-scrub], [data-w-m-deck]")) {
        pauseDriftUntil = performance.now() + 9000;
        return; // Let enlarged interactive widget controls respond cleanly without starting carousel drag!
      }
      startX = e.clientX;
      lastX = e.clientX;
      dragged = false;
      targetOffset = null;
    });

    wrap.addEventListener("click", (e) => {
      // Clicking dark empty space outside cards while zoomed smoothly dollies the 3D camera back out!
      if (performance.now() < suppressBackdropUntil) return;
      if (targetZoom === 1 && !dragged && !freeDrag && !e.target.closest(".curve-panel, #freeResizeFrame")) {
        setCameraZoom(false);
      }
    });

    window.addEventListener("pointermove", (e) => {
      if (startX === null || activeDialGauge || activePayRail || activeFxBox || activeMusicWave || activeMusicDeck || freeResize || freeDrag) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      offset -= dx / 180;
      if (Math.abs(e.clientX - startX) > 6) dragged = true;
      applyPositions();
    });

    window.addEventListener("pointerup", () => {
      if (startX !== null) {
        startX = null;
        if (targetZoom === 1 && dragged) {
          targetOffset = Math.round(offset); // Crisp snap to nearest widget when swiping while zoomed!
        }
        setTimeout(() => { dragged = false; }, 60);
      }
    });
  }

  panels.forEach((panel, idx) => {
    panel.addEventListener("click", (e) => {
      if (performance.now() < suppressBackdropUntil) { e.preventDefault(); e.stopPropagation(); return; }
      let diff = ((idx - offset) % n + n) % n;
      if (diff > n / 2) diff -= n;
      const isSide = Math.abs(diff) >= 0.45;

      // 1) Peeking blurred side card clicked -> ALWAYS rack-focus smoothly to it (staying zoomed if zoomed!)
      if (isSide) {
        if (dragged) { e.preventDefault(); return; }
        e.preventDefault();
        e.stopPropagation();
        targetOffset = offset + diff;
        pauseDriftUntil = performance.now() + (targetZoom === 1 ? 9999999 : 8000);
        return;
      }

      // 2) Active enlarged centered card controls/inputs/dial/sliders/chart -> live interaction ONLY when enlarged!
      if (targetZoom === 1 || freeResize) {
        if (panel.classList.contains("reel-panel")) {
          e.preventDefault();
          e.stopPropagation();
          const vid = panel.querySelector(".reel-video");
          if (vid) {
            if (!vid.getAttribute("src") && vid.dataset.reelSrc) {
              vid.src = vid.dataset.reelSrc;
              vid.addEventListener("loadeddata", () => panel.classList.add("is-video-ready"), { once: true });
            }
            if (vid.paused) {
              vid.muted = reelsMuted;
              vid.play().then(() => panel.classList.add("is-playing")).catch(() => {});
            } else {
              vid.pause();
              panel.classList.remove("is-playing");
            }
          }
          return;
        }
        if (e.target.closest("[data-w-input], [data-w-dial-drag], [data-w-pay-slide], [data-w-fx-scrub], [data-w-m-scrub], [data-w-m-deck]")) {
          e.stopPropagation();
          pauseDriftUntil = performance.now() + 12000;
          return;
        }
        const ctrl = e.target.closest("[data-w-ctrl]");
        if (ctrl) {
          e.preventDefault();
          e.stopPropagation();
          handleWidgetControl(ctrl, e);
          return;
        }
      }

      if (dragged) {
        e.preventDefault();
        return;
      }

      // 3) Clicking centered card body at rest -> smoothly dolly 3D camera IN!
      if (panel.classList.contains("ui-widget-panel") || panel.classList.contains("reel-panel")) {
        e.preventDefault();
        e.stopPropagation();
        if (targetZoom === 0) setCameraZoom(true);
      } else if (panel.dataset.case) {
        e.preventDefault();
        openCaseModal(panel.dataset.case);
      }
    });
  });

  // Always-on silky 60 FPS continuous slow drift + smooth 3D camera dolly interpolation (pauses cleanly when offscreen!)
  let galleryInView = true;
  let galleryRaf = null;
  let prevTime = performance.now();
  function animate(now) {
    if (!galleryInView) {
      galleryRaf = null;
      return;
    }
    const dt = Math.min(0.05, (now - prevTime) / 1000);
    prevTime = now;

    // Smooth camera dolly zoom interpolation (0 <-> 1, snaps crisply to 1.0 in ~420ms!)
    const zDelta = targetZoom - cameraZoom;
    if (Math.abs(zDelta) < 0.014) {
      cameraZoom = targetZoom;
    } else {
      cameraZoom += zDelta * Math.min(1, dt * 9.5);
    }

    if (targetOffset !== null) {
      const delta = targetOffset - offset;
      if (Math.abs(delta) < 0.004) {
        offset = targetOffset;
        targetOffset = null;
      } else {
        offset += delta * Math.min(1, dt * 8.2);
      }
    } else if (startX === null && !activeDialGauge && !activePayRail && !activeFxBox && !activeMusicWave && targetZoom === 0 && fanDone && !hoveringWidget && now > pauseDriftUntil) {
      offset += dt * 0.165;
    }

    const dirty = !fanDone
      || lastRenderedOffset === null
      || Math.abs(offset - lastRenderedOffset) > 0.0001
      || Math.abs(cameraZoom - lastRenderedZoom) > 0.0001
      || freeResize !== lastRenderedFree
      || window.innerWidth !== lastRenderedW;
    if (dirty) applyPositions(now);
    galleryRaf = requestAnimationFrame(animate);
  }

  if ("IntersectionObserver" in window) {
    const galPauseIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vis = entry.isIntersecting;
          if (vis && !galleryInView) {
            galleryInView = true;
            prevTime = performance.now();
            if (!galleryRaf) galleryRaf = requestAnimationFrame(animate);
          } else if (!vis) {
            galleryInView = false;
          }
        });
      },
      { threshold: 0.01, rootMargin: "160px 0px" }
    );
    galPauseIo.observe(gallery);
  }

  applyPositions();
  galleryRaf = requestAnimationFrame(animate);
  window.addEventListener("resize", applyPositions);
}

/* 2. Upper-Arch Interactive Roulette (Icons ONLY on Upper Arch, Disappear Below Horizon, Spinnable + Pull-Out Elastic!) */
function initRadialArc() {
  const stage = document.getElementById("wheelStage");
  const container = document.getElementById("arcNodes");
  if (!stage || !container) return;

  const origNodes = Array.from(container.querySelectorAll(".arc-node"));
  const origTotal = origNodes.length;

  function attachTimerSvg(node) {
    if (node.querySelector(".arc-timer-svg")) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "arc-timer-svg");
    svg.setAttribute("viewBox", "0 0 84 84");
    svg.innerHTML = `<rect class="arc-timer-track" x="3" y="3" width="78" height="78" rx="20" pathLength="100"></rect><rect class="arc-timer-progress" x="3" y="3" width="78" height="78" rx="20" pathLength="100"></rect>`;
    node.appendChild(svg);
  }

  // ZERO cloning! Use ONLY the real unique icons so NO logo ever appears twice on the arch!
  origNodes.forEach((orig, idx) => {
    orig.dataset.stepIdx = String(idx);
    attachTimerSvg(orig);
  });

  const nodes = origNodes;
  const total = nodes.length;
  const titleEl = document.getElementById("arcTitle");
  const descEl = document.getElementById("arcDesc");
  const toolsEl = document.getElementById("arcTools");

  const stepRad = (Math.PI * 2) / total;
  let wheelAngle = 0;
  let velocity = 0;
  let targetAngle = null;
  let spinning = false;
  let moved = false;
  let lastPointerX = 0;
  let activeIndex = -1;

  // 15-second hold timer when user clicks an icon (perimeter stroke drains smoothly!)
  const HOLD_MS = 15000;
  let holdStart = 0;
  let holdUntil = 0;
  let heldNode = null;

  // Pull-out state when user drags an icon off the arch
  let pulledNode = null;
  let pullStartX = 0;
  let pullStartY = 0;
  let pullBaseLeft = 0;
  let pullBaseTop = 0;
  let pullDX = 0;
  let pullDY = 0;
  let pullMode = null;

  function resetAllTimerStrokes() {
    nodes.forEach((n) => {
      const prog = n.querySelector(".arc-timer-progress");
      if (prog) prog.style.strokeDashoffset = "0";
    });
  }

  const mArcPrev = document.getElementById("mArcPrev");
  const mArcNext = document.getElementById("mArcNext");
  const mArcDots = document.getElementById("mArcDots");

  if (mArcDots) {
    mArcDots.innerHTML = Array.from({ length: origTotal }, (_, i) =>
      `<span class="m-arc-dot${i === 0 ? " active" : ""}" data-dot-idx="${i}"></span>`
    ).join("");
  }

  const arcStepsData = document.body.dataset.page === "creativo" ? CREATIVO_ARC_STEPS : ARC_STEPS;

  function updateText(logicalIndex) {
    if (logicalIndex === activeIndex) return;
    activeIndex = logicalIndex;
    const data = arcStepsData[logicalIndex];
    if (!data) return;
    nodes.forEach((n) => n.classList.toggle("active", Number(n.dataset.stepIdx) === logicalIndex));
    if (mArcDots) {
      mArcDots.querySelectorAll(".m-arc-dot").forEach((d, idx) => d.classList.toggle("active", idx === logicalIndex));
    }
    if (titleEl) {
      titleEl.innerHTML = data.titleHtml || data.title || "";
      titleEl.style.color = "";
    }
    if (descEl) descEl.textContent = data.desc;
    if (toolsEl) toolsEl.innerHTML = data.toolsHtml;
    const ptr = stage.querySelector(".arc-pointer");
    if (ptr) ptr.style.borderTopColor = data.color;
  }

  function stepArch(dir) {
    const cur = targetAngle !== null ? Math.round(targetAngle / stepRad) : Math.round(wheelAngle / stepRad);
    velocity = 0;
    targetAngle = (cur - dir) * stepRad;
    resetAllTimerStrokes();
    const targetLogical = (((-Math.round(targetAngle / stepRad)) % origTotal) + origTotal) % origTotal;
    heldNode = nodes[targetLogical] || null;
    holdStart = performance.now();
    holdUntil = holdStart + HOLD_MS;
    if (!archRaf) {
      archInView = true;
      archRaf = requestAnimationFrame(tickWheel);
    }
  }

  if (mArcPrev) mArcPrev.addEventListener("click", () => stepArch(-1));
  if (mArcNext) mArcNext.addEventListener("click", () => stepArch(1));

  const orbitSvg = stage.querySelector(".arc-orbit-svg");
  const orbitPath = orbitSvg ? orbitSvg.querySelector("path") : null;
  let archInView = window.innerWidth > 640;
  let archRaf = null;

  if ("IntersectionObserver" in window) {
    const archIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vis = entry.isIntersecting;
          if (vis && !archInView) {
            archInView = true;
            if (!archRaf) archRaf = requestAnimationFrame(tickWheel);
          } else if (!vis) {
            archInView = false;
          }
        });
      },
      { threshold: 0.02, rootMargin: "140px 0px" }
    );
    archIo.observe(stage);
  } else {
    archInView = true;
  }

  function renderArch() {
    const isMobile = window.innerWidth <= 640;
    const w = stage.clientWidth;
    const h = stage.clientHeight || (isMobile ? 370 : 468);
    const cx = w / 2;
    const halfNode = isMobile ? 28 : 36;
    const cy = isMobile ? 192 : 402;
    const rx = isMobile ? Math.min(w * 0.39, 140) : Math.min(w * 0.4, 344);
    const ry = isMobile ? 128 : 322;
    const spread = isMobile ? 0.88 : 0.72;
    const maxAbsTop = isMobile ? 1.62 : 2.26;

    if (orbitSvg && orbitPath) {
      if (isMobile) {
        const xL = (cx - rx).toFixed(1);
        const xR = (cx + rx).toFixed(1);
        orbitSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        orbitPath.setAttribute("d", `M ${xL} ${cy} A ${rx.toFixed(1)} ${ry} 0 0 1 ${xR} ${cy}`);
      } else {
        orbitSvg.setAttribute("viewBox", "0 0 920 486");
        orbitPath.setAttribute("d", "M 116 402 A 344 322 0 0 1 804 402");
      }
    }

    let topIdx = 0;
    let minDist = Infinity;

    nodes.forEach((node, i) => {
      let a = ((-Math.PI / 2 + wheelAngle + i * stepRad) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      let dTop = ((a + Math.PI / 2) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      const absTop = Math.abs(dTop);
      if (absTop < minDist) {
        minDist = absTop;
        topIdx = i;
      }

      if (node === pulledNode && pullMode === "pull") return;

      const displayAngle = -Math.PI / 2 + dTop * spread;
      const x = cx + rx * Math.cos(displayAngle) - halfNode;
      const y = cy + ry * Math.sin(displayAngle) - halfNode;
      node._ax = x;
      node._ay = y;

      if (absTop > maxAbsTop) {
        node.style.opacity = "0";
        node.style.pointerEvents = "none";
        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(0.45)`;
        return;
      }

      const heightRatio = Math.max(0, Math.cos(dTop * spread));
      const opacity = Math.max(0, Math.min(1, (maxAbsTop - absTop) / 0.5));
      const scale = (isMobile ? 0.72 : 0.74) + Math.pow(heightRatio, 1.3) * (isMobile ? 0.48 : 0.5);
      const tilt = Math.sin(dTop * spread) * (isMobile ? 16 : 20);

      node.style.opacity = opacity.toFixed(2);
      node.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
      node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(1)}deg)`;
      node.style.zIndex = String(Math.round(2 + heightRatio * 10));
    });

    updateText(topIdx % origTotal);
  }

  // Stage horizontal drag spins the arch smoothly on BOTH Desktop & Mobile!
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".arc-node")) return;
    spinning = true;
    moved = false;
    velocity = 0;
    targetAngle = null;
    lastPointerX = e.clientX;
  });

  // Per-node grab: pull outward on desktop or spin horizontally on desktop & mobile!
  nodes.forEach((node, idx) => {
    node.addEventListener("pointerdown", (e) => {
      if (window.innerWidth <= 640) {
        spinning = true;
        moved = false;
        velocity = 0;
        targetAngle = null;
        lastPointerX = e.clientX;
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      pulledNode = node;
      pullMode = null;
      pullStartX = e.clientX;
      pullStartY = e.clientY;
      lastPointerX = e.clientX;
      pullBaseLeft = node._ax || 0;
      pullBaseTop = node._ay || 0;
      pullDX = 0;
      pullDY = 0;
      moved = false;
      velocity = 0;
      targetAngle = null;
      node.classList.remove("spring-return");
    });

    node.addEventListener("click", (e) => {
      if (moved) {
        e.preventDefault();
        return;
      }
      const desired = -idx * stepRad;
      let diff = ((desired - wheelAngle) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      velocity = 0;
      targetAngle = wheelAngle + diff;

      // Lock active icon for 15 seconds with animated color-matched countdown perimeter stroke!
      resetAllTimerStrokes();
      heldNode = node;
      holdStart = performance.now();
      holdUntil = holdStart + HOLD_MS;
    });
  });

  window.addEventListener("pointermove", (e) => {
    if (spinning) {
      holdUntil = 0;
      heldNode = null;
      resetAllTimerStrokes();
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      if (Math.abs(dx) > 1) moved = true;
      const dAngle = dx * 0.0052;
      wheelAngle += dAngle;
      velocity = dAngle;
      return;
    }

    if (pulledNode) {
      const totalDX = e.clientX - pullStartX;
      const totalDY = e.clientY - pullStartY;
      if (!pullMode && Math.hypot(totalDX, totalDY) > 9) {
        moved = true;
        // If pulling notably up/down (off the arch), enter elastic pull-out mode; horizontal flick spins wheel!
        if (Math.abs(totalDY) > Math.abs(totalDX) * 0.7) {
          pullMode = "pull";
          pulledNode.classList.add("is-pulled");
        } else {
          pullMode = "spin";
          spinning = true;
          pulledNode = null;
          lastPointerX = e.clientX;
          return;
        }
      }
      if (pullMode === "pull") {
        // Completely free unrestricted drag anywhere on the screen -> snaps back elastically on release!
        pullDX = totalDX;
        pullDY = totalDY;
        pulledNode.style.transform = `translate3d(${(pullBaseLeft + pullDX).toFixed(1)}px, ${(pullBaseTop + pullDY).toFixed(1)}px, 0) scale(1.22) rotate(${Math.max(-24, Math.min(24, pullDX * 0.08)).toFixed(1)}deg)`;
      }
    }
  });

  window.addEventListener("pointerup", () => {
    if (spinning) {
      spinning = false;
      setTimeout(() => { moved = false; }, 60);
    }
    if (pulledNode) {
      const nodeToReturn = pulledNode;
      const wasPulled = pullMode === "pull";
      pulledNode = null;
      pullMode = null;
      nodeToReturn.classList.remove("is-pulled");
      if (wasPulled) {
        nodeToReturn.classList.add("spring-return");
        renderArch();
        setTimeout(() => nodeToReturn.classList.remove("spring-return"), 700);
      }
      setTimeout(() => { moved = false; }, 60);
    }
  });

  function tickWheel(now) {
    if (!archInView && !spinning && pullMode !== "pull" && targetAngle === null && Math.abs(velocity) < 0.002) {
      archRaf = null;
      return;
    }
    const isHolding = holdUntil > now;

    if (isHolding && heldNode) {
      const elapsed = Math.max(0, now - holdStart);
      const pct = Math.min(100, (elapsed / HOLD_MS) * 100);
      const prog = heldNode.querySelector(".arc-timer-progress");
      if (prog) prog.style.strokeDashoffset = pct.toFixed(2);
    } else if (heldNode) {
      heldNode = null;
      resetAllTimerStrokes();
    }

    if (targetAngle !== null) {
      const d = targetAngle - wheelAngle;
      if (Math.abs(d) < 0.004) {
        wheelAngle = targetAngle;
        targetAngle = null;
      } else {
        wheelAngle += d * (window.innerWidth <= 640 ? 0.24 : 0.14);
      }
    } else if (!spinning && pullMode !== "pull") {
      if (Math.abs(velocity) > 0.002) {
        wheelAngle += velocity;
        velocity *= 0.955;
      } else if (Math.abs(velocity) > 0) {
        velocity = 0;
        const nearestSlot = Math.round(wheelAngle / stepRad);
        targetAngle = nearestSlot * stepRad;
      } else if (!isHolding && archInView) {
        wheelAngle += 0.0018; // smooth continuous rainbow orbit on BOTH Desktop & Mobile (starts cleanly on Figma!)
      }
    }
    renderArch();
    archRaf = requestAnimationFrame(tickWheel);
  }

  updateText(0);
  renderArch();
  archRaf = requestAnimationFrame(tickWheel);
  window.addEventListener("resize", renderArch);
}

/* 3. Case Study Modal */
let lastModalTriggerEl = null;
function openCaseModal(caseKey) {
  const data = CASE_STUDIES[caseKey] || CREATIVE_BRANDS.find((b) => b.key === caseKey);
  const modal = document.getElementById("caseModal");
  if (!data || !modal) return;

  lastModalTriggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  document.getElementById("modalKicker").textContent = data.kicker;
  document.getElementById("modalTitle").textContent = data.title;
  const modalImg = document.getElementById("modalImg");
  modalImg.src = data.image;
  modalImg.alt = data.title;
  modalImg.classList.toggle("is-scroll-cover", data.format === "scroll");
  document.getElementById("modalChallenge").textContent = data.challenge;
  document.getElementById("modalRole").textContent = data.role;
  document.getElementById("modalImpact").textContent = data.impact;

  const stackEl = document.getElementById("modalStack");
  stackEl.innerHTML = data.stack.map((s) => `<span class="stack-chip">${s}</span>`).join("");

  [document.getElementById("modalLiveBtn"), document.getElementById("modalTopLiveBtn")].forEach((btn) => {
    if (!btn) return;
    if (data.liveUrl) {
      btn.href = data.liveUrl;
      btn.style.display = "inline-flex";
    } else {
      btn.style.display = "none";
    }
  });

  modal.hidden = false;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  const closeBtn = document.getElementById("modalCloseBtn");
  if (closeBtn) requestAnimationFrame(() => closeBtn.focus());
}

function closeCaseModal() {
  const modal = document.getElementById("caseModal");
  if (!modal || (!modal.classList.contains("open") && modal.hidden)) return;
  modal.classList.remove("open");
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastModalTriggerEl && typeof lastModalTriggerEl.focus === "function") {
    lastModalTriggerEl.focus();
    lastModalTriggerEl = null;
  }
}

function initModals() {
  document.querySelectorAll("[data-open-case]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("a.case-live-link")) return;
      openCaseModal(el.dataset.openCase);
    });
  });

  const modal = document.getElementById("caseModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  if (closeBtn) closeBtn.addEventListener("click", closeCaseModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCaseModal();
    });
    modal.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const focusables = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCaseModal();
  });
}

/* 4. Copy Email with Instant Visible Feedback (Desktop + Mobile) */
function initCopyEmail() {
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = "calderonjustomarvic@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        const mainLbl = btn.querySelector("span:not(.zine-contact-left)");
        const tag = btn.querySelector("small");
        if (mainLbl) {
          const prevMain = mainLbl.textContent;
          mainLbl.textContent = "✓ Copiado";
          setTimeout(() => { mainLbl.textContent = prevMain; }, 1800);
        }
        if (tag) {
          const prev = tag.textContent;
          tag.textContent = "¡Listo!";
          tag.style.color = "#34d399";
          setTimeout(() => {
            tag.textContent = prev;
            tag.style.color = "";
          }, 1800);
        }
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

/* 5. Progressive Smooth Scroll Reveal (Zero stuck-invisible sections) */
function initReveal() {
  const els = Array.from(document.querySelectorAll(".reveal"));
  if (!els.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  document.documentElement.classList.add("js-reveal");

  const revealIfInView = (el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100) {
      el.classList.add("visible");
      return true;
    }
    return false;
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "80px 0px" }
  );

  els.forEach((el) => {
    if (!revealIfInView(el)) io.observe(el);
  });
}

/* 6. Interactive 3D Hardware Showcase (Scroll-Opening MacBook <-> iPhone 16 Pro) */
/* Shared True-FLIP MacBook Zoom & Scroll-Driven Clamshell Lid Controller */
function createMacFlipZoomController({ stage, laptopWrap, macLid, zoomBtn, backdrop, canZoomIn, onBeforeZoom, onAfterRestore, onZoomStateChange }) {
  let isZoomed = false;
  let flipState = null;
  let zoomTimer = null;
  const hostSection = stage ? stage.closest(".section") : null;

  function setZoom(zoom) {
    if (!laptopWrap || !stage) return;
    if (zoomTimer) { clearTimeout(zoomTimer); zoomTimer = null; }
    if (zoom === isZoomed) return;
    isZoomed = zoom;

    if (zoom) {
      if (canZoomIn) canZoomIn();
      if (hostSection) hostSection.classList.add("is-mac-zoomed");
      if (macLid) {
        macLid.style.setProperty("--lid-angle", "0deg");
        macLid.classList.add("is-flat");
      }

      const first = laptopWrap.getBoundingClientRect();
      const sbw = window.innerWidth - document.documentElement.clientWidth;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const zoomScale = Math.min((vw * 0.86) / first.width, (vh * 0.82) / first.height, 1.56);
      const targetW = Math.round(first.width * zoomScale);

      document.body.style.paddingRight = sbw > 0 ? `${sbw}px` : "";
      document.body.style.overflow = "hidden";

      laptopWrap.style.transition = "none";
      stage.classList.add("is-zoomed", "phone-away");
      laptopWrap.classList.add("is-zoomed");
      laptopWrap.style.width = `${targetW}px`;
      laptopWrap.style.maxWidth = `${targetW}px`;
      laptopWrap.style.transform = "translate3d(-50%, -50%, 0) scale(1)";
      if (onBeforeZoom) onBeforeZoom();

      const last = laptopWrap.getBoundingClientRect();
      const invX = (first.left + first.width / 2) - (last.left + last.width / 2);
      const invY = (first.top + first.height / 2) - (last.top + last.height / 2);
      const invScale = first.width / last.width;
      flipState = { invX, invY, invScale };

      laptopWrap.style.transform = `translate3d(calc(-50% + ${invX.toFixed(1)}px), calc(-50% + ${invY.toFixed(1)}px), 0) scale(${invScale.toFixed(4)})`;
      void laptopWrap.offsetWidth;

      if (backdrop) backdrop.classList.add("open");
      laptopWrap.style.transition = "transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)";
      laptopWrap.style.transform = "translate3d(-50%, -50%, 0) scale(1)";
    } else {
      if (backdrop) backdrop.classList.remove("open");

      const st = flipState || { invX: 0, invY: 0, invScale: 0.7 };
      laptopWrap.style.transition = "transform 0.44s cubic-bezier(0.22, 1, 0.36, 1)";
      laptopWrap.style.transform = `translate3d(calc(-50% + ${st.invX.toFixed(1)}px), calc(-50% + ${st.invY.toFixed(1)}px), 0) scale(${st.invScale.toFixed(4)})`;

      setTimeout(() => {
        if (!isZoomed) stage.classList.remove("phone-away");
      }, 160);

      zoomTimer = setTimeout(() => {
        if (isZoomed) return;
        laptopWrap.style.transition = "none";
        laptopWrap.classList.remove("is-zoomed");
        stage.classList.remove("is-zoomed", "phone-away");
        if (hostSection) hostSection.classList.remove("is-mac-zoomed");
        laptopWrap.style.width = "";
        laptopWrap.style.maxWidth = "";
        laptopWrap.style.transform = "";
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";
        if (onAfterRestore) onAfterRestore();
        updateLidAngle();
        void laptopWrap.offsetWidth;
        laptopWrap.style.transition = "";
      }, 450);
    }

    if (onZoomStateChange) onZoomStateChange(isZoomed);
  }

  function updateLidAngle() {
    if (!macLid || !stage) return;
    if (isZoomed || window.innerWidth <= 640 || window.innerHeight > 1400) {
      macLid.style.setProperty("--lid-angle", "0deg");
      macLid.classList.add("is-flat");
      return;
    }
    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight;
    let openness = 1;

    const enterStart = vh * 1.02;
    const enterEnd = vh * 0.24;
    if (rect.top > enterEnd) {
      const t = Math.max(0, Math.min(1, (enterStart - rect.top) / (enterStart - enterEnd)));
      openness = t * t * (3 - 2 * t);
    }

    const exitStart = vh * 0.54;
    const exitEnd = -vh * 0.04;
    if (rect.bottom < exitStart) {
      const t = Math.max(0, Math.min(1, (rect.bottom - exitEnd) / (exitStart - exitEnd)));
      const exitOpen = t * t * (3 - 2 * t);
      openness = Math.min(openness, exitOpen);
    }

    const deg = -88 * (1 - openness);
    macLid.style.setProperty("--lid-angle", `${deg.toFixed(2)}deg`);
    macLid.classList.toggle("is-flat", openness >= 0.992);
  }

  if (zoomBtn) {
    zoomBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setZoom(!isZoomed);
    });
  }
  if (backdrop) {
    backdrop.addEventListener("click", () => {
      if (isZoomed) setZoom(false);
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isZoomed) setZoom(false);
  });

  let lidTicking = false;
  window.addEventListener("scroll", () => {
    if (!lidTicking) {
      lidTicking = true;
      requestAnimationFrame(() => {
        updateLidAngle();
        lidTicking = false;
      });
    }
  }, { passive: true });
  window.addEventListener("resize", updateLidAngle);

  return {
    setZoom,
    isZoomed: () => isZoomed,
    updateLidAngle
  };
}

function initHardwareShowcase() {
  const stage = document.getElementById("hardwareStage");
  const laptopFrame = document.getElementById("laptopFrame");
  if (!stage || !laptopFrame) return;

  const macLid = document.getElementById("macLid");
  const macViewport = document.getElementById("macViewport");
  const phoneFrame = document.getElementById("phoneFrame");
  const macUrlPill = document.getElementById("macUrlPill");
  const laptopLocal = document.getElementById("laptopLocalPreview");
  const phoneLocal = document.getElementById("phoneLocalPreview");

  const hwKicker = document.getElementById("hwKicker");
  const hwBrandLogo = document.getElementById("hwBrandLogo");
  const hwCounter = document.getElementById("hwCounter");
  const hwPrevBtn = document.getElementById("hwPrevBtn");
  const hwNextBtn = document.getElementById("hwNextBtn");
  const hwTitle = document.getElementById("hwTitle");
  const hwDesc = document.getElementById("hwDesc");
  const hwModalBtn = document.getElementById("hwModalBtn");
  const hwLiveLink = document.getElementById("hwLiveLink");
  const phoneSideTitle = document.getElementById("phoneSideTitle");
  const phoneSideDesc = document.getElementById("phoneSideDesc");
  const iphoneSleepProject = document.getElementById("iphoneSleepProject");
  const macSleepProject = document.getElementById("macSleepProject");

  // Animated Browser & Touch Navigation Elements
  const macCloseDot = document.getElementById("macCloseDot");
  const macProgressBar = document.getElementById("macProgressBar");
  const macNavCurtain = document.getElementById("macNavCurtain");
  const macCurtainUrl = document.getElementById("macCurtainUrl");
  const macEnterBadge = document.getElementById("macEnterBadge");
  const macGhostCursor = document.getElementById("macGhostCursor");

  const phoneNavOverlay = document.getElementById("phoneNavOverlay");
  const phoneProgressBar = document.getElementById("phoneProgressBar");
  const phoneUrlBox = document.getElementById("phoneUrlBox");
  const phoneUrlTyping = document.getElementById("phoneUrlTyping");
  const phoneGoBtn = document.getElementById("phoneGoBtn");
  const phoneTouchDot = document.getElementById("phoneTouchDot");

  const projTabs = Array.from(document.querySelectorAll(".proj-tab"));
  const modeBtns = Array.from(document.querySelectorAll("[data-set-mode]"));
  const modeLaptopBtn = document.getElementById("modeLaptopBtn");
  const modeMobileBtn = document.getElementById("modeMobileBtn");
  const mClayDeskImg = document.getElementById("mClayDeskImg");
  const mClayMobImg = document.getElementById("mClayMobImg");
  const mClayUrl = document.getElementById("mClayUrl");
  const shieldBtns = Array.from(stage.querySelectorAll("[data-hw-shield]"));
  const shieldExitBtns = Array.from(stage.querySelectorAll("[data-hw-shield-exit]"));

  const isCompactMobile = () => window.innerWidth <= 768;
  const PROJECT_ORDER = ["corales", "sig", "hotel_luca"];
  let activeProj = "corales";
  let currentMode = isCompactMobile() ? "mobile" : "laptop";
  let hwVisible = false;
  let navToken = 0;

  // Eagerly preload compact desktop/mobile captures so mobile tab swaps have zero blank frame
  PROJECT_ORDER.forEach((k) => {
    const item = CASE_STUDIES[k];
    if (!item) return;
    [item.deskImg, item.mobImg].forEach((src) => {
      if (!src) return;
      const pre = new Image();
      pre.src = src;
    });
  });

  function lockIframeInteraction() {
    stage.classList.remove("is-iframe-interactive");
    shieldExitBtns.forEach((btn) => { btn.hidden = true; });
  }

  function unlockIframeInteraction() {
    stage.classList.add("is-iframe-interactive");
    shieldExitBtns.forEach((btn) => { btn.hidden = false; });
  }

  shieldBtns.forEach((btn) => {
    btn.addEventListener("click", unlockIframeInteraction);
  });
  shieldExitBtns.forEach((btn) => {
    btn.addEventListener("click", lockIframeInteraction);
  });
  document.addEventListener("pointerdown", (e) => {
    if (stage.classList.contains("is-iframe-interactive") && !stage.contains(e.target)) {
      lockIframeInteraction();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && stage.classList.contains("is-iframe-interactive")) {
      lockIframeInteraction();
    }
  });

  const pagerEl = document.querySelector(".hw-pager");
  if (pagerEl) pagerEl.hidden = PROJECT_ORDER.length <= 1;

  function wait(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  function resetNavOverlays() {
    if (macNavCurtain) macNavCurtain.classList.remove("active");
    if (macGhostCursor) macGhostCursor.classList.remove("visible", "clicking");
    if (macUrlPill) macUrlPill.classList.remove("is-typing");
    if (macCurtainUrl) macCurtainUrl.classList.remove("is-typing");
    if (macEnterBadge) macEnterBadge.classList.remove("is-hit");
    if (macCloseDot) macCloseDot.classList.remove("is-pressed");
    if (macProgressBar) { macProgressBar.classList.remove("active"); macProgressBar.style.width = "0%"; }

    if (phoneNavOverlay) phoneNavOverlay.classList.remove("active");
    if (phoneTouchDot) phoneTouchDot.classList.remove("visible", "tapping");
    if (phoneFrame) phoneFrame.classList.remove("is-closing");
    if (phoneUrlBox) phoneUrlBox.classList.remove("is-typing");
    if (phoneUrlTyping) phoneUrlTyping.classList.remove("is-typing");
    if (phoneGoBtn) phoneGoBtn.classList.remove("is-hit");
    if (phoneProgressBar) { phoneProgressBar.classList.remove("active"); phoneProgressBar.style.width = "0%"; }
  }

  async function runLaptopNavSequence(cleanUrl, liveUrl, token) {
    resetNavOverlays();
    if (!macGhostCursor || !macNavCurtain) return;

    const screenEl = macGhostCursor.parentElement;
    const sw = screenEl ? screenEl.clientWidth : 640;
    const sh = screenEl ? screenEl.clientHeight : 390;

    // 1. Appear inside screen & glide to red close dot
    macGhostCursor.style.transition = "none";
    macGhostCursor.style.transform = `translate3d(${Math.round(sw * 0.56)}px, ${Math.round(sh * 0.48)}px, 0)`;
    void macGhostCursor.offsetWidth;
    macGhostCursor.style.transition = "";
    macGhostCursor.classList.add("visible");
    await wait(30);
    if (token !== navToken) return;

    macGhostCursor.style.transform = "translate3d(14px, 12px, 0)";
    await wait(290);
    if (token !== navToken) return;

    // 2. Click red close button -> close current site to dark new-tab curtain & start preloading new iframe!
    macGhostCursor.classList.add("clicking");
    if (macCloseDot) macCloseDot.classList.add("is-pressed");
    macNavCurtain.classList.add("active");
    if (macCurtainUrl) macCurtainUrl.textContent = "";
    if (macUrlPill) macUrlPill.textContent = "";
    if (laptopFrame && liveUrl) laptopFrame.src = liveUrl;
    if (phoneFrame && liveUrl) phoneFrame.src = liveUrl;
    await wait(160);
    if (token !== navToken) return;
    macGhostCursor.classList.remove("clicking");
    if (macCloseDot) macCloseDot.classList.remove("is-pressed");

    // 3. Glide to URL bar & click to focus
    macGhostCursor.style.transform = `translate3d(${Math.round(sw * 0.5)}px, 14px, 0)`;
    await wait(240);
    if (token !== navToken) return;

    macGhostCursor.classList.add("clicking");
    if (macUrlPill) macUrlPill.classList.add("is-typing");
    if (macCurtainUrl) macCurtainUrl.classList.add("is-typing");
    await wait(110);
    if (token !== navToken) return;
    macGhostCursor.classList.remove("clicking");

    // 4. Type new URL rapidly char-by-char in BOTH chrome pill & centered tab bar
    const charDelay = Math.max(10, Math.min(18, Math.floor(340 / Math.max(1, cleanUrl.length))));
    for (let i = 1; i <= cleanUrl.length; i++) {
      if (token !== navToken) return;
      const slice = cleanUrl.slice(0, i);
      if (macUrlPill) macUrlPill.textContent = slice;
      if (macCurtainUrl) macCurtainUrl.textContent = slice;
      await wait(charDelay);
    }

    // 5. Hit ENTER -> crimson progress bar sweeps across -> reveal live website!
    if (macEnterBadge) macEnterBadge.classList.add("is-hit");
    if (macUrlPill) macUrlPill.classList.remove("is-typing");
    if (macCurtainUrl) macCurtainUrl.classList.remove("is-typing");
    if (macProgressBar) {
      macProgressBar.style.width = "0%";
      macProgressBar.classList.add("active");
      requestAnimationFrame(() => { macProgressBar.style.width = "84%"; });
    }
    await wait(240);
    if (token !== navToken) return;

    if (macProgressBar) macProgressBar.style.width = "100%";
    macNavCurtain.classList.remove("active");
    macGhostCursor.classList.remove("visible");
    await wait(220);
    if (token !== navToken) return;
    resetNavOverlays();
  }

  async function runPhoneNavSequence(cleanUrl, liveUrl, token) {
    resetNavOverlays();
    if (!phoneTouchDot || !phoneNavOverlay) return;

    // 1. iOS fingertip dot appears at home bar & swipes UP to close current mobile site
    phoneTouchDot.style.transition = "none";
    phoneTouchDot.style.transform = "translate3d(142px, 578px, 0)";
    void phoneTouchDot.offsetWidth;
    phoneTouchDot.style.transition = "";
    phoneTouchDot.classList.add("visible", "tapping");
    await wait(40);
    if (token !== navToken) return;

    phoneTouchDot.style.transform = "translate3d(142px, 315px, 0)";
    if (phoneFrame) phoneFrame.classList.add("is-closing");
    await wait(160);
    if (token !== navToken) return;

    phoneNavOverlay.classList.add("active");
    if (phoneUrlTyping) phoneUrlTyping.textContent = "";
    if (phoneFrame && liveUrl) phoneFrame.src = liveUrl;
    if (laptopFrame && liveUrl && window.innerWidth > 640) laptopFrame.src = liveUrl;
    if (macUrlPill) macUrlPill.textContent = cleanUrl;
    phoneTouchDot.classList.remove("tapping");
    await wait(140);
    if (token !== navToken) return;

    // 2. Tap mobile Safari URL bar
    phoneTouchDot.style.transform = "translate3d(135px, 286px, 0)";
    await wait(220);
    if (token !== navToken) return;

    phoneTouchDot.classList.add("tapping");
    if (phoneUrlBox) phoneUrlBox.classList.add("is-typing");
    if (phoneUrlTyping) phoneUrlTyping.classList.add("is-typing");
    await wait(110);
    if (token !== navToken) return;
    phoneTouchDot.classList.remove("tapping");

    // 3. Type URL char-by-char
    const charDelay = Math.max(10, Math.min(18, Math.floor(330 / Math.max(1, cleanUrl.length))));
    for (let i = 1; i <= cleanUrl.length; i++) {
      if (token !== navToken) return;
      if (phoneUrlTyping) phoneUrlTyping.textContent = cleanUrl.slice(0, i);
      await wait(charDelay);
    }

    // 4. Move fingertip dot to "Ir ↵" and tap
    phoneTouchDot.style.transform = "translate3d(232px, 332px, 0)";
    await wait(180);
    if (token !== navToken) return;

    phoneTouchDot.classList.add("tapping");
    if (phoneGoBtn) phoneGoBtn.classList.add("is-hit");
    if (phoneUrlBox) phoneUrlBox.classList.remove("is-typing");
    if (phoneUrlTyping) phoneUrlTyping.classList.remove("is-typing");
    if (phoneProgressBar) {
      phoneProgressBar.style.width = "0%";
      phoneProgressBar.classList.add("active");
      requestAnimationFrame(() => { phoneProgressBar.style.width = "88%"; });
    }
    await wait(220);
    if (token !== navToken) return;

    if (phoneProgressBar) phoneProgressBar.style.width = "100%";
    if (phoneFrame) phoneFrame.classList.remove("is-closing");
    phoneNavOverlay.classList.remove("active");
    phoneTouchDot.classList.remove("visible", "tapping");
    await wait(220);
    if (token !== navToken) return;
    resetNavOverlays();
  }

  function scaleLaptopIframe() {
    if (!macViewport || !laptopFrame) return;
    const vw = macViewport.clientWidth;
    const vh = macViewport.clientHeight;
    if (!vw || !vh) return;
    const scale = vw / 1280;
    laptopFrame.style.transform = `scale(${scale.toFixed(4)})`;
    laptopFrame.style.height = `${Math.ceil(vh / scale)}px`;
  }

  function scaleMobileIframe() {
    if (!phoneFrame) return;
    const vp = phoneFrame.parentElement;
    if (window.innerWidth <= 640 && vp) {
      const vw = vp.clientWidth;
      const vh = vp.clientHeight;
      if (!vw || !vh) return;
      const scale = vw / 390;
      phoneFrame.style.width = "390px";
      phoneFrame.style.transform = `scale(${scale.toFixed(4)})`;
      phoneFrame.style.height = `${Math.ceil(vh / scale)}px`;
    } else {
      phoneFrame.style.width = "";
      phoneFrame.style.transform = "";
      phoneFrame.style.height = "";
    }
  }

  const mobileUrlPill = document.getElementById("mobileUrlPill");

  function hydrateActiveIframe(url) {
    if (!url || !hwVisible || isCompactMobile()) return;
    if (currentMode === "mobile") {
      if (phoneFrame && phoneFrame.src !== url && phoneFrame.src !== url + "/") phoneFrame.src = url;
    } else {
      if (laptopFrame && laptopFrame.src !== url && laptopFrame.src !== url + "/") laptopFrame.src = url;
    }
  }

  function setMode(mode) {
    currentMode = mode;
    stage.dataset.mode = mode;
    lockIframeInteraction();
    if (modeLaptopBtn) modeLaptopBtn.classList.toggle("active", mode === "laptop");
    if (modeMobileBtn) modeMobileBtn.classList.toggle("active", mode === "mobile");
    hwVisible = true;
    const data = CASE_STUDIES[activeProj];
    if (data && data.liveUrl && !isCompactMobile()) hydrateActiveIframe(data.liveUrl);
    if (mode === "laptop") requestAnimationFrame(scaleLaptopIframe);
    if (mode === "mobile") requestAnimationFrame(scaleMobileIframe);
  }

  function selectProject(key, autoSwitchDevice = true, animateNav = false) {
    const data = CASE_STUDIES[key];
    if (!data) return;
    const isSame = activeProj === key;
    activeProj = key;
    const orderIdx = PROJECT_ORDER.indexOf(key);
    lockIframeInteraction();

    projTabs.forEach((t) => {
      const isActive = t.dataset.proj === key;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });

    if (hwBrandLogo && data.logoHtml) hwBrandLogo.innerHTML = data.logoHtml;
    if (hwCounter && orderIdx !== -1) hwCounter.textContent = `0${orderIdx + 1} / 0${PROJECT_ORDER.length}`;
    if (iphoneSleepProject) iphoneSleepProject.textContent = data.shortName || data.title;
    if (macSleepProject) macSleepProject.textContent = data.shortName || data.title;
    if (hwKicker) hwKicker.textContent = data.kicker;
    if (hwTitle) hwTitle.textContent = data.title;
    if (hwDesc) hwDesc.textContent = data.impact;
    if (phoneSideTitle) phoneSideTitle.textContent = data.title;
    if (phoneSideDesc) phoneSideDesc.textContent = data.role;

    if (mClayDeskImg && data.deskImg) {
      mClayDeskImg.src = data.deskImg;
      mClayDeskImg.alt = `Vista escritorio — ${data.title}`;
    }
    if (mClayMobImg && data.mobImg) {
      mClayMobImg.src = data.mobImg;
      mClayMobImg.alt = `Vista móvil — ${data.title}`;
    }

    const cleanUrl = data.liveUrl ? data.liveUrl.replace(/^https?:\/\//, "") : "";
    if (mClayUrl) mClayUrl.textContent = cleanUrl;
    if (mobileUrlPill) mobileUrlPill.textContent = cleanUrl;

    if (data.liveUrl) {
      if (hwLiveLink) {
        hwLiveLink.href = data.liveUrl;
        hwLiveLink.style.display = "inline-flex";
      }

      if (!isCompactMobile() && animateNav && !isSame) {
        navToken += 1;
        if (currentMode === "mobile") {
          runPhoneNavSequence(cleanUrl, data.liveUrl, navToken);
        } else {
          runLaptopNavSequence(cleanUrl, data.liveUrl, navToken);
        }
      } else {
        navToken += 1;
        resetNavOverlays();
        if (!isCompactMobile()) hydrateActiveIframe(data.liveUrl);
        if (macUrlPill) macUrlPill.textContent = cleanUrl;
      }
    }
  }

  function stepProject(dir) {
    const idx = PROJECT_ORDER.indexOf(activeProj);
    const nextIdx = (idx + dir + PROJECT_ORDER.length) % PROJECT_ORDER.length;
    selectProject(PROJECT_ORDER[nextIdx], false, true);
  }

  projTabs.forEach((btn) => {
    btn.addEventListener("click", () => selectProject(btn.dataset.proj, true));
  });

  if (hwPrevBtn) hwPrevBtn.addEventListener("click", () => stepProject(-1));
  if (hwNextBtn) hwNextBtn.addEventListener("click", () => stepProject(1));

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.setMode));
  });

  if (hwModalBtn) {
    hwModalBtn.addEventListener("click", () => openCaseModal(activeProj));
  }

  const flipZoom = createMacFlipZoomController({
    stage,
    laptopWrap: document.getElementById("laptopWrap"),
    macLid,
    zoomBtn: document.getElementById("macZoomBtn"),
    backdrop: document.getElementById("laptopZoomBackdrop"),
    canZoomIn: () => { if (currentMode !== "laptop") setMode("laptop"); },
    onBeforeZoom: scaleLaptopIframe,
    onAfterRestore: scaleLaptopIframe
  });

  window.addEventListener("resize", () => {
    if (isCompactMobile()) {
      lockIframeInteraction();
    } else {
      const data = CASE_STUDIES[activeProj];
      if (hwVisible && data && data.liveUrl) hydrateActiveIframe(data.liveUrl);
      scaleLaptopIframe();
      scaleMobileIframe();
    }
  });

  if ("IntersectionObserver" in window) {
    const hwIo = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        hwVisible = true;
        const data = CASE_STUDIES[activeProj];
        if (!isCompactMobile() && data && data.liveUrl) hydrateActiveIframe(data.liveUrl);
        hwIo.disconnect();
      }
    }, { rootMargin: "350px 0px" });
    hwIo.observe(stage);
  } else {
    hwVisible = true;
  }

  selectProject(activeProj, false);
  currentMode = isCompactMobile() ? "mobile" : "laptop";
  stage.dataset.mode = currentMode;
  if (modeLaptopBtn) modeLaptopBtn.classList.toggle("active", currentMode === "laptop");
  if (modeMobileBtn) modeMobileBtn.classList.toggle("active", currentMode === "mobile");
  if (!isCompactMobile()) {
    scaleLaptopIframe();
    scaleMobileIframe();
    flipZoom.updateLidAngle();
  }
}

/* 6B. Brand Covers Grid + Fullscreen Presentation Viewer (creativo-ia.html) */
function initBrandingShowcase() {
  const coversGrid = document.getElementById("brandCoversGrid");
  const viewer = document.getElementById("brandFsViewer");
  if (!coversGrid || !viewer || !CREATIVE_BRANDS.length) return;

  const progressEl = document.getElementById("brandFsProgress");
  const backBtn = document.getElementById("brandFsBackBtn");
  const closeBtn = document.getElementById("brandFsCloseBtn");
  const titleEl = document.getElementById("brandFsTitle");
  const kickerEl = document.getElementById("brandFsKicker");

  const scrollPane = document.getElementById("brandFsScrollPane");
  const scrollImg = document.getElementById("brandFsScrollImg");
  const nextBrandScrollBtn = document.getElementById("brandFsNextBrandScroll");
  const nextBrandScrollTxt = document.getElementById("brandFsNextBrandScrollTxt");

  const slidePane = document.getElementById("brandFsSlidePane");
  const slideImg = document.getElementById("brandFsSlideImg");
  const slideCaption = document.getElementById("brandFsSlideCaption");
  const stagePrevBtn = document.getElementById("brandFsStagePrev");
  const stageNextBtn = document.getElementById("brandFsStageNext");

  const infoToggleBtn = document.getElementById("brandFsInfoToggle");
  const infoPlusEl = document.getElementById("brandFsInfoPlus");
  const drawerEl = document.getElementById("brandFsDrawer");
  const drawerCloseBtn = document.getElementById("brandFsDrawerClose");
  const descEl = document.getElementById("brandFsDesc");
  const drawerSwatchesEl = document.getElementById("brandFsSwatches");
  const drawerStackEl = document.getElementById("brandFsStack");
  const challengeEl = document.getElementById("brandFsChallenge");
  const roleEl = document.getElementById("brandFsRole");
  const impactEl = document.getElementById("brandFsImpact");
  const behanceLink = document.getElementById("brandFsBehanceLink");

  const dockPrevBtn = document.getElementById("brandFsDockPrev");
  const dockChaptersBtn = document.getElementById("brandFsDockChaptersBtn");
  const dockNameEl = document.getElementById("brandFsDockName");
  const dockCounterEl = document.getElementById("brandFsDockCounter");
  const dockNextBtn = document.getElementById("brandFsDockNext");
  const dockNextTxtEl = document.getElementById("brandFsDockNextTxt");
  const dockNextArrowEl = document.getElementById("brandFsDockNextArrow");

  const indexPop = document.getElementById("brandFsIndexPop");
  const indexCloseBtn = document.getElementById("brandFsIndexClose");
  const indexBrandsEl = document.getElementById("brandFsIndexBrands");
  const indexSlidesWrap = document.getElementById("brandFsIndexSlidesWrap");
  const indexSlidesEl = document.getElementById("brandFsIndexSlides");

  let activeBrandIdx = 0;
  let activeSlideIdx = 0;
  let lastTriggerEl = null;
  let historyPushed = false;
  let ignoringPop = false;

  const pad2 = (n) => (n < 10 ? `0${n}` : String(n));

  async function copyHexColor(hex, el) {
    try {
      await navigator.clipboard.writeText(hex);
      const prevTitle = el.title;
      el.title = `Copiado ${hex}`;
      el.style.outline = "2px solid #ffffff";
      setTimeout(() => {
        el.title = prevTitle;
        el.style.outline = "";
      }, 1100);
    } catch {}
  }

  function renderCoverCards() {
    coversGrid.innerHTML = CREATIVE_BRANDS.map((brand, idx) => {
      const isScroll = brand.format === "scroll";
      const fmtBadge = isScroll ? "MANUAL COMPLETO ↓" : `${pad2((brand.slides || []).length)} LÁMINAS →`;
      const swatchesHtml = (brand.swatches || [])
        .map(
          (hex) =>
            `<button type="button" class="brand-dot-swatch" data-copy-hex="${hex}" title="Copiar color ${hex}" aria-label="Copiar color ${hex}" style="background:${hex}"></button>`
        )
        .join("");
      const visualBlock = `
        <div class="brand-cover-top">
          <span class="brand-cover-kicker">${brand.kicker}</span>
          <span class="brand-cover-fmt">${fmtBadge}</span>
        </div>
        <div class="brand-cover-media">
          <img class="brand-cover-img${isScroll ? " is-scroll-cover" : ""}" src="${brand.image}" alt="${brand.title} — Portada" loading="eager" decoding="async" />
          <span class="brand-cover-fs-badge">Pantalla completa ⛶</span>
        </div>`;
      const infoBlock = `
        <div class="brand-cover-body">
          <div>
            <div class="brand-cover-meta-row">
              <div class="brand-cover-brandmark"><span>${brand.shortName.toUpperCase()}</span></div>
              <div class="brand-inline-swatches" aria-label="Paleta de color">${swatchesHtml}</div>
            </div>
            <h3 class="brand-cover-title">${brand.title}</h3>
            <p class="brand-cover-desc">${brand.desc}</p>
          </div>
          <div class="brand-cover-actions">
            <button type="button" class="brand-cover-open-btn" data-open-brand="${idx}">
              <span>Abrir presentación</span>
              <span aria-hidden="true">⛶</span>
            </button>
          </div>
        </div>`;

      return idx === 0
        ? `<article class="brand-cover-card is-featured" data-brand-card="${idx}"><div class="brand-cover-visual-col">${visualBlock}</div>${infoBlock}</article>`
        : `<article class="brand-cover-card" data-brand-card="${idx}">${visualBlock}${infoBlock}</article>`;
    }).join("");
  }

  function setDrawerOpen(open) {
    if (!drawerEl || !infoToggleBtn) return;
    drawerEl.hidden = !open;
    infoToggleBtn.setAttribute("aria-expanded", String(open));
    if (infoPlusEl) infoPlusEl.textContent = open ? "−" : "+";
  }

  function setIndexOpen(open) {
    if (!indexPop || !dockChaptersBtn) return;
    indexPop.hidden = !open;
    dockChaptersBtn.setAttribute("aria-expanded", String(open));
  }

  function updateScrollProgress() {
    const brand = CREATIVE_BRANDS[activeBrandIdx];
    if (!brand || brand.format !== "scroll" || !scrollPane) return;
    const maxScroll = Math.max(0, scrollPane.scrollHeight - scrollPane.clientHeight);
    const pct = maxScroll > 4 ? Math.min(100, Math.round((scrollPane.scrollTop / maxScroll) * 100)) : 0;
    const atEnd = maxScroll > 4 && pct >= 95;
    if (progressEl) progressEl.style.width = `${Math.max(8, pct)}%`;
    if (dockCounterEl) dockCounterEl.textContent = `MANUAL · ${pct}%`;
    if (dockNextTxtEl) dockNextTxtEl.textContent = atEnd ? "Inicio" : "Bajar";
    if (dockNextArrowEl) dockNextArrowEl.textContent = atEnd ? "↑" : "↓";
  }

  function renderIndexPopover() {
    if (indexBrandsEl) {
      indexBrandsEl.innerHTML = CREATIVE_BRANDS.map((b, i) => {
        const tag = b.format === "scroll" ? "↓" : `${pad2((b.slides || []).length)}p`;
        return `<button type="button" class="brand-fs-idx-brand${i === activeBrandIdx ? " active" : ""}" data-jump-brand="${i}"><span>${pad2(i + 1)} · ${b.shortName}</span><span>${tag}</span></button>`;
      }).join("");
    }
    const brand = CREATIVE_BRANDS[activeBrandIdx];
    const hasSlides = brand && brand.format === "slides" && (brand.slides || []).length > 0;
    if (indexSlidesWrap) indexSlidesWrap.hidden = !hasSlides;
    if (hasSlides && indexSlidesEl) {
      indexSlidesEl.innerHTML = brand.slides
        .map(
          (s, si) =>
            `<button type="button" class="brand-fs-idx-slide${si === activeSlideIdx ? " active" : ""}" data-jump-slide="${si}">${pad2(si + 1)} · ${s.label}</button>`
        )
        .join("");
    }
  }

  function renderSlide(idx) {
    const brand = CREATIVE_BRANDS[activeBrandIdx];
    const slides = (brand && brand.slides) || [];
    if (!slides.length) return;
    activeSlideIdx = ((idx % slides.length) + slides.length) % slides.length;
    const slide = slides[activeSlideIdx];
    if (slideImg) {
      slideImg.src = slide.src;
      slideImg.alt = `${brand.title} — ${slide.label}`;
    }
    const statText = `${pad2(activeSlideIdx + 1)} / ${pad2(slides.length)} · ${slide.label.toUpperCase()}`;
    if (slideCaption) slideCaption.textContent = statText;
    if (dockCounterEl) dockCounterEl.textContent = statText;
    if (progressEl) progressEl.style.width = `${Math.round(((activeSlideIdx + 1) / slides.length) * 100)}%`;
    renderIndexPopover();
  }

  function loadBrandInViewer(brandIdx, slideIdx = 0) {
    const total = CREATIVE_BRANDS.length;
    activeBrandIdx = ((brandIdx % total) + total) % total;
    const brand = CREATIVE_BRANDS[activeBrandIdx];
    const isScroll = brand.format === "scroll";

    if (titleEl) titleEl.textContent = brand.title;
    if (kickerEl) kickerEl.textContent = brand.kicker;
    if (dockNameEl) dockNameEl.textContent = brand.shortName.toUpperCase();

    if (descEl) descEl.textContent = brand.desc;
    if (challengeEl) challengeEl.textContent = brand.challenge;
    if (roleEl) roleEl.textContent = brand.role;
    if (impactEl) impactEl.textContent = brand.impact;
    if (drawerStackEl) {
      drawerStackEl.innerHTML = (brand.stack || []).map((s) => `<span class="stack-chip">${s}</span>`).join("");
    }
    if (drawerSwatchesEl) {
      drawerSwatchesEl.innerHTML = (brand.swatches || [])
        .map((hex) => `<button type="button" class="brand-fs-swatch-pill" data-copy-hex="${hex}" title="Copiar ${hex}"><i style="background:${hex}"></i><span>${hex}</span></button>`)
        .join("");
    }
    if (behanceLink) {
      behanceLink.href = brand.liveUrl || "https://www.behance.net/marvicjusto";
    }

    scrollPane.hidden = !isScroll;
    slidePane.hidden = isScroll;
    setIndexOpen(false);

    const nextBrand = CREATIVE_BRANDS[(activeBrandIdx + 1) % total];
    if (nextBrandScrollTxt && nextBrand) nextBrandScrollTxt.textContent = `${nextBrand.shortName} · ${nextBrand.title}`;

    if (isScroll) {
      if (dockPrevBtn) {
        dockPrevBtn.textContent = "↑";
        dockPrevBtn.title = "Subir bloque";
      }
      if (dockNextTxtEl) dockNextTxtEl.textContent = "Bajar";
      if (dockNextArrowEl) dockNextArrowEl.textContent = "↓";
      if (scrollImg) {
        scrollImg.src = brand.scrollImage || brand.image;
        scrollImg.alt = `${brand.title} — Manual completo`;
      }
      scrollPane.scrollTo({ top: 0, behavior: "instant" });
      if (dockCounterEl) dockCounterEl.textContent = "MANUAL · 0%";
      if (progressEl) progressEl.style.width = "8%";
      renderIndexPopover();
      requestAnimationFrame(updateScrollProgress);
    } else {
      if (dockPrevBtn) {
        dockPrevBtn.textContent = "←";
        dockPrevBtn.title = "Lámina anterior";
      }
      if (dockNextTxtEl) dockNextTxtEl.textContent = "Siguiente";
      if (dockNextArrowEl) dockNextArrowEl.textContent = "→";
      renderSlide(slideIdx);
    }
  }

  function openViewer(brandIdx, triggerEl = null) {
    lastTriggerEl = triggerEl instanceof HTMLElement ? triggerEl : document.activeElement;
    setDrawerOpen(false);
    setIndexOpen(false);
    loadBrandInViewer(brandIdx, 0);
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    if (!historyPushed) {
      try {
        history.pushState({ __brandFsViewer: true }, "");
        historyPushed = true;
      } catch {}
    }
    if (closeBtn) requestAnimationFrame(() => closeBtn.focus());
  }

  function closeViewer(fromPopstate = false) {
    if (viewer.hidden) return;
    setDrawerOpen(false);
    setIndexOpen(false);
    viewer.hidden = true;
    document.body.style.overflow = "";
    if (!fromPopstate && historyPushed) {
      historyPushed = false;
      try {
        if (history.state && history.state.__brandFsViewer) {
          ignoringPop = true;
          history.back();
        }
      } catch {}
    } else {
      historyPushed = false;
    }
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function stepViewer(dir) {
    const brand = CREATIVE_BRANDS[activeBrandIdx];
    if (!brand) return;
    if (brand.format === "slides") {
      renderSlide(activeSlideIdx + dir);
      return;
    }
    const maxScroll = Math.max(0, scrollPane.scrollHeight - scrollPane.clientHeight);
    if (maxScroll <= 4) return;
    const stepPx = Math.max(200, Math.round(scrollPane.clientHeight * 0.78));
    if (dir > 0) {
      if (scrollPane.scrollTop >= maxScroll - 16) {
        scrollPane.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        scrollPane.scrollTo({ top: Math.min(maxScroll, scrollPane.scrollTop + stepPx), behavior: "smooth" });
      }
    } else {
      scrollPane.scrollTo({ top: Math.max(0, scrollPane.scrollTop - stepPx), behavior: "smooth" });
    }
  }

  renderCoverCards();

  coversGrid.addEventListener("click", (e) => {
    const swatch = e.target.closest("[data-copy-hex]");
    if (swatch) {
      e.stopPropagation();
      copyHexColor(swatch.dataset.copyHex, swatch);
      return;
    }
    const card = e.target.closest("[data-brand-card]");
    if (!card) return;
    openViewer(Number(card.dataset.brandCard), e.target.closest("button") || card);
  });

  if (scrollPane) scrollPane.addEventListener("scroll", updateScrollProgress, { passive: true });
  if (scrollImg) scrollImg.addEventListener("load", updateScrollProgress);

  if (backBtn) backBtn.addEventListener("click", () => closeViewer(false));
  if (closeBtn) closeBtn.addEventListener("click", () => closeViewer(false));
  if (infoToggleBtn) infoToggleBtn.addEventListener("click", () => setDrawerOpen(drawerEl.hidden));
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", () => setDrawerOpen(false));
  if (drawerSwatchesEl) {
    drawerSwatchesEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy-hex]");
      if (btn) copyHexColor(btn.dataset.copyHex, btn);
    });
  }

  if (stagePrevBtn) stagePrevBtn.addEventListener("click", () => stepViewer(-1));
  if (stageNextBtn) stageNextBtn.addEventListener("click", () => stepViewer(1));
  if (slideImg) slideImg.addEventListener("click", () => stepViewer(1));
  if (dockPrevBtn) dockPrevBtn.addEventListener("click", () => stepViewer(-1));
  if (dockNextBtn) dockNextBtn.addEventListener("click", () => stepViewer(1));
  if (nextBrandScrollBtn) {
    nextBrandScrollBtn.addEventListener("click", () => loadBrandInViewer(activeBrandIdx + 1, 0));
  }

  if (dockChaptersBtn) dockChaptersBtn.addEventListener("click", () => setIndexOpen(indexPop.hidden));
  if (indexCloseBtn) indexCloseBtn.addEventListener("click", () => setIndexOpen(false));
  if (indexPop) {
    indexPop.addEventListener("click", (e) => {
      const bBtn = e.target.closest("[data-jump-brand]");
      if (bBtn) {
        loadBrandInViewer(Number(bBtn.dataset.jumpBrand), 0);
        return;
      }
      const sBtn = e.target.closest("[data-jump-slide]");
      if (sBtn) {
        renderSlide(Number(sBtn.dataset.jumpSlide));
        setIndexOpen(false);
      }
    });
  }

  // Horizontal touch swipe inside slide presentation only
  if (slidePane) {
    let sx = 0;
    let sy = 0;
    slidePane.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    slidePane.addEventListener("touchend", (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        stepViewer(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  window.addEventListener("popstate", () => {
    if (ignoringPop) {
      ignoringPop = false;
      return;
    }
    if (!viewer.hidden) {
      if (indexPop && !indexPop.hidden) {
        setIndexOpen(false);
        try {
          history.pushState({ __brandFsViewer: true }, "");
          historyPushed = true;
        } catch {}
        return;
      }
      if (drawerEl && !drawerEl.hidden) {
        setDrawerOpen(false);
        try {
          history.pushState({ __brandFsViewer: true }, "");
          historyPushed = true;
        } catch {}
        return;
      }
      closeViewer(true);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (viewer.hidden) return;
    if (e.key === "Escape") {
      if (indexPop && !indexPop.hidden) { setIndexOpen(false); return; }
      if (drawerEl && !drawerEl.hidden) { setDrawerOpen(false); return; }
      closeViewer(false);
      return;
    }
    const brand = CREATIVE_BRANDS[activeBrandIdx];
    if (!brand) return;
    if (brand.format === "slides" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      e.preventDefault();
      stepViewer(e.key === "ArrowRight" ? 1 : -1);
    } else if (brand.format === "scroll" && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "PageDown" || e.key === "PageUp")) {
      e.preventDefault();
      stepViewer(e.key === "ArrowDown" || e.key === "PageDown" ? 1 : -1);
    }
  });
}

/* 6C. Interactive Rebrand Before/After Curtain + Social Media Wall & Lightbox */
function initSocialStudio() {
  const compare = document.getElementById("rebrandCompare");
  const grid = document.getElementById("socialWallGrid");
  const filtersEl = document.getElementById("socialFilters");
  const countEl = document.getElementById("socialCountBadge");

  const lbEl = document.getElementById("socialLightbox");
  const lbBadge = document.getElementById("socialLbBadge");
  const lbTitle = document.getElementById("socialLbTitle");
  const lbCount = document.getElementById("socialLbCount");
  const lbImg = document.getElementById("socialLbImg");
  const lbPrev = document.getElementById("socialLbPrev");
  const lbNext = document.getElementById("socialLbNext");
  const lbClose = document.getElementById("socialLbClose");

  // 1. Tactile Before / After Rebrand Slider
  if (compare) {
    let dragging = false;
    let pct = 50;

    function setSplit(nextPct) {
      pct = Math.max(8, Math.min(92, nextPct));
      compare.style.setProperty("--split", `${pct.toFixed(1)}%`);
      compare.setAttribute("aria-valuenow", String(Math.round(pct)));
    }

    function updateFromPointer(clientX) {
      const rect = compare.getBoundingClientRect();
      if (!rect.width) return;
      setSplit(((clientX - rect.left) / rect.width) * 100);
    }

    compare.addEventListener("pointerdown", (e) => {
      dragging = true;
      compare.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX);
    });
    compare.addEventListener("pointermove", (e) => {
      if (dragging) updateFromPointer(e.clientX);
    });
    const endDrag = () => { dragging = false; };
    compare.addEventListener("pointerup", endDrag);
    compare.addEventListener("pointercancel", endDrag);
    compare.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); setSplit(pct - 5); }
      if (e.key === "ArrowRight") { e.preventDefault(); setSplit(pct + 5); }
    });
  }

  // 2. Niche Filterable Social Media Grid + Lightbox
  if (!grid || !CREATIVE_SOCIAL_POSTS.length) return;
  let activeCat = "all";
  let currentList = CREATIVE_SOCIAL_POSTS.slice();
  let lbIdx = 0;

  function renderPosts(cat) {
    activeCat = cat;
    currentList = cat === "all"
      ? CREATIVE_SOCIAL_POSTS.slice()
      : CREATIVE_SOCIAL_POSTS.filter((p) => p.cat === cat);

    grid.classList.toggle("is-filtered", cat !== "all");
    if (countEl) {
      const catName = cat === "all" ? "ACTIVOS" : (SOCIAL_CAT_LABELS[cat] || cat).toUpperCase();
      countEl.textContent = `${currentList.length} ARTES · ${catName}`;
    }

    grid.innerHTML = currentList
      .map(
        (p, i) =>
          `<button type="button" class="social-tile" data-post-idx="${i}" aria-label="${p.client} — ${p.title}">` +
          `<img src="${p.src}" alt="${p.client} — ${p.title}" loading="lazy" decoding="async" />` +
          `<div class="social-tile-overlay">` +
          `<span class="social-tile-client">${p.client}</span>` +
          `<span class="social-tile-zoom">Ampliar ↗</span>` +
          `</div>` +
          `</button>`
      )
      .join("");
  }

  function showLightboxItem(idx) {
    if (!lbEl || !currentList.length) return;
    lbIdx = ((idx % currentList.length) + currentList.length) % currentList.length;
    const item = currentList[lbIdx];
    const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
    if (lbBadge) lbBadge.textContent = (SOCIAL_CAT_LABELS[item.cat] || item.cat).toUpperCase();
    if (lbTitle) lbTitle.textContent = `${item.client} — ${item.title}`;
    if (lbCount) lbCount.textContent = `${pad(lbIdx + 1)} / ${pad(currentList.length)}`;
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = `${item.client} — ${item.title}`;
    }
  }

  function openLightbox(idx) {
    if (!lbEl) return;
    showLightboxItem(idx);
    lbEl.hidden = false;
    document.body.style.overflow = "hidden";
    if (lbClose) requestAnimationFrame(() => lbClose.focus());
  }

  function closeLightbox() {
    if (!lbEl || lbEl.hidden) return;
    lbEl.hidden = true;
    document.body.style.overflow = "";
  }

  if (filtersEl) {
    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-social-filter]");
      if (!btn) return;
      filtersEl.querySelectorAll("[data-social-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPosts(btn.dataset.socialFilter);
    });
  }

  grid.addEventListener("click", (e) => {
    const tile = e.target.closest("[data-post-idx]");
    if (!tile) return;
    openLightbox(Number(tile.dataset.postIdx));
  });

  if (lbPrev) lbPrev.addEventListener("click", () => showLightboxItem(lbIdx - 1));
  if (lbNext) lbNext.addEventListener("click", () => showLightboxItem(lbIdx + 1));
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbEl) {
    lbEl.addEventListener("click", (e) => {
      if (e.target === lbEl) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!lbEl || lbEl.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightboxItem(lbIdx - 1);
    if (e.key === "ArrowRight") showLightboxItem(lbIdx + 1);
  });

  renderPosts("all");
}

/* 7. True-Physics Elastic 8-Handle Figma Bounding Box (Straight Edge Stretch + Opposite-Corner Anchor!) */
function initFigmaDeform() {
  const box = document.getElementById("figmaPhotoBox");
  const pill = document.getElementById("figmaDimPill");
  if (!box) return;

  const ORIGIN_MAP = {
    tl: "right bottom",
    tc: "center bottom",
    tr: "left bottom",
    ml: "right center",
    mr: "left center",
    bl: "right top",
    bc: "center top",
    br: "left top"
  };

  const handles = Array.from(box.querySelectorAll(".zh[data-handle]"));
  let activeHandle = null;
  let startX = 0;
  let startY = 0;
  let baseW = 244;
  let baseH = 395;

  function updatePill(sx, sy) {
    if (!pill) return;
    pill.textContent = `${Math.round(baseW * sx)} × ${Math.round(baseH * sy)}`;
  }

  handles.forEach((h) => {
    h.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      activeHandle = h.dataset.handle;
      startX = e.clientX;
      startY = e.clientY;
      const rect = box.getBoundingClientRect();
      baseW = rect.width || 244;
      baseH = rect.height || 395;
      box.style.transformOrigin = ORIGIN_MAP[activeHandle] || "center center";
      box.classList.remove("spring-back");
      box.classList.add("is-deforming");
    });
  });

  window.addEventListener("pointermove", (e) => {
    if (!activeHandle) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    let sx = 1;
    let sy = 1;
    let skewX = 0;
    let skewY = 0;

    const isHorizontalEdge = activeHandle === "ml" || activeHandle === "mr";
    const isVerticalEdge = activeHandle === "tc" || activeHandle === "bc";

    if (activeHandle.includes("r")) sx = 1 + dx / baseW;
    if (activeHandle.includes("l")) sx = 1 - dx / baseW;
    if (activeHandle.includes("b")) sy = 1 + dy / baseH;
    if (activeHandle.includes("t")) sy = 1 - dy / baseH;

    sx = Math.max(0.62, Math.min(1.48, sx));
    sy = Math.max(0.66, Math.min(1.42, sy));

    // Straight drag stays 100% straight! Only skews subtly if you intentionally angle the mouse off-axis!
    if (isHorizontalEdge) {
      if (Math.abs(dy) > 12) skewY = Math.max(-7, Math.min(7, ((dy - Math.sign(dy) * 12) / baseH) * 14));
    } else if (isVerticalEdge) {
      if (Math.abs(dx) > 12) skewX = Math.max(-7, Math.min(7, ((dx - Math.sign(dx) * 12) / baseW) * 14));
    } else {
      // Corner handle: clean stretch with subtle natural skew only when angled strongly off diagonal
      const diagDiff = (dx / baseW) - (dy / baseH);
      skewX = Math.max(-4, Math.min(4, diagDiff * 4.5));
    }

    box.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)}) skew(${skewX.toFixed(2)}deg, ${skewY.toFixed(2)}deg)`;
    updatePill(sx, sy);
  });

  window.addEventListener("pointerup", () => {
    if (!activeHandle) return;
    activeHandle = null;
    box.classList.remove("is-deforming");
    box.classList.add("spring-back");
    box.style.transform = "scale(1, 1) skew(0deg, 0deg)";
    updatePill(1, 1);
  });
}

/* 8. Kinetic Elastic Display Letters (HOLA / PORTFOLIO / HABLEMOS) + Rubber-Band Skills Dock */
function initKineticUI() {
  // Split monumental words into interactive bouncing letters
  const wordTargets = document.querySelectorAll(".zine-hello, .zine-close-wordmark, .zine-wordmark > span:not(.zine-o-wrap)");
  wordTargets.forEach((el) => {
    const txt = el.textContent;
    if (!txt || el.querySelector(".k-char")) return;
    if (!el.closest("h1") && !el.hasAttribute("aria-label")) {
      el.setAttribute("aria-label", txt.trim());
    }
    el.innerHTML = Array.from(txt)
      .map((ch) => (ch === " " ? " " : `<span class="k-char" aria-hidden="true">${ch}</span>`))
      .join("");

    el.querySelectorAll(".k-char").forEach((span) => {
      span.addEventListener("click", () => {
        span.classList.remove("k-drop");
        void span.offsetWidth;
        span.classList.add("k-drop");
      });
    });
  });

  // Rubber-band draggable SKILLS app tiles
  document.querySelectorAll(".app-tile").forEach((tile) => {
    let dragging = false;
    let sx = 0;
    let sy = 0;

    tile.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      dragging = true;
      sx = e.clientX;
      sy = e.clientY;
      tile.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      const rot = Math.max(-22, Math.min(22, dx * 0.12));
      tile.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(1.14)`;
    });

    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      tile.classList.remove("is-dragging");
      tile.style.transform = "";
    });
  });
}

/* 9. Instant Entrance Release (Zero Blocking Preloader Curtain — Paper Drops Immediately!) */
function initPageIntro() {
  document.body.classList.remove("is-loading");
  document.body.classList.add("is-ready");
  // Release CSS animation fill-mode once cover entrance finishes so Figma handles & Skills tiles transform freely!
  setTimeout(() => {
    document.body.classList.add("intro-complete");
  }, 1350);
}

/* 10. One-Shot Scroll Entrances (Bust + PROYECTOS Typewriter + 3D Gallery + Rising HABLEMOS Paper — NEVER replay!) */
function initOneShotEntrances() {
  const bridge = document.getElementById("zineBridge");
  const typewriter = document.getElementById("projectsTypewriter");
  const gallerySec = document.getElementById("galeria");
  const footerDrop = document.getElementById("contacto");

  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js-oneshot");

  // Typewriter runs ONCE when bridge enters viewport
  let typedOnce = false;
  function runTypewriter() {
    if (!typewriter || typedOnce) return;
    typedOnce = true;
    const fullText = typewriter.dataset.text || "PROYECTOS";
    typewriter.innerHTML = `<span class="tw-chars"></span><span class="typewriter-caret"></span>`;
    const charsEl = typewriter.querySelector(".tw-chars");
    const caretEl = typewriter.querySelector(".typewriter-caret");
    let idx = 0;
    const timer = setInterval(() => {
      idx += 1;
      if (charsEl) charsEl.textContent = fullText.slice(0, idx);
      if (idx >= fullText.length) {
        clearInterval(timer);
        setTimeout(() => {
          if (caretEl) caretEl.remove();
        }, 700);
      }
    }, 68);
  }

  // Tall/headless screenshots (> 1400px tall) reveal immediately so full-page captures show final state
  if (window.innerHeight > 1400) {
    if (bridge) bridge.classList.add("is-entered");
    if (gallerySec) gallerySec.classList.add("is-entered");
    if (footerDrop) footerDrop.classList.add("is-entered");
    return;
  }

  if (typewriter) typewriter.textContent = "";

  // Wait until user actually scrolls TO bridge & gallery (45% visible)
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-entered");
        if (el === bridge) setTimeout(runTypewriter, 380);
        io.unobserve(el); // Strictly ONCE — never replays when scrolling back up!
      });
    },
    { threshold: 0.45, rootMargin: "0px 0px -16% 0px" }
  );

  [bridge, gallerySec].forEach((el) => {
    if (el) io.observe(el);
  });

  // Dedicated snappier observer for tall bottom footer so HABLEMOS enters right away as you reach the bottom!
  if (footerDrop) {
    const footerIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          footerDrop.classList.add("is-entered");
          footerIO.unobserve(footerDrop);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -3% 0px" }
    );
    footerIO.observe(footerDrop);
  }
}

/* 11. Interactive 360° Turntable Cartoon Head + Fast-Flick Momentum Spin -> 3 FPS Dizzy Easter Egg! */
function initSpinHead() {
  const wrap = document.getElementById("mascotHeadWrap");
  const img = document.getElementById("mascotHeadImg");
  if (!wrap || !img) return;

  const TURN_FRAMES = Array.from({ length: 8 }, (_, i) => `assets/head-${i}.png`);
  const DIZZY_FRAMES = Array.from({ length: 3 }, (_, i) => `assets/head-dizzy-${i}.png`);

  // Preload all sprites cleanly; fallback seamlessly to current image if sprites aren't present
  let spritesReady = 0;
  [...TURN_FRAMES, ...DIZZY_FRAMES].forEach((src) => {
    const pre = new Image();
    pre.onload = () => {
      spritesReady += 1;
      if (spritesReady === 1 && img.src.includes("mascot-ink-o.png")) {
        img.src = TURN_FRAMES[0];
      }
    };
    pre.src = src;
  });

  let frameFloat = 0;      // continuous frame position [0..8)
  let velocity = 0;        // frames per animation frame
  let lastSpinDir = 1;     // +1 right, -1 left -> ALWAYS finishes forward in same direction (never reverses!)
  let dragging = false;
  let lastX = 0;
  let lastT = 0;
  let peakVel = 0;
  let spunDistance = 0;
  let dizzyTimer = null;
  let dizzyInterval = null;
  let rafId = null;

  let easeStartFrame = 0;
  let easeTargetFrame = 0;
  let easeStartTime = 0;
  let easeDuration = 0;
  let easeWillDizzy = false;

  function showTurnFrame(fFloat) {
    const idx = ((Math.round(fFloat) % 8) + 8) % 8;
    const src = TURN_FRAMES[idx];
    if (!img.src.endsWith(src)) img.src = src;
  }

  function stopDizzy() {
    if (dizzyInterval) { clearInterval(dizzyInterval); dizzyInterval = null; }
    if (dizzyTimer) { clearTimeout(dizzyTimer); dizzyTimer = null; }
    wrap.classList.remove("is-dizzy");
  }

  function triggerDizzy() {
    stopDizzy();
    wrap.classList.add("is-dizzy");
    let dIdx = 0;
    img.src = DIZZY_FRAMES[0];
    // Exact 3 FPS comic dizzy loop (333ms per frame!)
    dizzyInterval = setInterval(() => {
      dIdx = (dIdx + 1) % DIZZY_FRAMES.length;
      img.src = DIZZY_FRAMES[dIdx];
    }, 333);

    dizzyTimer = setTimeout(() => {
      stopDizzy();
      frameFloat = 0;
      showTurnFrame(0);
    }, 2800);
  }

  // Computes a smooth forward-only deceleration curve ending EXACTLY at front face (multiple of 8) in lastSpinDir!
  function launchForwardToFront() {
    const dir = lastSpinDir >= 0 ? 1 : -1;
    const isFastFlick = peakVel >= 0.36 || spunDistance >= 6.5;

    // Tiny tap right near front face -> settle gently to 0 without full spin
    const mod = ((frameFloat % 8) + 8) % 8;
    if (!isFastFlick && (mod < 0.45 || mod > 7.55)) {
      frameFloat = 0;
      showTurnFrame(0);
      return;
    }

    // Next front-face multiple of 8 STRICTLY FORWARD in the user's spin direction (never reverses!)
    let nextFront;
    if (dir > 0) {
      nextFront = Math.ceil((frameFloat + 0.01) / 8) * 8;
    } else {
      nextFront = Math.floor((frameFloat - 0.01) / 8) * 8;
    }

    // Fast flicks spin 1-2 extra full revolutions forward before smoothly landing on front -> DIZZY!
    if (isFastFlick) {
      const extraSpins = peakVel >= 0.85 ? 2 : 1;
      nextFront += dir * 8 * extraSpins;
    }

    const totalFrames = Math.abs(nextFront - frameFloat);
    easeStartFrame = frameFloat;
    easeTargetFrame = nextFront;
    easeStartTime = performance.now();
    easeDuration = Math.max(360, Math.min(1450, totalFrames * (isFastFlick ? 62 : 95)));
    easeWillDizzy = isFastFlick;

    function tickEase(now) {
      if (dragging) return;
      const t = Math.min(1, (now - easeStartTime) / easeDuration);
      // Cubic ease-out: glides fast in user's exact direction and slows naturally to a stop on front face!
      const eased = 1 - Math.pow(1 - t, 3);
      frameFloat = easeStartFrame + (easeTargetFrame - easeStartFrame) * eased;
      showTurnFrame(frameFloat);

      if (t < 1) {
        rafId = requestAnimationFrame(tickEase);
      } else {
        rafId = null;
        frameFloat = 0;
        showTurnFrame(0);
        peakVel = 0;
        spunDistance = 0;
        if (easeWillDizzy) triggerDizzy();
      }
    }

    rafId = requestAnimationFrame(tickEase);
  }

  wrap.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    stopDizzy();
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    dragging = true;
    wrap.classList.add("is-spinning");
    lastX = e.clientX;
    lastT = performance.now();
    velocity = 0;
    peakVel = 0;
    spunDistance = 0;
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const now = performance.now();
    const dx = e.clientX - lastX;
    const dt = Math.max(8, now - lastT);
    lastX = e.clientX;
    lastT = now;

    if (Math.abs(dx) > 1) lastSpinDir = dx > 0 ? 1 : -1;

    // Scrub smoothly across 8 turntable frames (drag right rotates right, drag left rotates left)
    const dFrame = dx / 22;
    frameFloat += dFrame;
    spunDistance += Math.abs(dFrame);
    const instVel = (dFrame / dt) * 16.67;
    velocity = velocity * 0.45 + instVel * 0.55;
    peakVel = Math.max(peakVel, Math.abs(velocity));
    showTurnFrame(frameFloat);
  });

  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    wrap.classList.remove("is-spinning");
    if (Math.abs(velocity) > 0.08) lastSpinDir = velocity > 0 ? 1 : -1;
    launchForwardToFront();
  });
}

/* 12. Real Live Device Clock on iPhone & MacBook Sleep Overlays (Zero Permissions Needed!) */
function initLiveClock() {
  const statusEl = document.getElementById("iphoneStatusTime");
  const sleepEl = document.getElementById("iphoneSleepClock");
  const macSleepEl = document.getElementById("macSleepClock");
  if (!statusEl && !sleepEl && !macSleepEl) return;

  function updateClock() {
    const now = new Date();
    let h = now.getHours() % 12;
    if (h === 0) h = 12;
    const m = String(now.getMinutes()).padStart(2, "0");
    const formatted = `${h}:${m}`;
    if (statusEl) statusEl.textContent = formatted;
    if (sleepEl) sleepEl.textContent = formatted;
    if (macSleepEl) macSleepEl.textContent = formatted;
  }

  updateClock();
  setInterval(updateClock, 15000);
}

/* 13. Auto-Hide Editorial Navbar on Scroll Down (Reappears Instantly on Scroll Up!) */
function initAutoHideNav() {
  const nav = document.querySelector(".editorial-nav");
  if (!nav) return;
  let lastY = window.scrollY;
  let ticking = false;

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y > 90 && y > lastY + 4) {
        nav.classList.add("nav-hidden");
      } else if (y < lastY - 4 || y <= 60) {
        nav.classList.remove("nav-hidden");
      }
      lastY = y;
      ticking = false;
    });
  }, { passive: true });
}

/* 14. Mobile-Only Segmented Profile Tabs (Skills | Experiencia | Formación -> 1 Screen = 1 Post!) */
function initMobileProfileTabs() {
  const btns = Array.from(document.querySelectorAll(".m-tab-btn"));
  const panels = Array.from(document.querySelectorAll(".m-tab-panel"));
  if (!btns.length || !panels.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.mTab;
      btns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        p.classList.toggle("m-tab-active", p.dataset.mPanel === target);
      });
    });
  });
}

/* 15. Navbar Scroll-Spy + Mobile Navigation Drawer */
function initNavScrollSpyAndDrawer() {
  const toggleBtn = document.getElementById("mNavToggle");
  const drawer = document.getElementById("mNavDrawer");
  const links = Array.from(document.querySelectorAll(".nav-link, .nav-m-link"));

  function closeDrawer() {
    if (!drawer || !toggleBtn) return;
    drawer.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      toggleBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll(".nav-m-link").forEach((lnk) => {
      lnk.addEventListener("click", closeDrawer);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) closeDrawer();
    });
    document.addEventListener("click", (e) => {
      if (!drawer.hidden && !e.target.closest(".editorial-nav")) closeDrawer();
    });
  }

  const secIds = ["portada", "galeria", "casos", "proceso", "contacto"];
  const sections = secIds.map((id) => document.getElementById(id)).filter(Boolean);
  if (!sections.length || !links.length) return;

  function setActiveNav(id) {
    const targetHash = `#${id}`;
    links.forEach((lnk) => {
      lnk.classList.toggle("active", lnk.getAttribute("href") === targetHash);
    });
  }

  let spyTick = false;
  function updateScrollSpy() {
    const marker = window.scrollY + Math.min(260, window.innerHeight * 0.35);
    let current = sections[0].id;
    sections.forEach((sec) => {
      if (sec.offsetParent === null) return;
      const top = sec.getBoundingClientRect().top + window.scrollY;
      if (marker >= top - 40) current = sec.id;
    });
    setActiveNav(current);
  }

  window.addEventListener("scroll", () => {
    if (spyTick) return;
    spyTick = true;
    requestAnimationFrame(() => {
      updateScrollSpy();
      spyTick = false;
    });
  }, { passive: true });
  updateScrollSpy();
}

document.addEventListener("DOMContentLoaded", () => {
  initPageIntro();
  initCurveGallery();
  initHardwareShowcase();
  initBrandingShowcase();
  initSocialStudio();
  initRadialArc();
  initFigmaDeform();
  initKineticUI();
  initModals();
  initCopyEmail();
  initReveal();
  initOneShotEntrances();
  initSpinHead();
  initLiveClock();
  initAutoHideNav();
  initMobileProfileTabs();
  initNavScrollSpyAndDrawer();
});
