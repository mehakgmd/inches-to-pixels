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
      quality: { archival: "Calidad de impresión de archivo", proof: "Calidad de prueba de impresión", screen: "Resolución de pantalla" },
      qualityInline: { archival: "calidad de impresión de archivo", proof: "calidad de prueba de impresión", screen: "resolución de pantalla" },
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
      info: { about: "Sobre nosotros", contact: "Contacto", privacy: "Política de privacidad" },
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
      invalidName: "Introduce tu nombre.",
      invalidEmail: "Introduce un correo electrónico válido.",
      invalidMessage: "Escribe un mensaje de al menos 10 caracteres.",
      privacyNote: "Usamos tu nombre y tu correo solo para responderte. Consulta nuestra",
    },
    faq: { eyebrow: "Preguntas frecuentes", title: "RESPUESTAS DE", highlight: "EXPERTOS" },
    hero: {
      badge: "El arte de la escala digital",
      badgeRule: "1 PULG = 96 PX",
      h1Before: "Conversor de pulgadas a ",
      h1Highlight: "píxeles",
      h1After: "",
      shelfTitle: "Elige la resolución de destino (DPI / PPI)",
      tags: { standard: "Estándar", fineArt: "Bellas artes" },
      presets: [
        { label: "Estándar web", desc: "Web antigua y pantallas" },
        { label: "Estándar CSS", desc: "W3C y Windows nativo" },
        { label: "Borrador editorial", desc: "Periódicos y pruebas" },
        { label: "Impresión artística", desc: "Giclée de museo y libros" },
        { label: "Pantalla Retina", desc: "OLED y móviles insignia" },
      ],
      equations: [
        { label: "Regla W3C", value: "1 in = 96 px", note: "estándar CSS" },
        { label: "Regla de impresión de museo", value: "1 in = 300 px", note: "a 300 DPI" },
        { label: "Equivalencia métrica", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
      ],
    },
    converter: {
      title: "Conversor de pulgadas a píxeles",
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
      pixelsAt: "Píxeles a {dpi} DPI",
      copyPixels: "Copiar píxeles",
      formulaTitle: "La fórmula",
      formula: "Píxeles = Pulgadas × DPI",
      reverse: "Inversa: Pulgadas = Píxeles ÷ DPI",
      copyCss: "Copiar CSS",
    },
    visual: {
      eyebrow: "Vista en tiempo real",
      title: "EL VISOR",
      highlight: "ARQUITECTÓNICO",
      description:
        "Observa cómo la escala física en pulgadas se traduce en estructuras de píxeles digitales en vivo. Alterna entre el dibujo de precisión, la lupa de píxeles de joyero y la exposición de galería.",
      modeAria: "Modo de vista previa",
      modes: { canvas: "Lienzo técnico", loupe: "Lupa de píxeles", gallery: "Salón de galería" },
      zoomOut: "Alejar",
      zoomIn: "Acercar",
      resetZoom: "Restablecer zoom",
      summary: "{w} por {h} pulgadas, {wpx} por {hpx} píxeles a {dpi} DPI",
      loupeTitle: "Una pulgada física bajo la lupa",
      loupeDesc: "Cómo cambia la densidad de la cuadrícula de la pantalla (72 DPI) al estándar CSS (96 DPI) y a la impresión artística (300 DPI).",
      loupe72: "72 DPI · Web antigua",
      loupe72Note: "Bordes de píxel gruesos visibles a simple vista.",
      loupe96: "96 DPI · CSS del W3C",
      loupe96Note: "1 pulgada equivale exactamente a 96 píxeles CSS.",
      loupe300: "300 DPI · Archivo",
      loupe300Note: "Tono continuo sin cortes.",
      yourSetting: "Tu ajuste:",
    },
    slides: {
      eyebrow: "Clase magistral visual y diapositivas",
      title: "PULGADAS A PÍXELES",
      highlight: "VISUALES Y DIAPOSITIVAS",
      description:
        "Una exploración visual interactiva de la física de pulgadas a píxeles, los estándares del W3C, la geometría de subpíxeles Retina y las escalas de impresión de lujo.",
      carouselAria: "Diapositivas de pulgadas a píxeles",
      slide: "Diapositiva",
      pauseAria: "Pausar la presentación automática",
      playAria: "Iniciar la presentación automática",
      pause: "Pausa",
      play: "Reproducir",
      prev: "Diapositiva anterior",
      next: "Diapositiva siguiente",
      slideOf: "{n} de {total}: {title}",
      axiom: "Axioma matemático:",
      calibrate: "CALIBRAR EL CONVERSOR CON ESTA ESPECIFICACIÓN",
      chooseSlide: "Elegir diapositiva",
      slideLabel: "Diapositiva {n}: {title}",
      specsTitle: "Especificaciones de la diapositiva:",
      items: [
        {
          badge: "ARQUITECTURA FUNDAMENTAL",
          title: "El origen de la pulgada digital",
          subtitle: "Cómo la densidad convierte la distancia en realidad rasterizada",
          quote: "Una pulgada física es constante en bronce; en el mundo digital, su magnitud la dicta la densidad.",
          keyFormula: "Píxeles = Pulgadas × DPI (puntos por pulgada)",
          description:
            "A diferencia de una regla física de latón o acero, una pulgada digital no tiene un número fijo de píxeles. Su cantidad de píxeles crece directamente con los DPI (puntos por pulgada) del medio.",
          specs: [
            { label: "72 DPI (Web 1.0)", value: "72 píxeles" },
            { label: "96 DPI (estándar CSS)", value: "96 píxeles" },
            { label: "150 DPI (editorial)", value: "150 píxeles" },
            { label: "300 DPI (bellas artes)", value: "300 píxeles" },
            { label: "600 DPI (ultrafino)", value: "600 píxeles" },
          ],
        },
        {
          badge: "EL CANON FORMAL DEL W3C",
          title: "El estándar de 96 píxeles CSS",
          subtitle: "El ancla matemática de la web global",
          quote: "1in = 96px no es una aproximación: es una constante inmutable recogida en las especificaciones CSS del W3C.",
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
          badge: "ESTÁNDARES GICLÉE DE ARCHIVO",
          title: "Arte de museo y 300 DPI",
          subtitle: "El umbral imperceptible de la visión humana",
          quote: "La impresión de lujo exige un mínimo de 300 DPI: el punto en que cada gota de tinta se funde en un tono continuo.",
          keyFormula: "Píxeles necesarios = Pulgadas de destino × 300 DPI",
          description:
            "Al mirar copias de galería a una distancia normal de lectura de 12 a 14 pulgadas, la retina humana distingue hasta 300 puntos por pulgada. Por debajo de 300 DPI, el pixelado escalonado resta nitidez a los bordes.",
          specs: [
            { label: "Estándar de museo", value: "Giclée a 300 DPI" },
            { label: "Marco de lujo 16×20\"", value: "4800 × 6000 px" },
            { label: "Carga total del sensor", value: "28,8 megapíxeles" },
            { label: "Densidad de gotas de tinta", value: "1200 - 2400 gotas" },
            { label: "Durabilidad de archivo", value: "Más de 100 años" },
          ],
        },
        {
          badge: "PANTALLAS RETINA Y DE ALTA DENSIDAD",
          title: "La relación de píxeles del dispositivo (DPR)",
          subtitle: "Píxeles físicos frente a píxeles CSS abstractos",
          quote: "En una pantalla Super Retina 3x, 1 pulgada CSS sigue valiendo 96 unidades CSS, pero ocupa 288 diodos físicos.",
          keyFormula: "Px físicos del dispositivo = Px CSS × DPR (1x, 2x, 3x)",
          description:
            "Las pantallas Super Retina XDR de Apple y las modernas 4K/8K separan los píxeles físicos del hardware de los píxeles lógicos de CSS. Una línea CSS de 96 px en un iPhone 16 Pro se dibuja con casi 300 microsubpíxeles OLED físicos.",
          specs: [
            { label: "1 pulgada CSS", value: "96 px CSS" },
            { label: "Factor DPR de Apple", value: "3,00x Super Retina" },
            { label: "Px físicos de hardware", value: "288 px de hardware" },
            { label: "PPI del hardware", value: "460 PPI" },
            { label: "Disposición de subpíxeles", value: "OLED PenTile en diamante" },
          ],
        },
        {
          badge: "PROPORCIONES SELECCIONADAS",
          title: "La matriz de marcos de lujo",
          subtitle: "Tamaños arquitectónicos y artísticos estándar a 300 DPI",
          quote: "Las proporciones áureas del enmarcado clásico, traducidas a especificaciones digitales exactas.",
          keyFormula: "Calidad de archivo (300 DPI) = Exposición de galería impecable",
          description:
            "Desde los retratos clásicos de salón hasta las grandes piezas de museo, cada tamaño de marco en pulgadas corresponde a un lienzo de píxeles exacto para una reproducción sin defectos.",
          specs: [
            { label: "Retrato de galería 8 × 10\"", value: "2400 × 3000 px" },
            { label: "Copia de salón 11 × 14\"", value: "3300 × 4200 px" },
            { label: "Marco de coleccionista 16 × 20\"", value: "4800 × 6000 px" },
            { label: "Gran formato 24 × 36\"", value: "7200 × 10.800 px" },
            { label: "Mural de museo 40 × 60\"", value: "12.000 × 18.000 px" },
          ],
        },
      ],
      spectrum: {
        title: "1 PULGADA FÍSICA EN DISTINTAS DENSIDADES",
        bars: ["72 DPI (pantalla antigua)", "96 DPI (CSS del W3C)", "150 DPI (prueba editorial)", "300 DPI (giclée artístico)"],
        note: "A 300 DPI, 1 pulgada contiene más de 4 veces los píxeles de los antiguos estándares web.",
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
        title: "PIXELADO RASTER FRENTE A TONO GICLÉE CONTINUO",
        printed72: "Impreso a 72 DPI",
        jagged: "Bordes dentados visibles (aliasing)",
        archival300: "Archivo a 300 DPI",
        smooth: "Curva continua y nítida",
        summary: "16 × 20 pulgadas a 300 DPI = 4800 × 6000 píxeles (28,8 MP)",
      },
      retina: {
        title: "GEOMETRÍA DE SUBPÍXELES Y RELACIÓN DE PÍXELES",
        rows: [
          { name: "Pantalla 1x DPR", device: "Monitor estándar antiguo", value: "1 px CSS = 1 px físico" },
          { name: "2x DPR (Retina)", device: "MacBook Pro y iPad Pro", value: "1 px CSS = 4 px físicos (2×2)" },
          { name: "3x DPR (Super Retina XDR)", device: "iPhone Pro OLED", value: "1 px CSS = 9 px físicos (3×3)" },
        ],
        summary: "1 pulgada en iPhone 16 Pro = 96 px CSS = ",
        summaryStrong: "288 píxeles físicos",
      },
      framing: {
        title: "PROPORCIONES DE PARED DE GALERÍA A 300 DPI",
        sensor: "Sensor: {mp}",
        note: "Para grandes formatos (24×36\" o más), los sensores de formato medio de alta resolución o el escalado con IA evitan el grano.",
      },
    },
    presets: {
      eyebrow: "Índice de dimensiones seleccionadas",
      title: "LA MATRIZ DE",
      highlight: "DIMENSIONES",
      description:
        "Un compendio de dimensiones de referencia para enmarcado de museo, papelería editorial, pantallas insignia y recursos digitales.",
      filterAria: "Filtrar tamaños por categoría",
      categories: {
        all: "Todos los formatos",
        art: "Arte y enmarcado",
        editorial: "Editorial y libros",
        device: "Pantallas de dispositivos",
        social: "Digital y redes",
      },
      showing: "Mostrando {shown} de {total} tamaños",
      recommended: "{dpi} DPI recomendados",
      physicalSize: "Tamaño físico",
      web: "96 DPI (web)",
      print: "300 DPI (impresión)",
      use: "USAR ESTE TAMAÑO",
      useAria: "Usar {name} a {dpi} DPI en el conversor",
      items: [
        { name: "Retrato de galería clásico 8 × 10\"", description: "Estándar icónico de retrato de museo y enmarcado artístico." },
        { name: "Copia de exposición 11 × 14\"", description: "Copia de archivo estándar para galerías de interior." },
        { name: "Marco de pared de coleccionista 16 × 20\"", description: "Dimensión preferida para espacios con gran impacto visual." },
        { name: "Obra de gran formato 24 × 36\"", description: "Pieza central para residencias de lujo." },
        { name: "Mural arquitectónico 30 × 40\"", description: "Pieza a escala de museo con toda la profundidad tonal." },
        { name: "Hoja Carta EE. UU. 8,5 × 11\"", description: "Papelería estándar estadounidense para documentos." },
        { name: "A4 internacional 8,27 × 11,69\"", description: "Papel estándar mundial (ISO 216) para impresión internacional." },
        { name: "Tarjeta de visita ejecutiva 3,5 × 2,0\"", description: "Estándar de tarjeta de visita a medida con estampado dorado." },
        { name: "Libro de arte monográfico 12 × 12\"", description: "Doble página cuadrada de libro de mesa de lujo." },
        { name: "Pantalla del iPhone 16 Pro (física)", description: "Dimensión física de la pantalla Super Retina insignia." },
        { name: "Pantalla del MacBook Pro de 16,2\" (física)", description: "Dimensión física de la pantalla Liquid Retina XDR." },
        { name: "Televisor 4K de 55\" (físico)", description: "Dimensiones físicas de un panel UHD de 3840×2160." },
        { name: "Lienzo cuadrado de 1080 × 1080 px", description: "Recurso cuadrado de 1080 px expresado en pulgadas a 96 DPI." },
        { name: "Reel/Historia vertical de 1080 × 1920 px", description: "Lienzo móvil a pantalla completa (proporción 9:16)." },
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
      siteTitle: "Conversor de pulgadas a píxeles | Convierte con PPI",
      siteDescription:
        "Convierte pulgadas a píxeles con el PPI que elijas. Aprende la fórmula, calcula ancho y alto y consulta dimensiones de ejemplo para impresión y CSS.",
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
        "Conversor gratuito de pulgadas a píxeles para pantalla e impresión. Convierte cualquier tamaño a cualquier DPI, comprueba tamaños de impresión y consulta valores habituales en un solo lugar.",
      openConverter: "Abrir el conversor",
      pages: "Páginas",
      copyright: "©2026 InchestoPixel.com",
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
          "Aquí, los encabezados DPI se refieren a la [resolución de imagen en PPI](print), no a la resolución de hardware de la impresora.",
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
    },
    hubs: {
      software: {
        nav: "Software",
        h1: "Pulgadas a píxeles en software",
        seoTitle: "Pulgadas a píxeles en software: guía de conversión PPI",
        description:
          "Convierte pulgadas a píxeles con el PPI de tu proyecto. Consulta ejemplos resueltos y descubre cómo las dimensiones, el remuestreo y los ajustes de exportación afectan al resultado.",
        answer:
          "Convierte pulgadas a píxeles multiplicando la medida en pulgadas por los píxeles por pulgada (PPI) requeridos. Una pulgada equivale a 300 px a 300 PPI o a 96 px a 96 PPI. Al convertir en un programa, usa la resolución que exige tu salida, no un valor predeterminado supuestamente universal.",
        sections: [
          {
            heading: "Cómo convertir tus dimensiones",
            blocks: [
              {
                type: "steps",
                items: [
                  "Identifica el ancho o el alto que necesitas en pulgadas.",
                  "Elige el PPI que requiere esa salida. Para imprimir, consulta la resolución de imagen que especifica la imprenta.",
                  "Calcula el número de píxeles con la medida en pulgadas y el PPI.",
                  "Repite el cálculo para la otra dimensión con el mismo PPI.",
                ],
              },
              {
                type: "note",
                text: "Si partes de una imagen existente, conserva sus proporciones. Si el ancho y el alto requeridos tienen otra relación de aspecto, recorta la imagen o añade espacio alrededor en lugar de estirarla.",
              },
            ],
          },
          {
            heading: "Fórmula y ejemplos",
            blocks: [
              { type: "math", lines: ["Píxeles = Pulgadas × PPI"], large: true },
              {
                type: "list",
                items: [
                  "Píxeles (px): el número de píxeles de imagen a lo largo de una dimensión.",
                  "Pulgadas (in): la longitud física prevista de esa dimensión.",
                  "PPI: el número de píxeles de imagen por pulgada a ese tamaño.",
                ],
              },
              { type: "p", text: "El cálculo se aplica por separado al ancho y al alto." },
              {
                type: "sub",
                heading: "Una imagen de 4 × 6 pulgadas a 300 PPI",
                blocks: [
                  { type: "math", lines: ["Ancho: 4 × 300 = 1200 px", "Alto: 6 × 300 = 1800 px"] },
                  {
                    type: "p",
                    text: "Las dimensiones de destino son 1200 × 1800 px, sin sangrado ni borde adicionales.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Una imagen de 8 × 10 pulgadas a 150 PPI",
                blocks: [
                  { type: "math", lines: ["Ancho: 8 × 150 = 1200 px", "Alto: 10 × 150 = 1500 px"] },
                  {
                    type: "p",
                    text: "El resultado es 1200 × 1500 px. Este ejemplo usa 150 PPI como requisito indicado, no como recomendación para cualquier trabajo de impresión.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Una medida con decimales",
                blocks: [
                  { type: "p", text: "Para un ancho de 2,125 pulgadas a 300 PPI:" },
                  { type: "math", lines: ["2,125 × 300 = 637,5 px"] },
                  {
                    type: "p",
                    text: "El resultado matemático es exacto, pero una imagen rasterizada necesita un ancho entero. Redondeando al píxel más cercano, usa 638 px. A 300 PPI, eso equivale aproximadamente a 2,127 pulgadas.",
                  },
                ],
              },
              {
                type: "note",
                text: "Redondea al final del cálculo. Si una especificación de producción fija un mínimo de píxeles, redondea hacia arriba cuando sea necesario para cumplirlo.",
              },
            ],
          },
          {
            heading: "Tabla de conversión rápida",
            blocks: [
              {
                type: "p",
                text: "Estos valores son exactos para el PPI indicado. Las columnas son ejemplos de cálculo, no valores predeterminados de ningún programa.",
              },
              {
                type: "table",
                caption: "Pulgadas a píxeles a 96, 150 y 300 PPI",
                table: softwareTable("es", {
                  corner: "Longitud (pulgadas)",
                  cols: ["A 96 PPI (px)", "A 150 PPI (px)", "A 300 PPI (px)"],
                }),
              },
            ],
          },
          {
            heading: "Aplica el resultado en tu software",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop: distingue entre redimensionar y remuestrear",
                blocks: [
                  {
                    type: "p",
                    text: "Compara las dimensiones en píxeles de destino con las de la imagen actual antes de hacer cambios.",
                  },
                  {
                    type: "p",
                    text: "Con el remuestreo desactivado, cambiar el PPI mantiene el número de píxeles y cambia el tamaño de impresión previsto. Con el remuestreo activado, cambiar el tamaño o la resolución puede añadir o eliminar píxeles. Mantén el ancho y el alto proporcionales al redimensionar. Adobe explica estas relaciones en su guía sobre cambio de tamaño y remuestreo.",
                  },
                  {
                    type: "p",
                    text: "Aumentar solo el PPI no crea más detalle. Ampliar mediante remuestreo añade píxeles calculados; no recupera el detalle que falta en el original.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Illustrator: revisa la resolución de exportación raster",
                blocks: [
                  {
                    type: "p",
                    text: "Una ilustración vectorial no tiene un número fijo de píxeles. Al exportarla a un formato raster como PNG o JPEG, el tamaño físico de la ilustración y la resolución de exportación determinan las dimensiones de salida.",
                  },
                  {
                    type: "p",
                    text: "Por ejemplo, un área de exportación de 4 pulgadas de ancho a 300 PPI necesita 1200 px de ancho. Comprueba las dimensiones del archivo exportado, sobre todo si la exportación incluye márgenes o límites adicionales. Los ajustes disponibles en Illustrator dependen del formato de exportación.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Figma: ten en cuenta la escala de exportación",
                blocks: [
                  {
                    type: "p",
                    text: "Para un recurso raster, calcula primero los píxeles de salida necesarios y después ten en cuenta la escala de exportación. Un marco de 600 píxeles de ancho exportado a 2× produce una imagen de 1200 píxeles de ancho. No apliques otro multiplicador si tu marco ya tiene las dimensiones de salida. Consulta los formatos y ajustes de exportación de Figma.",
                  },
                  {
                    type: "p",
                    text: "Para una imagen de 4 pulgadas de ancho destinada a imprimirse a 300 PPI, el objetivo es 1200 px de ancho, sea cual sea la combinación de marco y escala que uses para obtenerla.",
                  },
                ],
              },
            ],
          },
          {
            heading: "Evita errores comunes de conversión",
            blocks: [
              {
                type: "sub",
                heading: "PPI y DPI describen cosas distintas",
                blocks: [
                  {
                    type: "p",
                    text: "El PPI mide los píxeles de imagen por pulgada; el DPI suele medir los puntos por pulgada de una impresora. Si una especificación de impresión usa «DPI» para una imagen, confirma si se refiere al PPI de imagen requerido. No uses automáticamente la resolución de puntos del hardware de la impresora como dato del conversor.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Los píxeles CSS son unidades lógicas",
                blocks: [
                  {
                    type: "p",
                    text: "CSS define 1 pulgada como 96 píxeles CSS. Eso no significa que toda imagen deba usar 96 PPI, ni que un elemento de una pulgada CSS mida una pulgada física en todas las pantallas. Las pantallas de alta densidad pueden usar varios píxeles del dispositivo por cada píxel CSS. Consulta la explicación del W3C sobre las unidades CSS.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Comprueba el resultado final, no solo el tamaño del documento",
                blocks: [
                  {
                    type: "p",
                    text: "Al preparar una imagen para Canva, Procreate, Paint, InDesign, Word, PowerPoint o Google Slides, distingue entre las dimensiones en píxeles de la imagen y su tamaño colocado. Verifica las dimensiones finales y el tamaño de impresión previsto en lugar de suponer que el nombre del programa determina la conversión.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "¿Qué PPI debo usar?",
            answer:
              "Usa la resolución que exija tu flujo de salida. Para imprimir, pregunta a la imprenta. Para un recurso de pantalla indicado en píxeles, usa directamente esas dimensiones; puede que no necesites convertir pulgadas.",
          },
          {
            question: "¿Por qué la misma imagen se ve de distinto tamaño en cada programa?",
            answer:
              "Un programa puede ajustar la imagen a la página, mostrarla con un nivel de zoom concreto o usar los metadatos de resolución para decidir su tamaño colocado. Su tamaño aparente no indica por sí solo si cambiaron sus dimensiones en píxeles.",
          },
          {
            question: "¿Puedo calcular pulgadas a píxeles en Excel o Google Sheets?",
            answer:
              "Sí. Si la celda A2 contiene pulgadas y B2 contiene el PPI, usa:\n=A2*B2\nPara redondear una medida positiva al píxel entero más cercano, usa (en Excel en español):\n=REDONDEAR(A2*B2;0)\nEsto calcula una dimensión en píxeles; no cambia el tamaño de una imagen ni el ancho de una columna de la hoja.",
          },
        ],
      } as HubText,
      // Content: Content/Inches to Pixels for Images.docx
      print: {
        nav: "Impresión y foto",
        h1: "Conversor de pulgadas a píxeles para impresión y fotos",
        description:
          "Convierte pulgadas a píxeles para impresiones y fotos con el PPI que necesites. Consulta la fórmula, ejemplos resueltos y los tamaños 4×6, 5×7, 8×10 y 8,5×11 en píxeles.",
        answer:
          "Convierte pulgadas a píxeles para imágenes y fotos con la resolución que necesites en píxeles por pulgada (PPI). Píxeles = pulgadas × PPI, así que 1 pulgada equivale a 300 píxeles a 300 PPI o a 150 píxeles a 150 PPI. Sin una resolución indicada, una pulgada no tiene un valor fijo en píxeles.",
        sections: [
          {
            heading: "Cómo convertir pulgadas a píxeles",
            blocks: [
              {
                type: "steps",
                items: [
                  "Determina el ancho y el alto de impresión previstos en pulgadas.",
                  "Elige la resolución de imagen que exige tu proveedor de impresión o tu proyecto.",
                  "Calcula cada dimensión con el mismo valor de PPI.",
                  "Usa el ancho y el alto en píxeles resultantes al preparar la imagen.",
                ],
              },
              {
                type: "note",
                text: "Mantén el ancho y el alto en el orden correcto: una foto horizontal es más ancha que alta, mientras que una foto vertical es más alta que ancha.",
              },
            ],
          },
          {
            heading: "Fórmula y ejemplos resueltos",
            blocks: [
              { type: "math", lines: ["Píxeles = pulgadas × PPI"], large: true },
              { type: "p", text: "Para una imagen completa:" },
              {
                type: "math",
                lines: ["Ancho en píxeles = ancho en pulgadas × PPI", "Alto en píxeles = alto en pulgadas × PPI"],
              },
              {
                type: "p",
                text: "«Pulgadas» describe la medida física prevista. «PPI» significa píxeles por pulgada. El resultado es el número de píxeles a lo largo de cada borde, suponiendo la misma densidad de píxeles en horizontal y en vertical.",
              },
              {
                type: "sub",
                heading: "Una foto de 6 × 4 pulgadas a 300 PPI",
                blocks: [
                  { type: "math", lines: ["Ancho: 6 × 300 = 1800 píxeles", "Alto: 4 × 300 = 1200 píxeles"] },
                  { type: "p", text: "Las dimensiones de imagen necesarias son 1800 × 1200 píxeles." },
                ],
              },
              {
                type: "sub",
                heading: "Una imagen de 8 × 10 pulgadas a 150 PPI",
                blocks: [
                  { type: "math", lines: ["Ancho: 8 × 150 = 1200 píxeles", "Alto: 10 × 150 = 1500 píxeles"] },
                  {
                    type: "p",
                    text: "El resultado es 1200 × 1500 píxeles. A 300 PPI, el mismo tamaño de impresión necesita 2400 × 3000 píxeles: el doble de píxeles en cada borde.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Una medida con fracciones de pulgada",
                blocks: [
                  { type: "p", text: "Para un borde de 2,125 pulgadas a 300 PPI:" },
                  { type: "math", lines: ["2,125 × 300 = 637,5 píxeles"] },
                  {
                    type: "p",
                    text: "Una imagen debe usar píxeles enteros, así que al redondear al píxel entero más cercano se obtienen 638 píxeles. A 300 PPI, eso representa aproximadamente 2,1267 pulgadas.",
                  },
                ],
              },
              {
                type: "note",
                text: "Redondea solo después de multiplicar. Si una especificación de impresión fija un mínimo de píxeles, redondea hacia arriba cuando sea necesario para cumplirlo. Sigue las dimensiones exactas en píxeles que indique tu proveedor de impresión.",
              },
            ],
          },
          {
            heading: "Tamaños de impresión habituales en píxeles",
            blocks: [
              {
                type: "p",
                text: "Todos los valores son exactos para las dimensiones y el PPI indicados. Las medidas son ancho × alto y no incluyen bordes ni sangrado.",
              },
              {
                type: "table",
                caption: "Tamaños de impresión habituales en píxeles a 150, 300 y 600 PPI",
                table: printTable("es", {
                  corner: "Tamaño de impresión (pulgadas)",
                  cols: ["A 150 PPI (píxeles)", "A 300 PPI (píxeles)", "A 600 PPI (píxeles)"],
                  row: "{w} × {h}",
                }),
              },
              { type: "p", text: "Para la orientación horizontal, intercambia el ancho y el alto." },
            ],
          },
          {
            heading: "Cómo preparar imágenes para imprimir",
            blocks: [
              {
                type: "sub",
                heading: "Usa el PPI de la imagen, no el DPI de la impresora",
                blocks: [
                  {
                    type: "p",
                    text: "El PPI describe el número de píxeles de imagen asignados a cada pulgada impresa. El DPI describe los puntos por pulgada que produce la impresora. Una impresora puede usar varios puntos para reproducir un solo píxel, así que su resolución DPI de hardware no es el valor que debes introducir automáticamente al calcular las dimensiones de la imagen.",
                  },
                  {
                    type: "p",
                    text: "Usa la resolución de imagen que se indique para tu trabajo. Valores como 72, 96, 150, 300 o 600 PPI dan resultados distintos; ninguno es un factor de conversión universal.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Conserva las proporciones de la foto",
                blocks: [
                  {
                    type: "p",
                    text: "Mantén la proporción original entre ancho y alto al cambiar el tamaño de una foto. Cambiar el ancho y el alto por separado puede deformar rostros y otros elementos.",
                  },
                  {
                    type: "p",
                    text: "Si las proporciones de la foto no coinciden con el tamaño de impresión, recórtala para que encaje o conserva la foto completa con bordes. Por ejemplo, una foto de 6 × 4 tiene una proporción 3:2, y una impresión horizontal de 10 × 8 tiene una proporción 5:4. Para llenar esa impresión manteniendo las proporciones de la imagen, hay que recortar.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Revisa la imagen original antes de ampliarla",
                blocks: [
                  {
                    type: "p",
                    text: "Las dimensiones calculadas describen un objetivo. No indican si una foto existente tiene suficiente detalle.",
                  },
                  {
                    type: "p",
                    text: "Cambiar los metadatos de PPI sin remuestrear deja intactas las dimensiones reales en píxeles. El remuestreo añade o elimina píxeles, pero aumentar el número de píxeles no recupera automáticamente el detalle que falta.",
                  },
                  { type: "p", text: "La nitidez de la impresión también depende del enfoque, la compresión y la calidad de la imagen original." },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "¿A qué tamaño puedo imprimir una foto existente?",
            answer:
              "Divide cada dimensión en píxeles entre el PPI previsto:\nTamaño de impresión en pulgadas = píxeles ÷ PPI\nUna imagen de 3000 × 2400 píxeles corresponde a 10 × 8 pulgadas a 300 PPI, o a 20 × 16 pulgadas a 150 PPI, antes de recortar o escalar al imprimir. Un PPI más bajo reparte los mismos píxeles en una superficie mayor.",
          },
          {
            question: "¿Se imprimirá mi imagen al tamaño que se ve en pantalla?",
            answer:
              "No necesariamente. El tamaño en pantalla depende del monitor y del nivel de zoom. El tamaño impreso depende de las dimensiones en píxeles, la resolución de impresión elegida y cualquier escalado aplicado al imprimir. Comprueba las dimensiones físicas previstas en los ajustes de impresión.",
          },
          {
            question: "¿Las dimensiones en píxeles indican el tamaño del archivo?",
            answer:
              "No. Las dimensiones en píxeles describen el ancho y el alto de la imagen, mientras que el tamaño del archivo mide el almacenamiento en bytes, KB o MB. El tamaño del archivo también depende del formato, la compresión, el contenido de la imagen y la profundidad de bits.\nLas imágenes JPEG, PNG, TIFF y WebP tienen dimensiones en píxeles. Esas dimensiones por sí solas no fijan un tamaño de impresión físico.",
          },
        ],
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Tamaños",
        h1: "Tamaños comunes en píxeles",
        seoTitle: "Tamaños comunes en píxeles a 72, 96, 150 y 300 PPI",
        description:
          "Consulta A4, Carta, Tabloide y Media carta en píxeles a 72, 96, 150 y 300 PPI. Incluye fórmulas de conversión y consejos para preparar la impresión.",
        answer:
          "A 300 PPI, el tamaño Carta mide 2550 x 3300 píxeles y el A4, 2480 x 3508 píxeles. Usa la tabla de abajo para encontrar las dimensiones en píxeles de los tamaños de papel habituales, o calcula un tamaño personalizado a partir de su ancho, alto y resolución.",
        sections: [
          {
            heading: "Tamaños de papel habituales en píxeles",
            blocks: [
              {
                type: "p",
                text: "Todas las medidas son ancho x alto en orientación vertical. PPI significa píxeles por pulgada; las herramientas de conversión suelen llamar a este ajuste DPI.",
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
                text: "*El A4 mide exactamente 210 x 297 mm. Sus medidas en pulgadas son aproximadas. Los valores en píxeles de la tabla usan las medidas en milímetros y se redondean al píxel entero más cercano.",
              },
            ],
          },
          {
            heading: "Cómo convertir pulgadas a píxeles",
            blocks: [
              { type: "p", text: "Multiplica cada dimensión en pulgadas por la resolución de imagen requerida:" },
              {
                type: "math",
                lines: ["Ancho en píxeles = ancho en pulgadas x PPI", "Alto en píxeles = alto en pulgadas x PPI"],
              },
              {
                type: "p",
                text: "Para una página de 8,5 x 11 pulgadas a 300 PPI: 8,5 x 300 = 2550 píxeles de ancho y 11 x 300 = 3300 píxeles de alto. Para medidas en milímetros, usa píxeles = milímetros ÷ 25,4 x PPI.",
              },
            ],
          },
          {
            heading: "¿Qué resolución deberías usar?",
            blocks: [
              {
                type: "p",
                text: "Para muchas impresiones de alta calidad, 300 PPI es un buen punto de partida. Sigue las especificaciones de tu proveedor de impresión; las impresiones grandes que se ven a distancia pueden necesitar menos resolución.",
              },
              {
                type: "p",
                text: "Para sitios web y gráficos digitales, elige dimensiones en píxeles que se ajusten a la pantalla o plataforma prevista. CSS define 1 pulgada como 96 píxeles CSS, pero eso no significa que todas las pantallas tengan 96 píxeles físicos por pulgada. Ni 72 ni 96 PPI son un requisito universal para las imágenes web.",
              },
            ],
          },
          {
            heading: "Cómo elegir las dimensiones de papel correctas",
            blocks: [
              {
                type: "sub",
                heading: "Carta (EE. UU.) y 8 x 11 pulgadas",
                blocks: [
                  {
                    type: "p",
                    text: "El tamaño Carta mide 8,5 x 11 pulgadas. Una página real de 8 x 11 pulgadas es más estrecha y necesita 2400 x 3300 píxeles a 300 PPI. Comprueba el tamaño de papel previsto antes de crear tu archivo.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Papel A4",
                blocks: [
                  {
                    type: "p",
                    text: "El A4 mide 210 x 297 mm y es más estrecho y más alto que el Carta. Calcula a partir de los milímetros para evitar errores de redondeo: 210 ÷ 25,4 x 300 se redondea a 2480 píxeles. Si multiplicas el ancho redondeado de 8,27 pulgadas por 300, obtienes 2481 píxeles.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloide y Media carta",
                blocks: [
                  {
                    type: "p",
                    text: "El Tabloide mide 11 x 17 pulgadas y tiene el doble de superficie que el Carta. La Media carta mide 5,5 x 8,5 pulgadas y tiene la mitad de su superficie. Usa la tabla para elegir la resolución de tu diseño.",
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
              "Intercambia el ancho y el alto. A 300 PPI, el Carta en horizontal mide 3300 x 2550 píxeles y el Tabloide en horizontal, 5100 x 3300 píxeles.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("es", {
        nav: "Tabla",
        h1: "Tabla de conversión de pulgadas a píxeles",
        seoTitle: "Tabla de conversión de pulgadas a píxeles (72, 96, 150, 300 DPI)",
        description:
          "Tabla de pulgadas a píxeles de 1/8 de pulgada a 96 pulgadas a 72, 96, 150 y 300 DPI, con conversiones comunes y la fórmula Píxeles = Pulgadas × DPI.",
        answer: "Fórmula: Píxeles = Pulgadas × DPI",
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
            question: "¿Qué DPI debo usar para pantallas y la web?",
            answer:
              "Usa 96 DPI para el trabajo web y CSS, ya que CSS define 96 px por pulgada. Algunas herramientas de diseño y programas más antiguos usan 72 DPI como estándar.",
          },
          {
            question: "¿Qué DPI debo usar para imprimir?",
            answer:
              "300 DPI es el estándar para impresiones nítidas y de alta calidad. 150 DPI suele bastar para pósteres y pancartas grandes que se ven a distancia.",
          },
          {
            question: "¿Qué tamaño en píxeles tiene una página US Letter a 300 DPI?",
            answer:
              "US Letter mide {#8.5} × 11 pulgadas, lo que equivale a {#2550} × {#3300} px a 300 DPI.",
          },
          {
            question: "¿Por qué algunos resultados tienen decimales?",
            answer:
              "Algunas conversiones no dan números enteros, como 1/8 de pulgada a 150 DPI, que son {#18.75} px. Los píxeles son unidades enteras, así que el resultado suele redondearse al píxel más cercano (19 px).",
          },
          {
            question: "¿Cambiar los DPI cambia el número de píxeles de una imagen?",
            answer:
              "No. Los DPI solo indican cuántos píxeles se imprimen por pulgada, así que cambian el tamaño impreso. Las dimensiones en píxeles de la imagen no cambian a menos que la remuestrees.",
          },
        ],
      }),
    },
  },
};
