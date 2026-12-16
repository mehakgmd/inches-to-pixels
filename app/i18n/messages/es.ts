/** Spanish (Español). Same shape as en.ts. */
import type { HubText, InfoText } from "../../lib/hubs";
import { chartHub, homeTable, paperTable, printTable, softwareTable } from "../build";
import type { Messages } from "./en";

const sizeLabels = [
  "8,5 × 11 pulgadas (Carta)",
  "Tamaño A4",
  "5 × 7 pulgadas",
  "4 × 6 pulgadas",
  "8 × 10 pulgadas",
  "18 × 24 pulgadas",
  "24 × 36 pulgadas",
  "2 × 2 pulgadas",
  "Tamaño tarjeta (2,5 × 3,5)",
];

export const es: Messages = {
  ui: {
    common: {
      pageNames: { home: "Inicio", software: "Software", print: "Impresión y foto", sizes: "Tamaños", chart: "Tabla" },
      quality: { archival: "Calidad de impresión alta", proof: "Calidad de prueba de impresión", screen: "Resolución de pantalla" },
      qualityInline: { archival: "calidad de impresión alta", proof: "calidad de prueba de impresión", screen: "resolución de pantalla" },
      copied: "¡Copiado!",
      copyFailed: "No se pudo copiar",
    },
    nav: {
      brandSub: "CONVERSOR DE DPI Y PPI",
      homeAria: "Inicio de Inches to Pixel",
      topAria: "Inches to Pixel, volver arriba",
      pagesAria: "Páginas",
      pages: "Páginas",
      onThisPage: "En esta página",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      share: "Compartir",
      linkCopied: "Enlace copiado",
      sections: { converter: "Conversor", visual: "Escala visual", slides: "Diapositivas", presets: "Tamaños", guide: "Guía de DPI", faq: "Preguntas" },
      language: "Idioma",
      languageAria: "Elegir idioma",
      more: "Más",
      info: { about: "Sobre nosotros", contact: "Contacto", privacy: "Política de privacidad", terms: "Términos de uso" },
    },
    /** 404 page. */
    notFound: {
      title: "Página no encontrada",
      eyebrow: "Error 404",
      heading: "No hemos encontrado esta página",
      body: "Es posible que la página que buscas se haya movido, cambiado de nombre o que nunca haya existido. Comprueba la dirección o elige una de las páginas siguientes.",
      home: "Volver al inicio",
      converter: "Abrir el conversor",
      popular: "Páginas populares",
    },
    theme: { toDark: "Cambiar a modo oscuro", toLight: "Cambiar a modo claro", dark: "Modo oscuro", light: "Modo claro" },
    footer: { languages: "Idiomas" },
    contact: {
      formTitle: "Envíanos un mensaje",
      directTitle: "Escríbenos por correo",
      directText: "¿Prefieres usar tu propia aplicación de correo? Escríbenos a",
      name: "Tu nombre",
      email: "Tu correo electrónico",
      message: "Mensaje",
      send: "Enviar mensaje",
      sending: "Enviando…",
      sent: "¡Gracias! Tu mensaje se ha enviado. Te responderemos a {email}.",
      failed: "Lo sentimos, ahora mismo no se pudo enviar tu mensaje. Escríbenos directamente a",
      rateLimited:
        "Has enviado varios mensajes en poco tiempo. Espera unos minutos y vuelve a intentarlo, o escríbenos a",
      invalidName: "Introduce tu nombre.",
      invalidEmail: "Introduce un correo electrónico válido.",
      invalidMessage: "Escribe un mensaje de al menos 10 caracteres.",
      privacyNote: "Usamos tu nombre y tu correo solo para responderte. Consulta nuestra",
    },
    faq: { eyebrow: "FAQ", title: "Preguntas", highlight: "frecuentes" },
    hero: {
      badge: "Calculadora de píxeles gratuita",
      badgeRule: "Pantalla e impresión",
      h1Before: "Conversor de pulgadas a ",
      h1Highlight: "píxeles",
      h1After: "",
      shelfTitle: "Elige la resolución de destino (DPI / PPI)",
      tags: { standard: "Estándar", fineArt: "Impresión" },
      presets: [
        { label: "Pantalla básica", desc: "Valor habitual en apps de imagen" },
        { label: "Estándar CSS", desc: "CSS del W3C y Windows al 100 %" },
        { label: "Borrador de impresión", desc: "Pruebas y pósteres grandes" },
        { label: "Impresión de calidad", desc: "Fotos, libros y vista de cerca" },
        { label: "Móvil de alta densidad", desc: "p. ej., pantalla del iPhone 11 Pro" },
      ],
      equations: [
        { label: "Regla W3C", value: "1 in = 96 px", note: "estándar CSS" },
        { label: "Regla de impresión", value: "1 in = 300 px", note: "a 300 DPI" },
        { label: "Conversión métrica", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
      ],
    },
    converter: {
      title: "Calculadora de pulgadas a píxeles",
      modeAria: "Modo del conversor",
      tabLengthShort: "Longitud",
      tabLength: "Longitud simple (1D)",
      tabSizeShort: "An × Al",
      tabSize: "Dimensiones 2D (An × Al)",
      resolution: "Resolución",
      dpiRange: "Usa de 1 a {max}",
      enterAbove0: "Introduce un número mayor que 0.",
      physicalSize: "Tamaño físico (pulgadas)",
      swap: "Invertir",
      swapTitle: "Intercambiar ancho y alto",
      ratioLocked: "Proporción bloqueada",
      lockRatio: "Bloquear proporción",
      width: "Ancho",
      height: "Alto",
      lockHint: "El ancho y el alto cambian juntos para mantener {ratio}.",
      totalArea: "Área total",
      sqIn: "pulg²",
      aspectRatio: "Relación de aspecto",
      digitalSize: "Tamaño digital (píxeles)",
      copySize: "Copiar tamaño",
      totalPixels: "Píxeles totales",
      megapixels: "Megapíxeles",
      ratioTitle: "Calcular el alto a partir del ancho según la proporción",
      ratios: ["1:1 Cuadrado", "4:3 Clásico", "16:9 Panorámico", "3:2 Foto 35 mm", "4:5 Galería", "5:7 Impresión"],
      centimeters: "Centímetros",
      millimeters: "Milímetros",
      points: "Puntos (72 / pulg)",
      surfaceArea: "Superficie",
      lengthInInches: "Longitud en pulgadas",
      lengthInPixels: "Longitud en píxeles",
      pixelsAt: "Tamaño en píxeles",
      copyPixels: "Copiar píxeles",
      formulaTitle: "La fórmula",
      formula: "Píxeles = Pulgadas × DPI/PPI",
      reverse: "Inversa: Pulgadas = Píxeles ÷ DPI/PPI",
      copyCss: "Copiar CSS",
    },
    visual: {
      eyebrow: "Vista en tiempo real",
      title: "Vista previa en vivo de",
      highlight: "pulgadas a píxeles",
      description:
        "Previsualiza cómo tus medidas en pulgadas se convierten en píxeles con el PPI elegido. Cambia la resolución para comparar el resultado.",
      modeAria: "Modo de vista previa",
      modes: { canvas: "Lienzo", loupe: "Zoom de píxeles", gallery: "Copia enmarcada" },
      zoomOut: "Alejar",
      zoomIn: "Acercar",
      resetZoom: "Restablecer zoom",
      summary: "{w} por {h} pulgadas, {wpx} por {hpx} píxeles a {dpi} DPI",
      loupeTitle: "Una pulgada física bajo la lupa",
      loupeDesc: "Cómo cambia la densidad de píxeles de 72 DPI a la referencia CSS de 96 DPI y a una impresión de 300 DPI.",
      loupe72: "72 DPI · Baja resolución",
      loupe72Note: "Bordes de píxel gruesos visibles a simple vista.",
      loupe96: "96 DPI · Referencia CSS",
      loupe96Note: "1 pulgada equivale exactamente a 96 píxeles CSS.",
      loupe300: "300 DPI · Impresión detallada",
      loupe300Note: "Detalle fino y bordes suaves.",
      yourSetting: "Tu ajuste:",
    },
    slides: {
      eyebrow: "Guía en cinco diapositivas",
      title: "Guía visual de",
      highlight: "pulgadas a píxeles",
      description:
        "Cinco diapositivas breves sobre cómo los PPI, los píxeles CSS, los tamaños de impresión y las pantallas de alta densidad cambian el número de píxeles en una pulgada.",
      carouselAria: "Diapositivas de pulgadas a píxeles",
      slide: "Diapositiva",
      pauseAria: "Pausar la presentación automática",
      playAria: "Iniciar la presentación automática",
      pause: "Pausa",
      play: "Reproducir",
      prev: "Diapositiva anterior",
      next: "Diapositiva siguiente",
      slideOf: "{n} de {total}: {title}",
      axiom: "Fórmula:",
      calibrate: "USAR ESTAS MEDIDAS EN EL CONVERSOR",
      chooseSlide: "Elegir diapositiva",
      slideLabel: "Diapositiva {n}: {title}",
      specsTitle: "Valores clave:",
      items: [
        {
          badge: "CONCEPTOS BÁSICOS DE DENSIDAD",
          title: "Por qué una pulgada no tiene un número fijo de píxeles",
          subtitle: "El número de píxeles depende de la resolución elegida",
          quote: "Una pulgada física nunca cambia, pero el número de píxeles que contiene depende de la resolución.",
          keyFormula: "Píxeles = Pulgadas × DPI/PPI",
          description:
            "Una pulgada física siempre mide 2,54 cm, pero una imagen digital no tiene un número fijo de píxeles por pulgada. Multiplica el tamaño en pulgadas por la resolución en píxeles por pulgada (PPI, a menudo llamada DPI) para obtener el número de píxeles.",
          specs: [
            { label: "72 DPI", value: "72 píxeles" },
            { label: "96 DPI (referencia CSS)", value: "96 píxeles" },
            { label: "150 DPI", value: "150 píxeles" },
            { label: "300 DPI (impresión detallada)", value: "300 píxeles" },
            { label: "600 DPI", value: "600 píxeles" },
          ],
        },
        {
          badge: "ESTÁNDAR CSS DEL W3C",
          title: "El estándar de 96 píxeles CSS",
          subtitle: "Cómo define CSS la pulgada",
          quote: "En CSS, 1in equivale exactamente a 96px, así que las pulgadas y los píxeles CSS siempre se convierten con la misma proporción.",
          keyFormula: "1 pulgada ≡ 96 px CSS ≡ 2,54 cm ≡ 72 pt ≡ 6 pc",
          description:
            "En 1996, el World Wide Web Consortium fijó el píxel de referencia a una distancia de visión de 28 pulgadas con un ángulo de 0,0213 grados. Así se estableció que 1 pulgada CSS corresponde exactamente a 96 píxeles CSS.",
          specs: [
            { label: "Distancia de referencia", value: "28 pulgadas (71 cm)" },
            { label: "Ángulo subtendido", value: "0,0213 grados" },
            { label: "Carta EE. UU. (8,5×11\")", value: "816 × 1056 px" },
            { label: "Puntos (pt) por pulgada", value: "72 pt" },
            { label: "Picas (pc) por pulgada", value: "6 pc" },
          ],
        },
        {
          badge: "RESOLUCIÓN DE IMPRESIÓN",
          title: "300 DPI para impresiones detalladas",
          subtitle: "Un objetivo habitual para ver de cerca, no una regla universal",
          quote: "300 PPI es un objetivo muy utilizado para impresiones que se ven de cerca; las impresiones grandes que se ven desde más lejos suelen necesitar menos.",
          keyFormula: "Píxeles necesarios = Pulgadas de impresión × DPI/PPI",
          description:
            "Muchos servicios de impresión recomiendan unos 300 PPI para fotos y documentos que se miran en la mano. Los pósteres y otras impresiones grandes suelen verse desde más lejos, por lo que 150–240 PPI a menudo se ven nítidos. Los DPI de una impresora (puntos de tinta por pulgada) son un ajuste distinto de los PPI de la imagen.",
          specs: [
            { label: "16 × 20\" a 300 DPI", value: "4800 × 6000 px" },
            { label: "16 × 20\" a 240 DPI", value: "3840 × 4800 px" },
            { label: "16 × 20\" a 150 DPI", value: "2400 × 3000 px" },
            { label: "Tamaño de imagen a 300 DPI", value: "28,8 megapíxeles" },
            { label: "DPI de la impresora", value: "Puntos de tinta, no píxeles" },
          ],
        },
        {
          badge: "PANTALLAS DE ALTA DENSIDAD",
          title: "La relación de píxeles del dispositivo (DPR)",
          subtitle: "Píxeles CSS frente a píxeles físicos de la pantalla",
          quote: "Una pulgada CSS siempre son 96 píxeles CSS; cuántos píxeles físicos la dibujan depende de la pantalla.",
          keyFormula: "Píxeles del dispositivo = Píxeles CSS × DPR",
          description:
            "Las pantallas de alta densidad dibujan cada píxel CSS con varios píxeles físicos. El iPhone 16 Pro tiene una relación de píxeles del dispositivo de 3 y unos 460 PPI, así que una línea de 96 px CSS usa 288 píxeles del dispositivo y mide unas 0,63 pulgadas físicas.",
          specs: [
            { label: "1 pulgada CSS", value: "96 px CSS" },
            { label: "iPhone 16 Pro DPR", value: "3" },
            { label: "Píxeles del dispositivo usados", value: "288 px" },
            { label: "Densidad de pantalla", value: "460 PPI" },
            { label: "Longitud física", value: "≈ 0,63 in" },
          ],
        },
        {
          badge: "TAMAÑOS DE MARCO HABITUALES",
          title: "Tamaños de marco a 300 DPI",
          subtitle: "Medidas en píxeles de tamaños de impresión y marco populares",
          quote: "Una vez elegida la resolución de impresión, cada tamaño de marco tiene un objetivo fijo en píxeles.",
          keyFormula: "Píxeles = Pulgadas × 300",
          description:
            "Estas son las medidas en píxeles necesarias para imprimir tamaños de marco habituales a 300 PPI. Para impresiones grandes que se ven a distancia, suele bastar con menos PPI.",
          specs: [
            { label: "Impresión 8 × 10\"", value: "2400 × 3000 px" },
            { label: "Impresión 11 × 14\"", value: "3300 × 4200 px" },
            { label: "Impresión 16 × 20\"", value: "4800 × 6000 px" },
            { label: "Póster 24 × 36\"", value: "7200 × 10.800 px" },
            { label: "Impresión grande 40 × 60\"", value: "12.000 × 18.000 px" },
          ],
        },
      ],
      spectrum: {
        title: "PÍXELES EN UNA PULGADA SEGÚN LA RESOLUCIÓN",
        bars: ["72 DPI", "96 DPI (referencia CSS)", "150 DPI", "300 DPI (impresión detallada)"],
        note: "A 300 DPI, una pulgada contiene más de 4 veces más píxeles a lo ancho que a 72 DPI.",
      },
      w3c: {
        title: "PÍXEL DE REFERENCIA Y ÁNGULO DEL W3C",
        observer: "Observador",
        distance: "Distancia de visión de 28\" (0,0213°)",
        cssInch: "Pulgada CSS",
        centimeters: "Centímetros",
        typographyPt: "Puntos tipográficos",
        picas: "Picas",
      },
      fineart: {
        title: "RESOLUCIÓN DE IMPRESIÓN BAJA Y ALTA",
        printed72: "Impreso a 72 DPI",
        jagged: "Bordes dentados visibles (aliasing)",
        archival300: "Impreso a 300 DPI",
        smooth: "Bordes suaves y nítidos",
        summary: "16 × 20 pulgadas a 300 DPI = 4800 × 6000 píxeles (28,8 MP)",
      },
      retina: {
        title: "RELACIÓN DE PÍXELES DEL DISPOSITIVO (DPR)",
        rows: [
          { name: "1x DPR", device: "Monitor de densidad estándar", value: "1 CSS px = 1 px del dispositivo" },
          { name: "2x DPR", device: "MacBook e iPad Retina", value: "1 CSS px = 4 px del dispositivo (2×2)" },
          { name: "3x DPR", device: "Modelos iPhone Pro", value: "1 CSS px = 9 px del dispositivo (3×3)" },
        ],
        summary: "96 px CSS en el iPhone 16 Pro = ",
        summaryStrong: "288 píxeles del dispositivo (≈ 0,63 in)",
      },
      framing: {
        title: "TAMAÑOS DE MARCO HABITUALES A 300 DPI",
        sensor: "Tamaño de imagen: {mp}",
        note: "Las impresiones grandes (24 × 36\" o más) necesitan muchísimos píxeles a 300 DPI. Ampliar una imagen la hace más grande, pero no añade detalle real, por eso en los pósteres se suele usar menos PPI.",
      },
    },
    presets: {
      eyebrow: "Tamaños predefinidos",
      title: "Tamaños populares de",
      highlight: "impresión y pantalla",
      description:
        "Tamaños habituales de impresión, papel, pantalla y redes sociales con sus medidas en píxeles. Elige uno para cargarlo en el conversor.",
      filterAria: "Filtrar tamaños por categoría",
      categories: {
        all: "Todos los tamaños",
        art: "Fotos y marcos",
        editorial: "Papel e impresión",
        device: "Pantallas",
        social: "Redes sociales",
      },
      showing: "Mostrando {shown} de {total} tamaños",
      recommended: "{dpi} DPI recomendados",
      physicalSize: "Tamaño físico",
      web: "96 DPI (web)",
      print: "300 DPI (impresión)",
      use: "USAR ESTE TAMAÑO",
      useAria: "Usar {name} a {dpi} DPI en el conversor",
      items: [
        { name: "Foto 8 × 10\"", description: "Tamaño popular para retratos y fotos enmarcadas." },
        { name: "Impresión 11 × 14\"", description: "Tamaño de marco habitual para fotos y láminas." },
        { name: "Impresión 16 × 20\"", description: "Impresión grande de pared para fotos y obras." },
        { name: "Póster 24 × 36\"", description: "Tamaño estándar de póster grande." },
        { name: "Impresión grande 30 × 40\"", description: "Impresión de pared de gran formato o póster de exposición." },
        { name: "Carta EE. UU. 8,5 × 11\"", description: "Tamaño de papel estándar en EE. UU. y Canadá." },
        { name: "Papel A4 8,27 × 11,69\"", description: "Tamaño de papel internacional (ISO 216), 210 × 297 mm." },
        { name: "Tarjeta de visita 3,5 × 2\"", description: "Tamaño estándar de tarjeta de visita en EE. UU. y Canadá." },
        { name: "Fotolibro cuadrado 12 × 12\"", description: "Tamaño habitual de fotolibro cuadrado y página de álbum." },
        { name: "Pantalla del iPhone 16 Pro", description: "Pantalla de 6,3 pulgadas: 1206 × 2622 px a 460 PPI." },
        { name: "Pantalla del MacBook Pro de 16 pulgadas", description: "Pantalla de 16,2 pulgadas: 3456 × 2234 px a 254 PPI." },
        { name: "Pantalla de TV 4K 55\"", description: "Panel UHD de 3840 × 2160 a unos 80 PPI." },
        { name: "Publicación cuadrada de 1080 × 1080 px", description: "Publicación cuadrada para redes, expresada en pulgadas a 96 DPI." },
        { name: "Historia o reel de 1080 × 1920 px", description: "Historia o vídeo vertical a pantalla completa (9:16)." },
      ],
    },
    hubCalc: {
      titleIn: "Calculadora de pulgadas a píxeles",
      titlePx: "Calculadora de píxeles a pulgadas",
      size: "Tamaño",
      customSize: "Tamaño personalizado",
      width: "Ancho",
      height: "Alto",
      dpi: "DPI",
      custom: "Otro",
      dpiError: "Usa un valor de DPI entre 1 y {max}.",
      result: "Resultado",
      resultSub: "{w} × {h} {unit} a {dpi} DPI",
      enterBoth: "Introduce un ancho y un alto mayores que 0.",
      needMore: "¿Necesitas bloquear la proporción, más unidades o una vista previa?",
      openFull: "Abrir el conversor completo",
    },
    sizeLabels,
  },
  content: {
    meta: {
      siteTitle: "Conversor de pulgadas a píxeles (in a px) - DPI/PPI personalizable",
      siteDescription:
        "Conversor y calculadora de pulgadas a píxeles gratis e instantáneo con cualquier DPI. Convierte (in a px) a 72, 96, 150, 300 o DPI personalizados para obtener tamaños exactos en píxeles.",
    },
    page: {
      skipToConverter: "Saltar al conversor",
      skipToCalculator: "Saltar a la calculadora",
      breadcrumb: "Ruta de navegación",
      related: "Páginas relacionadas",
      relatedHome: "Conversor de pulgadas a píxeles",
      hubFaqDescription: "Respuestas breves a las preguntas más habituales sobre este tema.",
      lastUpdated: "Última actualización: {date}",
    },
    footer: {
      blurb:
        "Conversor gratuito de pulgadas a píxeles para pantallas, impresión y cualquier otro uso. Convierte cualquier tamaño con cualquier DPI y PPI, comprueba tamaños y consulta valores comunes en un solo lugar.",
      openConverter: "Abrir el conversor",
      pages: "Páginas",
      copyright: "©2026 InchestoPixel.com",
      /** Shown after the copyright; {heart} becomes a heart icon. */
      madeWith: "Hecho con {heart}",
      love: "amor",
      backToTop: "VOLVER ARRIBA",
    },
    // Content: Content/Home Page Content (1).docx
    home: {
      intro:
        "Convierte pulgadas a píxeles multiplicando la medida en pulgadas por la resolución elegida. A 300 DPI/PPI, 1 pulgada equivale a 300 píxeles; a 96 DPI/PPI, equivale a 96 píxeles. El resultado correcto depende del valor de DPI/PPI que uses.",
      pixelsPerInch: {
        heading: "¿Cuántos píxeles hay en una pulgada?",
        intro:
          "El número de píxeles en una pulgada depende de la resolución, medida en píxeles por pulgada (PPI). No existe una única respuesta para todas las imágenes o pantallas.",
        lead: "Para una longitud de una pulgada:",
        items: [
          "A 72 PPI: 1 pulgada = 72 píxeles.",
          "A 96 PPI: 1 pulgada = 96 píxeles.",
          "A 150 PPI: 1 pulgada = 150 píxeles.",
          "A 300 PPI: 1 pulgada = 300 píxeles.",
        ],
        after:
          "Si una especificación de impresión pide 300 DPI y usa ese término para referirse a la resolución de la imagen, una imagen de una pulgada de ancho necesita 300 píxeles de ancho. Una imagen de 1 × 1 pulgada a 300 PPI necesita 300 × 300 píxeles, es decir, 90.000 píxeles en total.",
      },
      howTo: {
        heading: "Cómo convertir pulgadas a píxeles",
        steps: [
          "Introduce la medida en pulgadas. Para las fracciones, usa el valor decimal completo: 2⅜ pulgadas son 2,375 pulgadas.",
          "Usa la resolución que requiere tu proyecto. Para imprimir, comprueba los PPI de imagen solicitados.",
          "Calcula cada dimensión por separado. En una imagen, convierte tanto el ancho como el alto con la misma resolución.",
        ],
        note: "Guarda la resolución junto con el resultado: «1200 px a 300 PPI» aporta más contexto que «1200 px» a secas.",
      },
      formula: {
        heading: "Fórmula de conversión y ejemplos",
        main: "Píxeles = Pulgadas × PPI",
        dpiLead: "En las calculadoras que llaman DPI a la resolución de imagen, suele escribirse así:",
        dpiMain: "Píxeles = Pulgadas × DPI",
        explain: "Aquí, las pulgadas son la longitud física, PPI es el número de píxeles de imagen por pulgada y los píxeles (px) son el recuento resultante en esa dimensión.",
        note: "PPI y DPI tienen significados técnicos distintos: PPI describe los píxeles de la imagen, mientras que DPI describe los puntos de la impresora. Para las dimensiones de la imagen, usa los PPI de imagen requeridos en lugar de los DPI de hardware que anuncia la impresora.",
        whLead: "Para el ancho y el alto:",
        wh: ["Ancho en px = ancho en pulgadas × PPI", "Alto en px = alto en pulgadas × PPI"],
        examples: [
          {
            heading: "Ejemplo 1: una longitud CSS de 2 pulgadas",
            lead: "CSS define 1 in = 96 px, así que:",
            math: ["2 × 96 = 192 px CSS"],
            after: [
              "Es una relación entre unidades CSS. No garantiza que el elemento mida dos pulgadas físicas en todas las pantallas.",
            ],
          },
          {
            heading: "Ejemplo 2: una página de 8,5 × 11 pulgadas a 300 PPI",
            lead: "Convierte las dimensiones por separado:",
            math: ["Ancho: 8,5 × 300 = 2550 px", "Alto: 11 × 300 = 3300 px"],
            after: [
              "El resultado es 2550 × 3300 px, expresado como ancho × alto. Este ejemplo supone que la imagen ocupa todo el tamaño de la página, sin sangrado adicional.",
            ],
          },
          {
            heading: "Ejemplo 3: una medida fraccionaria a 150 PPI",
            lead: "Para una longitud de 2⅜ pulgadas:",
            math: ["2,375 × 150 = 356,25 px"],
            after: [
              "El resultado matemático es exactamente 356,25 px. Si necesitas una dimensión de imagen en píxeles enteros, redondear al píxel más cercano da 356 px. Si una especificación exige al menos el recuento calculado, redondea hacia arriba a 357 px.",
            ],
          },
        ],
        closing: "Mantén toda la precisión durante el cálculo y redondea solo el resultado final.",
      },
      reference: {
        heading: "Tabla de referencia de pulgadas a píxeles",
        intro:
          "Busca tu medida en la columna izquierda y lee en horizontal hasta la resolución requerida. Todos los valores de conversión están en píxeles (px) y son exactos.",
        dpiNote:
          "Aquí, los encabezados DPI se refieren a la [resolución de imagen en PPI](print), no a la resolución de hardware de la impresora. Para más longitudes, consulta la [tabla de conversión de pulgadas a píxeles](chart).",
        table: homeTable("es", { corner: "Tamaño (pulgadas)", col: "{ppi} DPI" }),
        caption: "Pulgadas a píxeles a 72, 96, 150 y 300 DPI",
        after:
          "Por ejemplo, una imagen de 4 pulgadas de ancho × 6 pulgadas de alto a 300 PPI necesita 1200 × 1800 px. Busca el ancho y el alto por separado.",
      },
      guide: { eyebrow: "Guía de resolución", title: "Cómo elegir la", highlight: "resolución adecuada" },
      choosing: {
        paragraphs: [
          "Para imprimir, usa la resolución de imagen que indique tu proveedor de impresión. 300 PPI es un objetivo habitual para impresiones detalladas, pero el valor adecuado depende del proceso de impresión, la imagen original y la distancia de visión. Un número más alto por sí solo no garantiza un mejor resultado.",
          "Para el diseño con CSS, usa la relación fija de 96 px por pulgada CSS. Para una medida física en pantalla, necesitas la densidad de píxeles real de la pantalla y tener en cuenta el escalado; 96 no es un PPI universal de los monitores.",
        ],
        cardsLead: "Ten en cuenta estos límites prácticos:",
        cards: [
          {
            heading: "Conserva la relación de aspecto",
            text:
              "Usar los mismos PPI para el ancho y el alto conserva su proporción antes del redondeo a píxeles enteros. Una imagen original con otra proporción puede requerir recorte o bordes para encajar.",
          },
          {
            heading: "Comprueba el área de imagen prevista",
            text:
              "El tamaño del papel, el tamaño de la imagen y un archivo de impresión con sangrado pueden tener dimensiones distintas.",
          },
          {
            heading: "Separa el cálculo de la edición de imagen",
            text:
              "Calcular un número mayor de píxeles no añade detalle a una imagen existente. Cambiar sus PPI sin remuestrear cambia su tamaño de impresión previsto y mantiene sus dimensiones en píxeles.",
          },
        ],
      },
      browse: "Explorar por tema",
      faqDescription: "Respuestas a las preguntas más comunes sobre cómo convertir pulgadas a píxeles.",
      faqs: [
        {
          question: "¿Puedo convertir pulgadas a píxeles sin conocer los DPI o PPI?",
          answer:
            "No existe una conversión física única de pulgadas a píxeles sin una resolución. Consigue los PPI requeridos o indica una suposición explícita. Las longitudes CSS son un caso definido: una pulgada CSS equivale a 96 píxeles CSS.",
        },
        {
          question: "¿Cómo convierto píxeles de nuevo a pulgadas?",
          answer:
            "Usa Pulgadas = Píxeles ÷ PPI, con un valor de PPI positivo. Por ejemplo, 1800 px ÷ 300 PPI = 6 pulgadas. Calcula el ancho y el alto por separado para obtener las dimensiones de impresión de una imagen.",
        },
        {
          question: "¿Duplicar la resolución duplica el número total de píxeles?",
          answer:
            "Duplica cada dimensión para el mismo tamaño físico, así que el número total de píxeles se multiplica por cuatro. Una imagen de 4 × 6 pulgadas mide 600 × 900 px a 150 PPI y 1200 × 1800 px a 300 PPI: 540.000 píxeles frente a 2.160.000 píxeles.",
        },
      ],
    },
    sitemap: {
      label: "Mapa del sitio",
      h1: "Mapa del sitio",
      description: "Lista de todas las páginas de Inches to Pixel: conversores, guías, tablas de referencia e información del sitio.",
      intro: "Todas las páginas de Inches to Pixel en un solo lugar. Elige una página para abrirla o cambia de idioma más abajo.",
      tools: "Conversores y guías",
      info: "Sobre este sitio",
      languages: "Otros idiomas",
    },
    info: {
      about: {
        h1: "Sobre nosotros",
        description:
          "Inches to Pixel es una herramienta gratuita para convertir pulgadas a píxeles con cualquier PPI, con calculadoras, tablas de referencia y explicaciones claras para impresión y pantalla.",
        intro:
          "Inches to Pixel (InchestoPixel.com) es una herramienta en línea gratuita para convertir medidas físicas en dimensiones en píxeles. Ayuda a diseñadores, fotógrafos, desarrolladores y a cualquiera que prepare imágenes para impresión o pantalla a saber exactamente cuántos píxeles necesita.",
        sections: [
          {
            heading: "Qué ofrecemos",
            blocks: [
              {
                type: "list",
                items: [
                  "Un conversor de pulgadas a píxeles para longitudes simples y tamaños completos de ancho × alto.",
                  "Calculadoras para software, impresión y fotos, y tamaños de papel habituales.",
                  "Tablas de referencia y una tabla de conversión completa de 1/8 a 96 pulgadas.",
                  "Explicaciones claras sobre PPI, DPI y píxeles CSS, con ejemplos resueltos.",
                ],
              },
            ],
          },
          {
            heading: "Cómo calculamos",
            blocks: [
              {
                type: "p",
                text: "Todos los resultados usan una sola fórmula: píxeles = pulgadas × PPI. Nuestras tablas se calculan con esa misma fórmula, así que los números coinciden en todas las páginas. Los ejemplos muestran resultados exactos e indican claramente cuándo un valor se ha redondeado.",
              },
            ],
          },
          {
            heading: "Fuentes y estándares",
            blocks: [
              {
                type: "p",
                text: "Nuestros valores siguen estándares publicados. La proporción fija de 96 píxeles CSS por pulgada procede de la [especificación CSS Values and Units](https://www.w3.org/TR/css-values-3/#absolute-lengths) del W3C, que también define 1 pulgada como 2,54 cm, 72 puntos y 6 picas. El A4 y los demás tamaños de papel A proceden de la norma ISO 216 (el A4 mide 210 × 297 mm). Los ejemplos de dispositivos usan la resolución y la densidad de píxeles publicadas por el fabricante, como las [especificaciones técnicas del iPhone 16 Pro de Apple](https://support.apple.com/en-us/121031).",
              },
            ],
          },
          {
            heading: "Nuestro enfoque",
            blocks: [
              {
                type: "p",
                text: "Las dimensiones en píxeles dependen de la resolución que elijas, por eso nunca presentamos un único valor como universal. Explicamos la diferencia entre la resolución de imagen (PPI) y la de la impresora (DPI), y te recomendamos seguir los requisitos exactos de tu proveedor de impresión o del sitio donde subas la imagen.",
              },
            ],
          },
          {
            heading: "Gratis y disponible en varios idiomas",
            blocks: [
              {
                type: "p",
                text: "El sitio es gratuito, no requiere cuenta y funciona en móviles, tabletas y ordenadores. Está disponible en inglés, español, ruso, francés, alemán, italiano, portugués, indonesio, árabe y sueco, con modo claro y modo oscuro.",
              },
            ],
          },
          {
            heading: "Tu privacidad",
            blocks: [
              {
                type: "p",
                text: "El conversor funciona en tu navegador y los valores que introduces no se nos envían ni se guardan. Nuestra Política de privacidad explica los detalles.",
              },
            ],
          },
        ],
      } as InfoText,
      contact: {
        h1: "Contacto",
        description:
          "Contacta con Inches to Pixel para preguntas, correcciones o ideas. Envía un mensaje con el formulario o escribe a contact@inchestopixel.com.",
        intro:
          "¿Tienes una pregunta sobre cómo convertir pulgadas a píxeles, has encontrado un error o tienes una idea para el sitio? Envíanos un mensaje con el formulario de abajo y te responderemos por correo electrónico.",
        sections: [],
      } as InfoText,
      privacy: {
        h1: "Política de privacidad",
        description:
          "Cómo trata Inches to Pixel la información: el conversor funciona en tu navegador, no hay cuentas y los únicos datos personales que recibimos son los que envías con el formulario de contacto.",
        intro:
          "Esta Política de privacidad explica qué información trata Inches to Pixel (InchestoPixel.com) cuando usas el sitio web. En resumen: el conversor funciona en tu navegador, no hay cuentas y los únicos datos personales que recibimos son los que decides enviarnos con el formulario de contacto.",
        sections: [
          {
            heading: "Información que introduces",
            blocks: [
              {
                type: "p",
                text: "Los valores que escribes en los conversores, como pulgadas, píxeles y DPI, se calculan en tu navegador. No se nos envían ni se guardan en nuestros servidores.",
              },
            ],
          },
          {
            heading: "Mensajes que nos envías",
            blocks: [
              {
                type: "p",
                text: "Si usas el formulario de contacto, recibimos tu nombre, tu correo electrónico y tu mensaje. Los usamos solo para leer y responder a tu mensaje, y los conservamos solo el tiempo necesario para esa conversación.",
              },
              {
                type: "p",
                text: "Los mensajes llegan a nuestro buzón a través de nuestro proveedor de correo, Resend, que los trata en nuestro nombre únicamente para entregarlos. Si nos escribes directamente por correo, tu mensaje lo gestiona nuestro proveedor de correo de la misma forma.",
              },
            ],
          },
          {
            heading: "Información guardada en tu dispositivo",
            blocks: [
              {
                type: "p",
                text: "Si cambias entre el modo claro y el oscuro, el sitio guarda esa elección en el almacenamiento local de tu navegador para usar el mismo tema en tu próxima visita. Este ajuste se queda en tu dispositivo, no se nos envía y no sirve para identificarte. Puedes eliminarlo en cualquier momento borrando los datos del sitio en tu navegador.",
              },
              { type: "p", text: "El sitio no usa cookies con fines publicitarios ni de seguimiento." },
            ],
          },
          {
            heading: "Información recopilada automáticamente",
            blocks: [
              {
                type: "p",
                text: "Como en la mayoría de los sitios web, los servidores que entregan nuestras páginas pueden registrar información técnica estándar, como tu dirección IP, el tipo de navegador, la página solicitada y la hora de la solicitud. Esta información se usa para ofrecer el sitio, mantenerlo seguro y resolver problemas. No la usamos para crear perfiles de visitantes.",
              },
            ],
          },
          {
            heading: "Analítica, publicidad y terceros",
            blocks: [
              {
                type: "p",
                text: "Actualmente el sitio no usa herramientas de analítica, redes publicitarias ni seguimiento de redes sociales. Las fuentes se sirven desde nuestro propio sitio, así que cargar una página no envía tu información a un proveedor de fuentes. No vendemos ni compartimos datos personales. Si esto cambia, actualizaremos esta política antes de que el cambio entre en vigor.",
              },
            ],
          },
          {
            heading: "Privacidad de los menores",
            blocks: [
              {
                type: "p",
                text: "El sitio es una herramienta de uso general. No recopila a sabiendas datos personales de menores.",
              },
            ],
          },
          {
            heading: "Tus opciones",
            blocks: [
              {
                type: "p",
                text: "Si nos has escrito y quieres que borremos tu mensaje, envía un correo a contact@inchestopixel.com y lo eliminaremos. Aparte de los mensajes de contacto, no recopilamos datos personales a través del sitio, así que normalmente no hay nada que consultar, corregir o eliminar. Puedes borrar en cualquier momento el ajuste de tema guardado en tu navegador.",
              },
            ],
          },
          {
            heading: "Cambios en esta política",
            blocks: [
              {
                type: "p",
                text: "Podemos actualizar esta Política de privacidad cuando el sitio cambie. La fecha al principio de esta página indica cuándo se actualizó por última vez.",
              },
            ],
          },
        ],
      } as InfoText,
      terms: {
        h1: "Términos de uso",
        description: "Las condiciones para usar Inches to Pixel: un conversor gratuito ofrecido tal cual, cómo puedes usar el sitio web y sus resultados, y los límites de nuestra responsabilidad.",
        intro: "Estos Términos de uso se aplican al uso que hagas de Inches to Pixel (InchestoPixel.com), incluidos sus conversores, calculadoras, tablas de referencia y guías. Léelos con atención. Al usar el sitio web, aceptas estos términos.",
        sections: [
          {
            heading: "Aceptación de estos términos",
            blocks: [
              {
                type: "p",
                text: "Al acceder al sitio web o usarlo, confirmas que has leído, entendido y aceptado estos Términos de uso. Si no estás de acuerdo, no uses el sitio web."
              }
            ]
          },
          {
            heading: "Sobre el servicio",
            blocks: [
              {
                type: "p",
                text: "Inches to Pixel es una herramienta en línea gratuita que convierte medidas físicas, como pulgadas, en dimensiones en píxeles con los DPI o PPI que elijas, y a la inversa. El sitio web también ofrece tablas de referencia y explicaciones para trabajos de impresión y pantalla."
              },
              {
                type: "p",
                text: "El servicio es gratuito. No necesitas una cuenta y los cálculos se realizan en tu navegador."
              }
            ]
          },
          {
            heading: "Uso del sitio web",
            blocks: [
              {
                type: "p",
                text: "Puedes usar el sitio web para trabajos personales, educativos y comerciales, incluidos proyectos para clientes. Al usarlo, aceptas no:"
              },
              {
                type: "list",
                items: [
                  "Usar el sitio web de cualquier forma que infrinja las leyes o normas aplicables.",
                  "Intentar acceder sin autorización al sitio web, a sus servidores o a sistemas relacionados.",
                  "Interrumpir o sobrecargar el sitio web, por ejemplo con solicitudes automatizadas, extracción de datos (scraping) o ataques.",
                  "Copiar, volver a publicar o vender el sitio web o partes sustanciales de su contenido como si fueran tuyos.",
                  "Enviar mensajes ilegales, abusivos o engañosos a través del formulario de contacto."
                ]
              }
            ]
          },
          {
            heading: "Exactitud de los resultados",
            blocks: [
              {
                type: "p",
                text: "Las conversiones usan la fórmula estándar: píxeles = pulgadas × DPI/PPI. Trabajamos para que las calculadoras y tablas sean correctas, pero los resultados pueden redondearse a píxeles enteros y la resolución adecuada depende de tu proyecto."
              },
              {
                type: "p",
                text: "Comprueba siempre los valores importantes, como los tamaños de impresión, el sangrado y los requisitos de resolución, con tu imprenta, tu editor o la especificación que sigas antes de la producción final. Eres responsable del uso que hagas de los resultados."
              }
            ]
          },
          {
            heading: "Sin asesoramiento profesional",
            blocks: [
              {
                type: "p",
                text: "El contenido del sitio web es información general para ayudarte a entender los tamaños de imagen y la resolución. No es asesoramiento profesional de impresión, diseño o técnico para tu situación concreta."
              }
            ]
          },
          {
            heading: "Propiedad intelectual",
            blocks: [
              {
                type: "p",
                text: "El diseño, los textos, los gráficos, el logotipo y el código del sitio web pertenecen a Inches to Pixel y están protegidos por derechos de autor y otras leyes. Puedes compartir enlaces a cualquier página. No puedes copiar ni reutilizar partes sustanciales del sitio web sin nuestro permiso por escrito."
              },
              {
                type: "p",
                text: "Los números que calcules son tuyos y puedes usarlos libremente en tu propio trabajo."
              }
            ]
          },
          {
            heading: "Enlaces a otros sitios web",
            blocks: [
              {
                type: "p",
                text: "Algunas páginas enlazan a otros sitios web, como páginas de ayuda de programas. Ofrecemos estos enlaces por comodidad. No controlamos esos sitios web y no somos responsables de su contenido, disponibilidad ni prácticas de privacidad."
              }
            ]
          },
          {
            heading: "Disponibilidad y cambios en el sitio web",
            blocks: [
              {
                type: "p",
                text: "Procuramos mantener el sitio web disponible, pero no garantizamos que esté siempre en línea, sin interrupciones ni errores. Podemos cambiar, añadir o eliminar funciones, páginas o contenido en cualquier momento y sin previo aviso."
              }
            ]
          },
          {
            heading: "Exclusión de garantías",
            blocks: [
              {
                type: "p",
                text: "El sitio web y su contenido se ofrecen «tal cual» y «según disponibilidad», sin garantías de ningún tipo, ya sean expresas o implícitas, incluidas las de exactitud, idoneidad para un fin concreto y no infracción."
              }
            ]
          },
          {
            heading: "Limitación de responsabilidad",
            blocks: [
              {
                type: "p",
                text: "En la máxima medida permitida por la ley, Inches to Pixel no es responsable de ninguna pérdida o daño directo, indirecto, incidental o consecuente derivado del uso, o de la imposibilidad de uso, del sitio web o de sus resultados. Esto incluye costes de reimpresión, trabajo perdido o lucro cesante."
              },
              {
                type: "p",
                text: "Nada de lo dispuesto en estos términos limita los derechos que tengas y que no puedan limitarse según la ley que te sea aplicable."
              }
            ]
          },
          {
            heading: "Privacidad",
            blocks: [
              {
                type: "p",
                text: "Nuestra [Política de privacidad](privacy) explica qué información trata el sitio web y cómo lo hace. Al usar el sitio web, también aceptas esa política."
              }
            ]
          },
          {
            heading: "Cambios en estos términos",
            blocks: [
              {
                type: "p",
                text: "Podemos actualizar estos Términos de uso de vez en cuando. La fecha que aparece al principio de esta página indica cuándo se actualizaron por última vez. Si sigues usando el sitio web después de un cambio, aceptas los términos actualizados."
              }
            ]
          },
          {
            heading: "Contacto",
            blocks: [
              {
                type: "p",
                text: "Si tienes preguntas sobre estos Términos de uso, usa nuestro [formulario de contacto](contact) o escribe a contact@inchestopixel.com."
              }
            ]
          }
        ]
      } as InfoText,
    },
    hubs: {
      // Content: Content/Software Page Content.docx
      software: {
        nav: "Software",
        h1: "Pulgadas a píxeles en software",
        seoTitle: "Pulgadas a píxeles en software: guía de conversión y tamaños",
        description: "Convierte pulgadas a píxeles con los DPI/PPI que elijas. Consulta la fórmula, ejemplos resueltos y consejos de tamaño para apps de diseño, documentos, presentaciones y hojas de cálculo.",
        answer: "Convierte pulgadas a píxeles para tu diseño, documento o presentación multiplicando la medida por la resolución requerida: píxeles = pulgadas × PPI. Por ejemplo, 1 pulgada equivale a 300 píxeles a 300 PPI, o a 96 píxeles a 96 PPI. El valor correcto depende del resultado final que buscas.",
        sections: [
          {
            heading: "Cómo convertir pulgadas a píxeles en software",
            blocks: [
              {
                type: "steps",
                items: [
                  "Identifica la medida en pulgadas. En una imagen rectangular, trata el ancho y el alto por separado.",
                  "Elige los píxeles por pulgada que requiere tu resultado final. Usa la especificación de tu proveedor de impresión o la convención de diseño para pantalla que corresponda.",
                  "Multiplica cada medida por esa resolución.",
                  "Usa las dimensiones en píxeles resultantes al preparar la imagen y luego comprueba las dimensiones del archivo exportado."
                ]
              },
              {
                type: "note",
                text: "Si tu destino ya indica un tamaño en píxeles, usa ese tamaño directamente."
              }
            ]
          },
          {
            heading: "Fórmula y ejemplos resueltos",
            blocks: [
              {
                type: "math",
                lines: [
                  "Píxeles = pulgadas × PPI"
                ],
                large: true
              },
              {
                type: "list",
                items: [
                  "Píxeles: el número de píxeles de imagen a lo largo de una dimensión.",
                  "Pulgadas: la longitud física prevista de esa dimensión.",
                  "PPI: píxeles por pulgada."
                ]
              },
              {
                type: "p",
                text: "Para la conversión inversa:"
              },
              {
                type: "math",
                lines: [
                  "Pulgadas = píxeles ÷ PPI"
                ],
                large: true
              },
              {
                type: "note",
                text: "También puedes ver la fórmula escrita como píxeles = pulgadas × DPI. Para dimensionar imágenes, eso supone que «DPI» se usa con el sentido de píxeles de imagen por pulgada. La especificación física de puntos por pulgada de una impresora es una medida distinta."
              },
              {
                type: "sub",
                heading: "Ejemplo: una imagen de 4 × 6 pulgadas a 300 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Para una imagen de 4 pulgadas de ancho y 6 de alto:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Ancho: 4 × 300 = 1200 píxeles",
                      "Alto: 6 × 300 = 1800 píxeles"
                    ]
                  },
                  {
                    type: "p",
                    text: "El tamaño de imagen necesario es 1200 × 1800 píxeles, expresado como ancho × alto. Aquí, 300 PPI es un requisito explícito del proyecto, no un valor predeterminado universal."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Ejemplo: un ancho de 2 pulgadas en CSS",
                blocks: [
                  {
                    type: "p",
                    text: "CSS define 1 pulgada como 96 píxeles CSS, así que:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2 × 96 = 192 píxeles CSS"
                    ]
                  },
                  {
                    type: "p",
                    text: "Es una relación exacta entre unidades CSS. No garantiza que el elemento mida 2 pulgadas físicas en pantalla, y los píxeles CSS no tienen por qué coincidir uno a uno con los píxeles del dispositivo."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Ejemplo: una medida fraccionaria",
                blocks: [
                  {
                    type: "p",
                    text: "Para un ancho de 2⅜ pulgadas a 150 PPI, conserva el valor decimal completo:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2,375 × 150 = 356,25 píxeles"
                    ]
                  },
                  {
                    type: "p",
                    text: "El resultado matemático es exacto, pero una imagen rasterizada necesita un ancho en píxeles enteros. Redondeado al píxel más cercano, el ancho es de 356 píxeles. Si la especificación exige alcanzar o superar el ancho calculado, redondea hacia arriba a 357 píxeles."
                  }
                ]
              },
              {
                type: "note",
                text: "Redondea solo el resultado final."
              }
            ]
          },
          {
            heading: "Tabla de referencia de pulgadas a píxeles",
            blocks: [
              {
                type: "p",
                text: "Cada celda muestra los píxeles de una dimensión a los PPI indicados. Aplica el cálculo por separado al ancho y al alto. Para longitudes de 1/8 de pulgada a 96 pulgadas, consulta la [tabla de conversión de pulgadas a píxeles](chart)."
              },
              {
                type: "table",
                caption: "Pulgadas a píxeles a 72, 96, 150, 300 y 600 PPI",
                table: softwareTable("es", { corner: "Pulgadas", col: "{ppi} PPI" })
              },
              {
                type: "p",
                text: "Son valores aritméticos exactos, no ajustes recomendados para todos los proyectos. En CSS, la columna de 96 describe píxeles CSS y no necesariamente la densidad de píxeles de una imagen."
              }
            ]
          },
          {
            heading: "Cómo aplicar el resultado en tu software",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop: distingue entre cambiar el tamaño y remuestrear",
                blocks: [
                  {
                    type: "p",
                    text: "En Photoshop, el tamaño físico, la resolución y las dimensiones en píxeles están relacionados. Cambiar la resolución sin remuestrear cambia el tamaño de impresión previsto y conserva el número de píxeles. Remuestrear cambia el número de píxeles. Comprueba qué operación requiere tu proyecto antes de aplicar una conversión. [Explicación de Adobe sobre tamaño de imagen y remuestreo](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html) (en inglés)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Illustrator e InDesign: separa el tamaño de página de la imagen exportada",
                blocks: [
                  {
                    type: "p",
                    text: "En trabajos con Illustrator o Adobe InDesign, identifica primero si el requisito se refiere a una página física o a una imagen rasterizada. Usa la conversión para calcular los píxeles que necesita una imagen a su tamaño impreso previsto. Para tamaños de foto e impresión, consulta [pulgadas a píxeles para impresión y fotos](print)."
                  },
                  {
                    type: "p",
                    text: "Al exportar ilustraciones de Illustrator, revisa las opciones de resolución del formato elegido; un tamaño de documento en pulgadas no define por sí solo las dimensiones rasterizadas finales. [Guía de exportación de Illustrator de Adobe](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/export-artwork-from-illustrator.html) (en inglés)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Figma, Canva y Paint: comprueba la imagen final",
                blocks: [
                  {
                    type: "p",
                    text: "Para una imagen preparada en Figma, Canva o Microsoft Paint, toma las dimensiones calculadas como objetivo del archivo rasterizado final. Confirma su ancho y alto después de guardarla o exportarla."
                  },
                  {
                    type: "p",
                    text: "En Figma, revisa la escala y las dimensiones de exportación además de las dimensiones del diseño. Forman parte del flujo de exportación descrito en la [documentación de exportación de Figma](https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma) (en inglés)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "PowerPoint, Word y Google Slides: usa el tamaño de colocación previsto",
                blocks: [
                  {
                    type: "p",
                    text: "Al preparar una imagen para PowerPoint, Word o Google Slides, calcula a partir del tamaño con el que aparecerá. Una imagen que ocupará 4 pulgadas de una página impresa necesita 1200 píxeles de ancho a unos 300 PPI especificados."
                  },
                  {
                    type: "p",
                    text: "Mantén las dimensiones de la diapositiva o la página separadas de los requisitos de exportación de la imagen. Google Slides admite tamaños de página personalizados en pulgadas, centímetros, puntos o píxeles, pero ese ajuste no debe tratarse como una regla universal de resolución de exportación. [Guía de tamaño de página de Google Slides](https://support.google.com/docs/answer/3447672?co=GENIE.Platform%3DDesktop&hl=en-uk) (en inglés)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Excel y Google Sheets: calcula con una fórmula",
                blocks: [
                  {
                    type: "p",
                    text: "Si la celda A2 contiene pulgadas y B2 contiene PPI, usa esta fórmula en Excel o Google Sheets:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=A2*B2"
                    ]
                  },
                  {
                    type: "p",
                    text: "Para redondear el resultado al píxel entero más cercano:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=REDONDEAR(A2*B2;0)"
                    ]
                  },
                  {
                    type: "p",
                    text: "Esto calcula dimensiones de imagen; no fija el tamaño físico de una celda. Para trabajos de diseño en Excel, revisa por separado las unidades de medida y la vista. [Guía de Microsoft sobre el ancho de columna y el alto de fila](https://support.microsoft.com/en-gb/excel/change-the-column-width-and-row-height?appver=zxl900&helpid=20926&ns=excel&syslcid=2057&uilcid=2057&version=90) (en inglés)."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "¿Cómo cambio pulgadas a píxeles en Photoshop?",
            answer: "En Photoshop, abre Imagen > Tamaño de imagen y cambia las unidades de anchura y altura a Píxeles. Photoshop calcula las dimensiones en píxeles con el tamaño y la resolución de la imagen:\n\nPíxeles = pulgadas × PPI\n\nPor ejemplo, una imagen de 5 pulgadas de ancho a 300 PPI tiene 1500 píxeles de ancho. Cambiar solo la unidad de medida no cambia el tamaño de la imagen. La opción Remuestrear determina si el cambio de tamaño puede añadir o quitar píxeles."
          },
          {
            question: "¿Por qué las dimensiones en píxeles exportadas no coinciden con el tamaño de mi mesa de trabajo de Illustrator?",
            answer: "El tamaño de una mesa de trabajo en pulgadas no determina sus dimensiones exportadas en píxeles sin una resolución de exportación. Para una exportación rasterizada:\n\nPíxeles exportados = pulgadas de la mesa de trabajo × PPI de exportación\n\nPor ejemplo, una mesa de trabajo de 4 pulgadas de ancho exportada a 300 PPI produce un ancho de 1200 píxeles, siempre que la exportación use los límites de la mesa de trabajo. Revisa la resolución y el área exportadas cuando el resultado no coincida con tu cálculo."
          },
          {
            question: "¿Cómo convierto pulgadas a píxeles para un marco de Figma?",
            answer: "Primero, decide la resolución de salida necesaria. Multiplica el ancho y el alto previstos en pulgadas por esos PPI para calcular las dimensiones de la imagen rasterizada objetivo.\n\nPor ejemplo, una imagen que se imprimirá con 8,5 pulgadas de ancho × 11 de alto a 300 PPI necesita:\n\nAncho: 8,5 × 300 = 2550 píxeles\nAlto: 11 × 300 = 3300 píxeles\n\nRevisa la escala de exportación y las dimensiones de salida de Figma para que la imagen final coincida con ese objetivo. Este cálculo define los requisitos de la imagen rasterizada; no establece automáticamente el tamaño físico de página de un PDF."
          },
          {
            question: "¿Qué tamaño en píxeles necesito para un diseño de Canva de 8,5 × 11 pulgadas a 300 PPI?",
            answer: "Necesitas 2550 × 3300 píxeles, expresado como ancho × alto:\n\n8,5 × 300 = 2550 píxeles de ancho\n11 × 300 = 3300 píxeles de alto\n\nEstas dimensiones cubren el área final de 8,5 × 11 pulgadas. Si tu imprenta requiere sangrado, ten en cuenta esa área adicional por separado y sigue sus especificaciones. Canva también recomienda comprobar los requisitos de sangrado de tu proveedor de impresión."
          },
          {
            question: "¿Qué fórmula convierte pulgadas a píxeles en Excel?",
            answer: "Si A2 contiene pulgadas y B2 contiene PPI, escribe:\n\n=A2*B2\n\nPor ejemplo, 2,5 pulgadas a 300 PPI equivalen a 750 píxeles. Para redondear un resultado fraccionario al píxel entero más cercano, usa:\n\n=REDONDEAR(A2*B2;0)\n\nAmbas fórmulas también funcionan en Google Sheets. Haz cálculos separados para el ancho y el alto, y redondea solo el resultado final."
          }
        ]
      } as HubText,
      // Content: Content/Images Content.docx
      print: {
        nav: "Impresión y foto",
        h1: "Pulgadas a píxeles para impresión y fotos",
        seoTitle: "Calculadora de pulgadas a píxeles para impresión y fotos",
        description: "Convierte pulgadas a píxeles para copias fotográficas y pósteres. Calcula las dimensiones de la imagen con los PPI que elijas, con tamaños de impresión comunes, ejemplos y consejos de recorte.",
        answer: "Convierte pulgadas a píxeles para impresión y fotos multiplicando cada dimensión por la resolución elegida en píxeles por pulgada (PPI). Una foto de 4 × 6 pulgadas a 300 PPI necesita 1200 × 1800 píxeles. Las pulgadas por sí solas no determinan las dimensiones en píxeles: los PPI importan.",
        sections: [
          {
            heading: "Cómo convertir tu tamaño de impresión",
            blocks: [
              {
                type: "steps",
                items: [
                  "Identifica el ancho y el alto previstos de la imagen en pulgadas.",
                  "Elige unos PPI objetivo según los requisitos de tu proveedor de impresión.",
                  "Calcula cada dimensión con los mismos PPI.",
                  "Compara el resultado con las dimensiones en píxeles de tu imagen después de cualquier recorte."
                ]
              },
              {
                type: "note",
                text: "Usa el tamaño del área de imagen impresa. Si tu diseño incluye un borde, esa área puede ser más pequeña que el papel."
              }
            ]
          },
          {
            heading: "Fórmula de pulgadas a píxeles",
            blocks: [
              {
                type: "math",
                lines: [
                  "Ancho en píxeles = ancho en pulgadas × PPI",
                  "Alto en píxeles = alto en pulgadas × PPI"
                ],
                large: true
              },
              {
                type: "p",
                text: "El ancho y el alto describen el tamaño físico de la impresión. PPI significa píxeles por pulgada; los resultados se miden en píxeles, abreviados px. Calcula cada lado por separado, en lugar de multiplicar el ancho por el alto. Esta relación también te permite calcular el tamaño de impresión dividiendo los píxeles entre los PPI."
              },
              {
                type: "sub",
                heading: "Ejemplo: foto de 4 × 6 pulgadas a 300 PPI",
                blocks: [
                  {
                    type: "math",
                    lines: [
                      "Ancho: 4 × 300 = 1200 px",
                      "Alto: 6 × 300 = 1800 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Las dimensiones necesarias son 1200 × 1800 px. Para una copia horizontal de 6 × 4 pulgadas, inviértelas."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Ejemplo: foto de 8 × 10 pulgadas a 240 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Si tu proveedor de impresión acepta 240 PPI:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Ancho: 8 × 240 = 1920 px",
                      "Alto: 10 × 240 = 2400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "El resultado es 1920 × 2400 px. A 300 PPI, el mismo tamaño de impresión requiere 2400 × 3000 px."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Ejemplo: póster de 24 × 36 pulgadas a 150 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Si 150 PPI es adecuado para la impresora y la distancia de visualización:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Ancho: 24 × 150 = 3600 px",
                      "Alto: 36 × 150 = 5400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "El resultado es 3600 × 5400 px. Las resoluciones más bajas pueden funcionar en impresiones grandes que se ven desde más lejos, pero la especificación del proveedor de impresión debe guiar tu elección."
                  }
                ]
              },
              {
                type: "note",
                text: "Redondeo: conserva las medidas completas en pulgadas durante el cálculo y redondea solo las dimensiones finales en píxeles. Por ejemplo, 2,333 pulgadas × 300 PPI = 699,9 píxeles, o aproximadamente 700 px. Si debes alcanzar unos PPI mínimos, redondea hacia arriba los resultados fraccionarios. Redondear a píxeles enteros puede cambiar ligeramente el tamaño físico exacto o las proporciones."
              }
            ]
          },
          {
            heading: "Tamaños de copias fotográficas en píxeles",
            blocks: [
              {
                type: "p",
                text: "Son cálculos exactos para las dimensiones indicadas, sin sangrado ni bordes. La columna de 150 PPI es una comparación, no una recomendación para todas las impresiones. Para tamaños de papel como US Letter y A4, consulta [tamaños de papel comunes en píxeles](sizes)."
              },
              {
                type: "table",
                caption: "Tamaños de copias fotográficas en píxeles a 150 y 300 PPI",
                table: printTable("es", { corner: "Tamaño de impresión (pulgadas)", cols: ["A 150 PPI (px)", "A 300 PPI (px)"], row: "{w} × {h}" })
              }
            ]
          },
          {
            heading: "Cómo elegir los PPI para tu impresión",
            blocks: [
              {
                type: "p",
                text: "300 PPI es un buen punto de partida para copias fotográficas detalladas que se ven de cerca. Usa otro valor cuando tu proveedor de impresión lo pida. Un objetivo más bajo, como 240 PPI, puede ser adecuado para un flujo de trabajo concreto; no es una definición universal de «calidad fotográfica estándar»."
              },
              {
                type: "p",
                text: "Los pósteres y pancartas grandes pueden tolerar menos PPI porque se ven desde más lejos. El tamaño por sí solo no determina la resolución adecuada: un póster con texto pequeño que se ve de cerca tiene necesidades distintas de las de un cartel que se ve a distancia."
              }
            ]
          },
          {
            heading: "Revisa estos detalles antes de imprimir",
            blocks: [
              {
                type: "sub",
                heading: "PPI y DPI describen cosas distintas",
                blocks: [
                  {
                    type: "p",
                    text: "PPI describe la densidad de píxeles de la imagen a un tamaño de impresión determinado. DPI describe los puntos que imprime una impresora. Los DPI anunciados de una impresora no son el valor que debes introducir automáticamente en un cálculo de tamaño de imagen. Usa los PPI de imagen solicitados."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Respeta las proporciones de la foto",
                blocks: [
                  {
                    type: "p",
                    text: "Una copia de 4 × 6 tiene una relación de aspecto de 2:3; una de 8 × 10 tiene una relación de 4:5. La misma foto no puede llenar ambas formas sin cambios."
                  },
                  {
                    type: "p",
                    text: "Para conservar las proporciones, recorta la imagen para que encaje o deja bordes. Estirarla cambia la forma de las personas y los objetos. Revisa las dimensiones en píxeles que quedan después de recortar."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Añade sangrado solo cuando se requiera",
                blocks: [
                  {
                    type: "p",
                    text: "El sangrado extiende el diseño más allá del borde de corte final para que pequeños desplazamientos al cortar no dejen franjas blancas. Sigue la cantidad que exige tu imprenta."
                  },
                  {
                    type: "p",
                    text: "Por ejemplo, si una imprenta pide 0,125 pulgadas de sangrado en cada lado de un diseño de 4 × 6 pulgadas:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Ancho total: 4 + 0,125 + 0,125 = 4,25 pulgadas",
                      "Alto total: 6 + 0,125 + 0,125 = 6,25 pulgadas",
                      "A 300 PPI: 1275 × 1875 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "El tamaño final recortado sigue siendo de 4 × 6 pulgadas."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Comprueba los píxeles que realmente tienes",
                blocks: [
                  {
                    type: "p",
                    text: "Aumentar las dimensiones en píxeles mediante remuestreo no recupera automáticamente el detalle fotográfico que falta. Cambiar solo el ajuste de PPI sin remuestrear deja igual el número de píxeles."
                  },
                  {
                    type: "p",
                    text: "Comprueba la resolución efectiva al tamaño impreso final:"
                  },
                  {
                    type: "math",
                    lines: [
                      "PPI efectivos = dimensión en píxeles ÷ dimensión impresa en pulgadas"
                    ]
                  },
                  {
                    type: "p",
                    text: "Una imagen de 2400 × 3000 px impresa a 8 × 10 pulgadas tiene 300 PPI en ambos lados. Revisa las dos dimensiones después de recortar y confirma que el diseño de impresión usa el tamaño previsto."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "¿Puedo imprimir una imagen marcada como 72 PPI?",
            answer: "Sí. La etiqueta por sí sola no indica si la imagen tiene suficientes píxeles. Por ejemplo, una imagen de 1200 × 1800 px ofrece 300 PPI al imprimirse a 4 × 6 pulgadas, aunque antes tuviera un ajuste de 72 PPI. Las dimensiones reales en píxeles y el tamaño final de impresión determinan los PPI efectivos."
          },
          {
            question: "¿Alcanzar los píxeles objetivo garantiza una foto nítida?",
            answer: "No. El cálculo establece la densidad de píxeles al tamaño elegido. Una foto que ya está borrosa, muy comprimida o mal enfocada puede seguir viéndose mal aunque sus dimensiones en píxeles alcancen el objetivo. Revisa la imagen original además de sus dimensiones."
          },
          {
            question: "¿Cambiar los DPI cambia el número de píxeles de una imagen?",
            answer: "No. Los DPI solo indican cuántos píxeles se imprimen por pulgada, así que cambian el tamaño impreso. Las dimensiones en píxeles de la imagen siguen siendo las mismas a menos que la remuestrees."
          },
          {
            question: "¿Qué PPI debo usar para imprimir?",
            answer: "300 PPI es un buen punto de partida para impresiones detalladas que se ven de cerca. Sin embargo, la resolución adecuada depende del tamaño de impresión, la distancia de visualización, la calidad de la imagen y las especificaciones del proveedor de impresión. PPI describe la densidad de píxeles de la imagen, mientras que DPI describe la resolución de puntos de la impresora."
          }
        ]
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Tamaños",
        crumb: "Tamaños comunes",
        h1: "Tamaños comunes en píxeles",
        seoTitle: "Tamaños comunes en píxeles a 72, 96, 150 y 300 PPI",
        description:
          "Consulta A4, Carta, Tabloide y Media carta en píxeles a 72, 96, 150 y 300 PPI. Incluye fórmulas de conversión y consejos para preparar la impresión.",
        answer:
          "A 300 PPI, el tamaño Carta mide 2550 × 3300 píxeles y el A4, 2480 × 3508 píxeles. Usa la tabla de abajo para encontrar las dimensiones en píxeles de los tamaños de papel habituales, o calcula un tamaño personalizado a partir de su ancho, alto y resolución.",
        sections: [
          {
            heading: "Tamaños de papel habituales en píxeles",
            blocks: [
              {
                type: "p",
                text: "Todas las medidas son ancho × alto en orientación vertical. PPI significa píxeles por pulgada; las herramientas de conversión suelen llamar a este ajuste DPI.",
              },
              {
                type: "table",
                caption: "Tamaños de papel habituales en píxeles a 72, 96, 150 y 300 PPI",
                table: paperTable("es", {
                  corner: "Tamaño de papel",
                  inches: "Pulgadas",
                  names: ["Carta (EE. UU.)", "A4", "Tabloide", "Media carta", "Personalizado"],
                }),
              },
              {
                type: "p",
                text: "*El A4 mide exactamente 210 × 297 mm. Sus medidas en pulgadas son aproximadas. Los valores en píxeles de la tabla usan las medidas en milímetros y se redondean al píxel entero más cercano.",
              },
            ],
          },
          {
            heading: "Cómo convertir pulgadas a píxeles",
            blocks: [
              { type: "p", text: "Multiplica cada dimensión en pulgadas por la resolución de imagen requerida:" },
              {
                type: "math",
                lines: ["Ancho en píxeles = ancho en pulgadas × PPI", "Alto en píxeles = alto en pulgadas × PPI"],
              },
              {
                type: "p",
                text: "Para una página de 8,5 × 11 pulgadas a 300 PPI: 8,5 × 300 = 2550 píxeles de ancho y 11 × 300 = 3300 píxeles de alto. Para medidas en milímetros, usa píxeles = milímetros ÷ 25,4 × PPI.",
              },
            ],
          },
          {
            heading: "¿Qué resolución deberías usar?",
            blocks: [
              {
                type: "p",
                text: "Para muchas impresiones de alta calidad, 300 PPI es un buen punto de partida. Sigue las especificaciones de tu proveedor de impresión; las impresiones grandes que se ven a distancia pueden necesitar menos resolución. Para elegir la resolución de tus impresiones, consulta [cómo elegir el PPI para fotos impresas](print).",
              },
              {
                type: "p",
                text: "Para sitios web y gráficos digitales, elige dimensiones en píxeles que se ajusten a la pantalla o plataforma prevista. CSS define 1 pulgada como 96 píxeles CSS, pero eso no significa que todas las pantallas tengan 96 píxeles físicos por pulgada. Ni 72 ni 96 PPI son un requisito universal para las imágenes web. Para imágenes en apps de diseño y ofimática, consulta [pulgadas a píxeles en software](software).",
              },
            ],
          },
          {
            heading: "Cómo elegir las dimensiones de papel correctas",
            blocks: [
              {
                type: "sub",
                heading: "Carta (EE. UU.) y 8 × 11 pulgadas",
                blocks: [
                  {
                    type: "p",
                    text: "El tamaño Carta mide 8,5 × 11 pulgadas. Una página real de 8 × 11 pulgadas es más estrecha y necesita 2400 × 3300 píxeles a 300 PPI. Comprueba el tamaño de papel previsto antes de crear tu archivo.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Papel A4",
                blocks: [
                  {
                    type: "p",
                    text: "El A4 mide 210 × 297 mm y es más estrecho y más alto que el Carta. Calcula a partir de los milímetros para evitar errores de redondeo: 210 ÷ 25,4 × 300 se redondea a 2480 píxeles. Si multiplicas el ancho redondeado de 8,27 pulgadas por 300, obtienes 2481 píxeles.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloide y Media carta",
                blocks: [
                  {
                    type: "p",
                    text: "El Tabloide mide 11 × 17 pulgadas y tiene el doble de superficie que el Carta. La Media carta mide 5,5 × 8,5 pulgadas y tiene la mitad de su superficie. Usa la tabla para elegir la resolución de tu diseño.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "¿DPI y PPI son lo mismo?",
            answer:
              "No. PPI describe los píxeles de imagen por pulgada, mientras que DPI describe los puntos que una impresora puede producir por pulgada. Para calcular pulgadas a píxeles, usa el PPI de imagen previsto aunque la herramienta llame DPI a ese campo.",
          },
          {
            question: "¿Cómo calculo las dimensiones en horizontal?",
            answer:
              "Intercambia el ancho y el alto. A 300 PPI, el Carta en horizontal mide 3300 × 2550 píxeles y el Tabloide en horizontal, 5100 × 3300 píxeles.",
          },
          {
            question: "¿Qué DPI debo usar para pantallas y la web?",
            answer:
              "Usa 96 DPI para el trabajo web y CSS, ya que CSS define 96 px por pulgada. Algunas herramientas de diseño y programas más antiguos usan 72 DPI como estándar.",
          },
          {
            question: "¿Qué tamaño en píxeles tiene una página US Letter a 300 PPI?",
            answer:
              "US Letter mide 8,5 × 11 pulgadas, lo que equivale a 2550 × 3300 px a 300 PPI.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("es", {
        nav: "Tabla",
        crumb: "Tabla de conversión",
        h1: "Tabla de conversión de pulgadas a píxeles",
        seoTitle: "Tabla de conversión de pulgadas a píxeles (72, 96, 150, 300 DPI)",
        description:
          "Tabla de pulgadas a píxeles de 1/8 de pulgada a 96 pulgadas a 72, 96, 150 y 300 DPI, con conversiones comunes y la fórmula Píxeles = Pulgadas × DPI.",
        answer: "Fórmula: Píxeles = Pulgadas × DPI",
        intro:
          "Esta tabla convierte longitudes de 1/8 de pulgada a 96 pulgadas en píxeles a 72, 96, 150 y 300 DPI. Aquí, DPI significa la resolución de la imagen en píxeles por pulgada. Busca tu longitud en la primera columna y lee el valor en la columna de tu resolución, o usa el conversor de abajo para cualquier otro valor. Para tamaños de papel completos como US Letter y A4, consulta [tamaños de papel comunes en píxeles](sizes).",
        chart: {
          heading: "Tabla de pulgadas a píxeles a 72, 96, 150 y 300 DPI",
          caption: "Tabla de conversión de pulgadas a píxeles a 72, 96, 150 y 300 DPI",
          corner: "Pulgadas",
          col: "{dpi} DPI (px)",
          eighth: "1/8 ({v})",
        },
        common: {
          heading: "Conversiones comunes de pulgadas a píxeles",
          items: ["1/8 de pulgada", "1 pulgada", "2 pulgadas", "2,5 pulgadas", "3 pulgadas", "4 pulgadas", "6 pulgadas", "8,5 pulgadas", "11 pulgadas"],
          body: "{label} son {px72} px a 72 DPI, {px96} px a 96 DPI, {px150} px a 150 DPI y {px300} px a 300 DPI.",
        },
        faq: [
          {
            question: "¿Cuántos píxeles hay en una pulgada?",
            answer:
              "Depende de los DPI. Una pulgada equivale a 72 px a 72 DPI, 96 px a 96 DPI, 150 px a 150 DPI y 300 px a 300 DPI.",
          },
          {
            question: "¿Cómo convierto pulgadas a píxeles?",
            answer:
              "Multiplica el número de pulgadas por los DPI. Por ejemplo, {#8.5} pulgadas a 300 DPI son {#8.5} × 300 = {#2550} px.",
          },
          {
            question: "¿Cómo convierto píxeles a pulgadas?",
            answer:
              "Divide el número de píxeles entre los DPI. Por ejemplo, {#1200} px a 300 DPI son {#1200} ÷ 300 = 4 pulgadas.",
          },
          {
            question: "¿Por qué algunos resultados tienen decimales?",
            answer:
              "Algunas conversiones no dan números enteros, como 1/8 de pulgada a 150 DPI, que son {#18.75} px. Los píxeles son unidades enteras, así que el resultado suele redondearse al píxel más cercano (19 px).",
          },
        ],
      }),
    },
  },
};
