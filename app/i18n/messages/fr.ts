/** French (Français). Same shape as en.ts. */
import type { HubText, InfoText } from "../../lib/hubs";
import { chartHub, homeTable, paperTable, printTable, softwareTable } from "../build";
import type { Messages } from "./en";

const sizeLabels = [
  "8,5 × 11 pouces (Letter)",
  "Format A4",
  "5 × 7 pouces",
  "4 × 6 pouces",
  "8 × 10 pouces",
  "18 × 24 pouces",
  "24 × 36 pouces",
  "2 × 2 pouces",
  "Format carte (2,5 × 3,5)",
];

export const fr: Messages = {
  ui: {
    common: {
      pageNames: { home: "Accueil", software: "Logiciels", print: "Impression et photo", sizes: "Formats", chart: "Tableau" },
      quality: { archival: "Qualité d’impression archive", proof: "Qualité épreuve", screen: "Résolution écran" },
      qualityInline: { archival: "qualité d’impression archive", proof: "qualité épreuve", screen: "résolution écran" },
      copied: "Copié !",
      copyFailed: "Échec de la copie",
    },
    nav: {
      brandSub: "CONVERTISSEUR DPI ET PPI",
      homeAria: "Accueil Inches to Pixel",
      topAria: "Inches to Pixel, retour en haut",
      pagesAria: "Pages",
      pages: "Pages",
      onThisPage: "Sur cette page",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      share: "Partager",
      linkCopied: "Lien copié",
      sections: { converter: "Convertisseur", visual: "Échelle visuelle", slides: "Diapositives", presets: "Formats", guide: "Guide DPI", faq: "FAQ" },
      language: "Langue",
      languageAria: "Choisir la langue",
      more: "Plus",
      info: { about: "À propos", contact: "Contact", privacy: "Politique de confidentialité", terms: "Conditions d’utilisation" },
    },
    /** 404 page. */
    notFound: {
      title: "Page introuvable",
      eyebrow: "Erreur 404",
      heading: "Cette page est introuvable",
      body: "La page que vous cherchez a peut-être été déplacée, renommée ou n’a jamais existé. Vérifiez l’adresse ou choisissez l’une des pages ci-dessous.",
      home: "Retour à l’accueil",
      converter: "Ouvrir le convertisseur",
      popular: "Pages populaires",
    },
    theme: { toDark: "Passer en mode sombre", toLight: "Passer en mode clair", dark: "Mode sombre", light: "Mode clair" },
    footer: { languages: "Langues" },
    contact: {
      formTitle: "Envoyez-nous un message",
      directTitle: "Écrivez-nous par e-mail",
      directText: "Vous préférez votre propre messagerie ? Écrivez-nous à",
      name: "Votre nom",
      email: "Votre e-mail",
      message: "Message",
      send: "Envoyer le message",
      sending: "Envoi…",
      sent: "Merci ! Votre message a bien été envoyé. Nous vous répondrons à {email}.",
      failed: "Désolé, votre message n’a pas pu être envoyé pour le moment. Écrivez-nous directement à",
      rateLimited:
        "Vous avez envoyé plusieurs messages en peu de temps. Patientez quelques minutes et réessayez, ou écrivez-nous à",
      invalidName: "Veuillez saisir votre nom.",
      invalidEmail: "Veuillez saisir une adresse e-mail valide.",
      invalidMessage: "Veuillez écrire un message d’au moins 10 caractères.",
      privacyNote: "Nous utilisons votre nom et votre e-mail uniquement pour vous répondre. Voir notre",
    },
    faq: { eyebrow: "FAQ", title: "Questions", highlight: "fréquentes" },
    hero: {
      badge: "Calculateur de pixels gratuit",
      badgeRule: "Écran et impression",
      h1Before: "Convertisseur de pouces en ",
      h1Highlight: "pixels",
      h1After: "",
      shelfTitle: "Choisissez la résolution cible (DPI / PPI)",
      tags: { standard: "Standard", fineArt: "Beaux-arts" },
      presets: [
        { label: "Standard web", desc: "Web ancien et écrans" },
        { label: "Standard CSS", desc: "W3C et Windows natif" },
        { label: "Brouillon éditorial", desc: "Journaux et épreuves" },
        { label: "Tirage d’art", desc: "Giclée de musée et livres" },
        { label: "Écran Retina", desc: "OLED et mobiles haut de gamme" },
      ],
      equations: [
        { label: "Règle W3C", value: "1 in = 96 px", note: "standard CSS" },
        { label: "Règle d’impression muséale", value: "1 in = 300 px", note: "à 300 DPI" },
        { label: "Correspondance métrique", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
      ],
    },
    converter: {
      title: "Convertisseur de pouces en pixels",
      modeAria: "Mode du convertisseur",
      tabLengthShort: "Longueur",
      tabLength: "Longueur simple (1D)",
      tabSizeShort: "L × H",
      tabSize: "Dimensions 2D (L × H)",
      resolution: "Résolution",
      dpiRange: "Entre 1 et {max}",
      enterAbove0: "Saisissez un nombre supérieur à 0.",
      physicalSize: "Taille physique (pouces)",
      swap: "Inverser",
      swapTitle: "Inverser largeur et hauteur",
      ratioLocked: "Proportions verrouillées",
      lockRatio: "Verrouiller les proportions",
      width: "Largeur",
      height: "Hauteur",
      lockHint: "La largeur et la hauteur changent ensemble pour conserver {ratio}.",
      totalArea: "Surface totale",
      sqIn: "po²",
      aspectRatio: "Format d’image",
      digitalSize: "Taille numérique (pixels)",
      copySize: "Copier la taille",
      totalPixels: "Pixels au total",
      megapixels: "Mégapixels",
      ratioTitle: "Calculer la hauteur à partir de la largeur selon le format",
      ratios: ["1:1 Carré", "4:3 Classique", "16:9 Panoramique", "3:2 Photo 35 mm", "4:5 Galerie", "5:7 Tirage"],
      centimeters: "Centimètres",
      millimeters: "Millimètres",
      points: "Points (72 / po)",
      surfaceArea: "Surface",
      lengthInInches: "Longueur en pouces",
      lengthInPixels: "Longueur en pixels",
      pixelsAt: "Taille en pixels",
      copyPixels: "Copier les pixels",
      formulaTitle: "La formule",
      formula: "Pixels = Pouces × DPI/PPI",
      reverse: "Inverse : Pouces = Pixels ÷ DPI/PPI",
      copyCss: "Copier le CSS",
    },
    visual: {
      eyebrow: "Vue en temps réel",
      title: "Aperçu en direct",
      highlight: "des pouces en pixels",
      description:
        "Visualisez comment vos dimensions en pouces se traduisent en pixels au PPI choisi. Modifiez la résolution pour comparer le résultat.",
      modeAria: "Mode d’aperçu",
      modes: { canvas: "Plan technique", loupe: "Loupe à pixels", gallery: "Salon de galerie" },
      zoomOut: "Zoom arrière",
      zoomIn: "Zoom avant",
      resetZoom: "Réinitialiser le zoom",
      summary: "{w} sur {h} pouces, {wpx} sur {hpx} pixels à {dpi} DPI",
      loupeTitle: "Un pouce physique sous la loupe",
      loupeDesc: "Comment la densité de la grille évolue de l’écran (72 DPI) au standard CSS (96 DPI) puis au tirage d’art (300 DPI).",
      loupe72: "72 DPI · Web ancien",
      loupe72Note: "Bords de pixels grossiers visibles à l’œil.",
      loupe96: "96 DPI · CSS du W3C",
      loupe96Note: "1 pouce vaut exactement 96 pixels CSS.",
      loupe300: "300 DPI · Archive",
      loupe300Note: "Ton continu sans rupture.",
      yourSetting: "Votre réglage :",
    },
    slides: {
      eyebrow: "Masterclass visuelle et diaporama",
      title: "Pouces en pixels :",
      highlight: "guide visuel",
      description:
        "Une exploration visuelle interactive du passage des pouces aux pixels, des standards du W3C, de la géométrie des sous-pixels Retina et des formats d’impression haut de gamme.",
      carouselAria: "Diapositives pouces en pixels",
      slide: "Diapositive",
      pauseAria: "Mettre en pause le diaporama automatique",
      playAria: "Lancer le diaporama automatique",
      pause: "Pause",
      play: "Lecture",
      prev: "Diapositive précédente",
      next: "Diapositive suivante",
      slideOf: "{n} sur {total} : {title}",
      axiom: "Axiome mathématique :",
      calibrate: "RÉGLER LE CONVERTISSEUR SUR CETTE FICHE",
      chooseSlide: "Choisir une diapositive",
      slideLabel: "Diapositive {n} : {title}",
      specsTitle: "Caractéristiques de la diapositive :",
      items: [
        {
          badge: "LES FONDATIONS",
          title: "La naissance du pouce numérique",
          subtitle: "Comment la densité transforme la distance en image matricielle",
          quote: "Un pouce physique est constant dans le bronze ; dans le monde numérique, sa grandeur dépend de la densité.",
          keyFormula: "Pixels = Pouces × DPI (points par pouce)",
          description:
            "Contrairement à une règle en laiton ou en acier, un pouce numérique n’a pas de nombre fixe de pixels. Son nombre de pixels augmente directement avec le DPI (points par pouce) du support.",
          specs: [
            { label: "72 DPI (Web 1.0)", value: "72 pixels" },
            { label: "96 DPI (standard CSS)", value: "96 pixels" },
            { label: "150 DPI (édition)", value: "150 pixels" },
            { label: "300 DPI (beaux-arts)", value: "300 pixels" },
            { label: "600 DPI (ultra fin)", value: "600 pixels" },
          ],
        },
        {
          badge: "LE CANON OFFICIEL DU W3C",
          title: "Le standard des 96 pixels CSS",
          subtitle: "L’ancrage mathématique du Web mondial",
          quote: "1in = 96px n’est pas une approximation : c’est une constante immuable inscrite dans les spécifications CSS du W3C.",
          keyFormula: "1 pouce ≡ 96 px CSS ≡ 2,54 cm ≡ 72 pt ≡ 6 pc",
          description:
            "En 1996, le World Wide Web Consortium a défini le pixel de référence pour une distance de vision de 28 pouces et un angle de 0,0213 degré. Il en découle qu’un pouce CSS correspond mathématiquement à exactement 96 pixels CSS.",
          specs: [
            { label: "Distance de référence", value: "28 pouces (71 cm)" },
            { label: "Angle sous-tendu", value: "0,0213 degré" },
            { label: "US Letter (8,5×11\")", value: "816 × 1 056 px" },
            { label: "Points (pt) par pouce", value: "72 pt" },
            { label: "Picas (pc) par pouce", value: "6 pc" },
          ],
        },
        {
          badge: "NORMES GICLÉE D’ARCHIVE",
          title: "Art muséal et 300 DPI",
          subtitle: "Le seuil imperceptible de la vision humaine",
          quote: "Le tirage d’art haut de gamme exige au moins 300 DPI : chaque gouttelette d’encre se fond alors dans un ton continu.",
          keyFormula: "Pixels requis = Pouces visés × 300 DPI",
          description:
            "À une distance de lecture normale de 12 à 14 pouces, la rétine humaine distingue jusqu’à 300 points par pouce. En dessous de 300 DPI, la pixellisation en escalier nuit à la netteté des contours.",
          specs: [
            { label: "Standard muséal", value: "Giclée 300 DPI" },
            { label: "Cadre 16×20\"", value: "4 800 × 6 000 px" },
            { label: "Charge capteur totale", value: "28,8 mégapixels" },
            { label: "Densité de gouttelettes", value: "1 200 - 2 400 gouttelettes" },
            { label: "Longévité archive", value: "Plus de 100 ans" },
          ],
        },
        {
          badge: "ÉCRANS RETINA ET HAUTE DENSITÉ",
          title: "Le rapport de pixels de l’appareil (DPR)",
          subtitle: "Pixels matériels physiques contre pixels CSS abstraits",
          quote: "Sur un écran Super Retina 3x, 1 pouce CSS vaut toujours 96 unités CSS, mais mobilise 288 diodes physiques.",
          keyFormula: "Px physiques = Px CSS × DPR (1x, 2x, 3x)",
          description:
            "Les écrans Super Retina XDR d’Apple et les écrans 4K/8K modernes dissocient les pixels matériels des pixels logiques CSS. Une ligne CSS de 96 px sur un iPhone 16 Pro s’affiche sur près de 300 micro-sous-pixels OLED physiques.",
          specs: [
            { label: "1 pouce CSS", value: "96 px CSS" },
            { label: "Facteur DPR Apple", value: "3,00x Super Retina" },
            { label: "Px matériels", value: "288 px matériels" },
            { label: "PPI matériel", value: "460 PPI" },
            { label: "Disposition des sous-pixels", value: "OLED PenTile en diamant" },
          ],
        },
        {
          badge: "PROPORTIONS CHOISIES",
          title: "La matrice des cadres d’exception",
          subtitle: "Formats architecturaux et artistiques standard à 300 DPI",
          quote: "Les proportions d’or de l’encadrement classique, traduites en spécifications numériques exactes.",
          keyFormula: "Qualité archive (300 DPI) = Exposition en galerie sans défaut",
          description:
            "Du portrait de salon classique aux grandes pièces de musée, chaque format de cadre en pouces correspond à une toile de pixels précise pour une reproduction sans défaut.",
          specs: [
            { label: "Portrait de galerie 8 × 10\"", value: "2 400 × 3 000 px" },
            { label: "Tirage de salon 11 × 14\"", value: "3 300 × 4 200 px" },
            { label: "Cadre collection 16 × 20\"", value: "4 800 × 6 000 px" },
            { label: "Grand format 24 × 36\"", value: "7 200 × 10 800 px" },
            { label: "Fresque muséale 40 × 60\"", value: "12 000 × 18 000 px" },
          ],
        },
      ],
      spectrum: {
        title: "1 POUCE PHYSIQUE À DIFFÉRENTES DENSITÉS",
        bars: ["72 DPI (écran ancien)", "96 DPI (CSS du W3C)", "150 DPI (épreuve éditoriale)", "300 DPI (giclée d’art)"],
        note: "À 300 DPI, 1 pouce contient plus de 4 fois plus de pixels que les anciens standards du Web.",
      },
      w3c: {
        title: "PIXEL DE RÉFÉRENCE ET ANGLE DU W3C",
        observer: "Observateur",
        distance: "Distance de vision 28\" (0,0213°)",
        cssInch: "Pouce CSS",
        centimeters: "Centimètres",
        typographyPt: "Points typo",
        picas: "Picas",
      },
      fineart: {
        title: "PIXELLISATION MATRICIELLE CONTRE TON GICLÉE CONTINU",
        printed72: "Imprimé à 72 DPI",
        jagged: "Bords crénelés visibles (aliasing)",
        archival300: "Archive 300 DPI",
        smooth: "Courbe continue d’une grande netteté",
        summary: "16 × 20 pouces à 300 DPI = 4 800 × 6 000 pixels (28,8 MP)",
      },
      retina: {
        title: "GÉOMÉTRIE DES SOUS-PIXELS ET RAPPORT DE PIXELS",
        rows: [
          { name: "Écran 1x DPR", device: "Moniteur standard ancien", value: "1 px CSS = 1 px physique" },
          { name: "2x DPR (Retina)", device: "MacBook Pro et iPad Pro", value: "1 px CSS = 4 px physiques (2×2)" },
          { name: "3x DPR (Super Retina XDR)", device: "iPhone Pro OLED", value: "1 px CSS = 9 px physiques (3×3)" },
        ],
        summary: "1 pouce sur iPhone 16 Pro = 96 px CSS = ",
        summaryStrong: "288 pixels physiques",
      },
      framing: {
        title: "PROPORTIONS DE CIMAISE À 300 DPI",
        sensor: "Capteur : {mp}",
        note: "Pour les grands formats (24×36\" et plus), les capteurs moyen format haute résolution ou l’agrandissement par IA évitent le grain.",
      },
    },
    presets: {
      eyebrow: "Index de formats choisis",
      title: "Formats populaires",
      highlight: "pour l’impression et l’écran",
      description:
        "Un recueil de formats de référence pour l’encadrement muséal, la papeterie éditoriale, les écrans phares et les supports numériques.",
      filterAria: "Filtrer les formats par catégorie",
      categories: {
        all: "Tous les formats",
        art: "Art et encadrement",
        editorial: "Édition et livres",
        device: "Écrans d’appareils",
        social: "Numérique et réseaux",
      },
      showing: "{shown} formats affichés sur {total}",
      recommended: "{dpi} DPI recommandés",
      physicalSize: "Taille physique",
      web: "96 DPI (web)",
      print: "300 DPI (impression)",
      use: "UTILISER CE FORMAT",
      useAria: "Utiliser {name} à {dpi} DPI dans le convertisseur",
      items: [
        { name: "Portrait de galerie classique 8 × 10\"", description: "Standard emblématique du portrait muséal et de l’encadrement d’art." },
        { name: "Tirage d’exposition 11 × 14\"", description: "Tirage d’archive standard pour galeries d’intérieur." },
        { name: "Cadre mural de collection 16 × 20\"", description: "Format privilégié pour les pièces à fort impact." },
        { name: "Œuvre grand format 24 × 36\"", description: "Pièce maîtresse pour résidences haut de gamme." },
        { name: "Fresque architecturale 30 × 40\"", description: "Pièce à l’échelle d’un musée, avec toute la profondeur tonale." },
        { name: "Feuille US Letter 8,5 × 11\"", description: "Papeterie standard américaine pour documents." },
        { name: "A4 international 8,27 × 11,69\"", description: "Papier standard mondial (ISO 216) pour l’impression internationale." },
        { name: "Carte de visite 3,5 × 2,0\"", description: "Standard de carte de visite sur mesure avec dorure à chaud." },
        { name: "Livre d’art monographique 12 × 12\"", description: "Double page carrée de beau livre." },
        { name: "Écran de l’iPhone 16 Pro (physique)", description: "Dimension physique de l’écran Super Retina haut de gamme." },
        { name: "Écran du MacBook Pro 16,2\" (physique)", description: "Dimension physique de l’écran Liquid Retina XDR." },
        { name: "Téléviseur 4K 55\" (physique)", description: "Dimensions physiques d’une dalle UHD 3840×2160." },
        { name: "Toile carrée 1080 × 1080 px", description: "Visuel carré de 1080 px exprimé en pouces à 96 DPI." },
        { name: "Reel/Story vertical 1080 × 1920 px", description: "Toile mobile plein écran (format 9:16)." },
      ],
    },
    hubCalc: {
      titleIn: "Calculateur de pouces en pixels",
      titlePx: "Calculateur de pixels en pouces",
      size: "Format",
      customSize: "Format personnalisé",
      width: "Largeur",
      height: "Hauteur",
      dpi: "DPI",
      custom: "Autre",
      dpiError: "Indiquez un DPI entre 1 et {max}.",
      result: "Résultat",
      resultSub: "{w} × {h} {unit} à {dpi} DPI",
      enterBoth: "Saisissez une largeur et une hauteur supérieures à 0.",
      needMore: "Besoin de verrouiller les proportions, d’autres unités ou d’un aperçu ?",
      openFull: "Ouvrir le convertisseur complet",
    },
    sizeLabels,
  },
  content: {
    meta: {
      siteTitle: "Convertisseur pouces en pixels (in en px) - DPI/PPI personnalisable",
      siteDescription:
        "Convertisseur et calculateur pouces en pixels gratuit et instantané, à n’importe quel DPI. Convertissez (in en px) à 72, 96, 150, 300 ou un DPI personnalisé pour obtenir des tailles exactes en pixels.",
    },
    page: {
      skipToConverter: "Aller au convertisseur",
      skipToCalculator: "Aller au calculateur",
      breadcrumb: "Fil d’Ariane",
      related: "Pages associées",
      relatedHome: "Convertisseur de pouces en pixels",
      hubFaqDescription: "Des réponses courtes aux questions les plus fréquentes sur ce sujet.",
      lastUpdated: "Dernière mise à jour : {date}",
    },
    footer: {
      blurb:
        "Convertisseur gratuit de pouces en pixels pour l’écran, l’impression et tout le reste. Convertissez n’importe quelle taille à n’importe quel DPI et PPI, vérifiez les formats et retrouvez les valeurs courantes au même endroit.",
      openConverter: "Ouvrir le convertisseur",
      pages: "Pages",
      copyright: "©2026 InchestoPixel.com",
      /** Shown after the copyright; {heart} becomes a heart icon. */
      madeWith: "Fait avec {heart}",
      love: "amour",
      backToTop: "RETOUR EN HAUT",
    },
    // Content: Content/Home Page Content (1).docx
    home: {
      intro:
        "Convertissez des pouces en pixels en multipliant la mesure en pouces par la résolution choisie. À 300 DPI/PPI, 1 pouce équivaut à 300 pixels ; à 96 DPI/PPI, il équivaut à 96 pixels. Le bon résultat dépend de la valeur DPI/PPI utilisée.",
      pixelsPerInch: {
        heading: "Combien de pixels y a-t-il dans un pouce ?",
        intro:
          "Le nombre de pixels dans un pouce dépend de la résolution, mesurée en pixels par pouce (PPI). Il n’existe pas de réponse unique pour toutes les images ou tous les écrans.",
        lead: "Pour une longueur d’un pouce :",
        items: [
          "À 72 PPI : 1 pouce = 72 pixels.",
          "À 96 PPI : 1 pouce = 96 pixels.",
          "À 150 PPI : 1 pouce = 150 pixels.",
          "À 300 PPI : 1 pouce = 300 pixels.",
        ],
        after:
          "Si une spécification d’impression demande 300 DPI et emploie ce terme pour désigner la résolution de l’image, une image d’un pouce de large nécessite 300 pixels en largeur. Une image de 1 × 1 pouce à 300 PPI nécessite 300 × 300 pixels, soit 90 000 pixels au total.",
      },
      howTo: {
        heading: "Comment convertir des pouces en pixels",
        steps: [
          "Saisissez la mesure en pouces. Pour les fractions, utilisez la valeur décimale complète : 2⅜ pouces font 2,375 pouces.",
          "Utilisez la résolution requise pour votre projet. Pour l’impression, vérifiez la résolution d’image (PPI) demandée.",
          "Calculez chaque dimension séparément. Pour une image, convertissez la largeur et la hauteur avec la même résolution.",
        ],
        note: "Conservez la résolution avec votre résultat : « 1 200 px à 300 PPI » donne plus de contexte que « 1 200 px » seul.",
      },
      formula: {
        heading: "Formule de conversion et exemples",
        main: "Pixels = Pouces × PPI",
        dpiLead: "Dans les calculateurs qui appellent DPI la résolution de l’image, on l’écrit généralement ainsi :",
        dpiMain: "Pixels = Pouces × DPI",
        explain: "Ici, les pouces sont la longueur physique, PPI est le nombre de pixels d’image par pouce et les pixels (px) sont le nombre obtenu sur cette dimension.",
        note: "PPI et DPI ont des sens techniques différents : le PPI décrit les pixels de l’image, tandis que le DPI décrit les points de l’imprimante. Pour les dimensions d’une image, utilisez le PPI d’image requis plutôt que le DPI matériel annoncé pour l’imprimante.",
        whLead: "Pour la largeur et la hauteur :",
        wh: ["Largeur en px = largeur en pouces × PPI", "Hauteur en px = hauteur en pouces × PPI"],
        examples: [
          {
            heading: "Exemple 1 : une longueur CSS de 2 pouces",
            lead: "Le CSS définit 1 in = 96 px, donc :",
            math: ["2 × 96 = 192 px CSS"],
            after: [
              "Il s’agit d’une relation entre unités CSS. Elle ne garantit pas que l’élément mesure deux pouces physiques sur chaque écran.",
            ],
          },
          {
            heading: "Exemple 2 : une page de 8,5 × 11 pouces à 300 PPI",
            lead: "Convertissez les dimensions séparément :",
            math: ["Largeur : 8,5 × 300 = 2 550 px", "Hauteur : 11 × 300 = 3 300 px"],
            after: [
              "Le résultat est 2 550 × 3 300 px, exprimé en largeur × hauteur. Cet exemple suppose que l’image occupe toute la page, sans fond perdu supplémentaire.",
            ],
          },
          {
            heading: "Exemple 3 : une mesure fractionnaire à 150 PPI",
            lead: "Pour une longueur de 2⅜ pouces :",
            math: ["2,375 × 150 = 356,25 px"],
            after: [
              "Le résultat mathématique est exactement 356,25 px. S’il vous faut une dimension en pixels entiers, l’arrondi au pixel le plus proche donne 356 px. Si une spécification exige au moins le nombre calculé, arrondissez plutôt à 357 px.",
            ],
          },
        ],
        closing: "Gardez toute la précision pendant le calcul et n’arrondissez que le résultat final.",
      },
      reference: {
        heading: "Tableau de référence des pouces en pixels",
        intro:
          "Repérez votre mesure dans la colonne de gauche, puis lisez la ligne jusqu’à la résolution requise. Toutes les valeurs de conversion sont en pixels (px) et sont exactes.",
        dpiNote:
          "Ici, les en-têtes DPI désignent la [résolution de l’image en PPI](print), et non la résolution matérielle de l’imprimante. Pour d’autres longueurs, consultez le [tableau de conversion des pouces en pixels](chart).",
        table: homeTable("fr", { corner: "Taille (pouces)", col: "{ppi} DPI" }),
        caption: "Pouces en pixels à 72, 96, 150 et 300 DPI",
        after:
          "Par exemple, une image de 4 pouces de large × 6 pouces de haut à 300 PPI nécessite 1 200 × 1 800 px. Cherchez la largeur et la hauteur séparément.",
      },
      guide: { eyebrow: "Guide de la résolution", title: "Choisir la", highlight: "bonne résolution" },
      choosing: {
        paragraphs: [
          "Pour l’impression, utilisez la résolution d’image indiquée par votre imprimeur. 300 PPI est une cible courante pour les tirages détaillés, mais la valeur adaptée dépend du procédé d’impression, de l’image source et de la distance de lecture. Un chiffre plus élevé ne garantit pas à lui seul un meilleur résultat.",
          "Pour la mise en page CSS, utilisez la relation fixe de 96 px par pouce CSS. Pour une mesure physique à l’écran, il faut connaître la densité de pixels réelle de l’écran et tenir compte de la mise à l’échelle ; 96 n’est pas un PPI universel des moniteurs.",
        ],
        cardsLead: "Gardez à l’esprit ces limites pratiques :",
        cards: [
          {
            heading: "Conservez le rapport hauteur/largeur",
            text:
              "Utiliser le même PPI pour la largeur et la hauteur conserve leur rapport avant l’arrondi au pixel entier. Une image source aux proportions différentes peut nécessiter un recadrage ou des bordures.",
          },
          {
            heading: "Vérifiez la zone d’image prévue",
            text:
              "Le format du papier, la taille de l’image et un fichier d’impression avec fond perdu peuvent avoir des dimensions différentes.",
          },
          {
            heading: "Distinguez le calcul de la retouche",
            text:
              "Calculer un nombre de pixels plus élevé n’ajoute aucun détail à une image existante. Modifier son PPI sans rééchantillonnage change sa taille d’impression prévue sans changer ses dimensions en pixels.",
          },
        ],
      },
      browse: "Parcourir par thème",
      faqDescription: "Réponses aux questions fréquentes sur la conversion de pouces en pixels.",
      faqs: [
        {
          question: "Peut-on convertir des pouces en pixels sans connaître le DPI ou le PPI ?",
          answer:
            "Il n’existe pas de conversion physique unique des pouces en pixels sans résolution. Obtenez le PPI requis ou indiquez clairement votre hypothèse. Les longueurs CSS sont un cas défini : un pouce CSS équivaut à 96 pixels CSS.",
        },
        {
          question: "Comment reconvertir des pixels en pouces ?",
          answer:
            "Utilisez Pouces = Pixels ÷ PPI, avec une valeur de PPI positive. Par exemple, 1 800 px ÷ 300 PPI = 6 pouces. Calculez la largeur et la hauteur séparément pour trouver les dimensions d’impression d’une image.",
        },
        {
          question: "Doubler la résolution double-t-il le nombre total de pixels ?",
          answer:
            "Cela double chaque dimension pour une même taille physique : le nombre total de pixels est donc multiplié par quatre. Une image de 4 × 6 pouces fait 600 × 900 px à 150 PPI et 1 200 × 1 800 px à 300 PPI : 540 000 pixels contre 2 160 000 pixels.",
        },
      ],
    },
    sitemap: {
      label: "Plan du site",
      h1: "Plan du site",
      description: "La liste de toutes les pages d’Inches to Pixel : convertisseurs, guides, tableaux de référence et informations sur le site.",
      intro: "Toutes les pages d’Inches to Pixel au même endroit. Choisissez une page pour l’ouvrir ou changez de langue ci-dessous.",
      tools: "Convertisseurs et guides",
      info: "À propos du site",
      languages: "Autres langues",
    },
    info: {
      about: {
        h1: "À propos",
        description:
          "Inches to Pixel est un outil gratuit pour convertir des pouces en pixels à n’importe quel PPI, avec calculateurs, tableaux de référence et explications claires pour l’impression et l’écran.",
        intro:
          "Inches to Pixel (InchestoPixel.com) est un outil en ligne gratuit qui convertit des mesures physiques en dimensions en pixels. Il aide les graphistes, photographes, développeurs et toute personne qui prépare des images pour l’impression ou l’écran à savoir exactement combien de pixels il lui faut.",
        sections: [
          {
            heading: "Ce que nous proposons",
            blocks: [
              {
                type: "list",
                items: [
                  "Un convertisseur de pouces en pixels pour une longueur seule ou un format complet largeur × hauteur.",
                  "Des calculateurs pour les logiciels, l’impression et la photo, et les formats de papier courants.",
                  "Des tableaux de référence et un tableau de conversion complet de 1/8 à 96 pouces.",
                  "Des explications claires sur le PPI, le DPI et les pixels CSS, avec des exemples détaillés.",
                ],
              },
            ],
          },
          {
            heading: "Comment nous calculons",
            blocks: [
              {
                type: "p",
                text: "Chaque résultat repose sur une seule formule : pixels = pouces × PPI. Nos tableaux sont calculés avec cette même formule, si bien que les chiffres concordent sur toutes les pages. Les exemples donnent des résultats exacts et indiquent clairement quand une valeur a été arrondie.",
              },
            ],
          },
          {
            heading: "Notre approche",
            blocks: [
              {
                type: "p",
                text: "Les dimensions en pixels dépendent de la résolution choisie : nous ne présentons donc jamais une valeur unique comme universelle. Nous expliquons la différence entre la résolution d’image (PPI) et la résolution d’imprimante (DPI), et nous vous invitons à suivre les exigences précises de votre imprimeur ou de la plateforme où vous publiez l’image.",
              },
            ],
          },
          {
            heading: "Gratuit et disponible en plusieurs langues",
            blocks: [
              {
                type: "p",
                text: "Le site est gratuit, sans compte, et fonctionne sur téléphone, tablette et ordinateur. Il est disponible en anglais, espagnol, russe, français, allemand, italien, portugais, indonésien, arabe et suédois, avec un mode clair et un mode sombre.",
              },
            ],
          },
          {
            heading: "Votre vie privée",
            blocks: [
              {
                type: "p",
                text: "Le convertisseur fonctionne dans votre navigateur, et les valeurs saisies ne nous sont pas envoyées ni conservées. Notre Politique de confidentialité donne tous les détails.",
              },
            ],
          },
        ],
      } as InfoText,
      contact: {
        h1: "Contact",
        description:
          "Contactez Inches to Pixel pour vos questions, corrections ou idées. Envoyez un message via le formulaire ou écrivez à contact@inchestopixel.com.",
        intro:
          "Une question sur la conversion des pouces en pixels, une erreur repérée ou une idée pour le site ? Envoyez-nous un message avec le formulaire ci-dessous et nous vous répondrons par e-mail.",
        sections: [],
      } as InfoText,
      privacy: {
        h1: "Politique de confidentialité",
        description:
          "Comment Inches to Pixel traite les informations : le convertisseur fonctionne dans votre navigateur, il n’y a pas de compte et les seules données personnelles reçues sont celles envoyées via le formulaire de contact.",
        intro:
          "Cette Politique de confidentialité explique quelles informations Inches to Pixel (InchestoPixel.com) traite lorsque vous utilisez le site. En bref : le convertisseur fonctionne dans votre navigateur, il n’y a pas de compte et les seules données personnelles que nous recevons sont celles que vous choisissez de nous envoyer via le formulaire de contact.",
        sections: [
          {
            heading: "Informations que vous saisissez",
            blocks: [
              {
                type: "p",
                text: "Les valeurs que vous saisissez dans les convertisseurs, comme les pouces, les pixels et le DPI, sont calculées dans votre navigateur. Elles ne nous sont pas envoyées et ne sont pas stockées sur nos serveurs.",
              },
            ],
          },
          {
            heading: "Messages que vous nous envoyez",
            blocks: [
              {
                type: "p",
                text: "Si vous utilisez le formulaire de contact, nous recevons votre nom, votre adresse e-mail et votre message. Nous les utilisons uniquement pour lire votre message et y répondre, et ne les conservons que le temps nécessaire à cet échange.",
              },
              {
                type: "p",
                text: "Les messages sont acheminés vers notre boîte de réception par notre prestataire d’e-mail, Resend, qui les traite pour notre compte uniquement afin de les livrer. Si vous nous écrivez directement par e-mail, votre message est traité de la même façon par notre fournisseur de messagerie.",
              },
            ],
          },
          {
            heading: "Informations stockées sur votre appareil",
            blocks: [
              {
                type: "p",
                text: "Si vous passez du mode clair au mode sombre, le site enregistre ce choix dans le stockage local de votre navigateur afin d’utiliser le même thème lors de votre prochaine visite. Ce réglage reste sur votre appareil, ne nous est pas envoyé et ne sert pas à vous identifier. Vous pouvez le supprimer à tout moment en effaçant les données du site dans votre navigateur.",
              },
              { type: "p", text: "Le site n’utilise pas de cookies publicitaires ni de suivi." },
            ],
          },
          {
            heading: "Informations collectées automatiquement",
            blocks: [
              {
                type: "p",
                text: "Comme la plupart des sites, les serveurs qui distribuent nos pages peuvent enregistrer des informations techniques standard dans des journaux, comme votre adresse IP, le type de navigateur, la page demandée et l’heure de la demande. Ces informations servent à fournir le site, à le sécuriser et à corriger les problèmes. Nous ne les utilisons pas pour établir des profils de visiteurs.",
              },
            ],
          },
          {
            heading: "Mesure d’audience, publicité et tiers",
            blocks: [
              {
                type: "p",
                text: "Le site n’utilise actuellement aucun outil de mesure d’audience, réseau publicitaire ou suivi de réseaux sociaux. Les polices sont servies depuis notre propre site : charger une page n’envoie donc pas vos informations à un fournisseur de polices. Nous ne vendons ni ne partageons de données personnelles. Si cela change, nous mettrons à jour cette politique avant que le changement ne prenne effet.",
              },
            ],
          },
          {
            heading: "Protection des enfants",
            blocks: [
              {
                type: "p",
                text: "Le site est un outil à usage général. Il ne collecte pas sciemment de données personnelles concernant des enfants.",
              },
            ],
          },
          {
            heading: "Vos choix",
            blocks: [
              {
                type: "p",
                text: "Si vous nous avez écrit et souhaitez que nous supprimions votre message, écrivez à contact@inchestopixel.com et nous le supprimerons. En dehors des messages de contact, nous ne collectons aucune donnée personnelle via le site : il n’y a donc en principe rien à consulter, corriger ou supprimer. Vous pouvez effacer à tout moment le réglage de thème enregistré dans votre navigateur.",
              },
            ],
          },
          {
            heading: "Modifications de cette politique",
            blocks: [
              {
                type: "p",
                text: "Nous pouvons mettre à jour cette Politique de confidentialité lorsque le site évolue. La date en haut de cette page indique sa dernière mise à jour.",
              },
            ],
          },
        ],
      } as InfoText,
      terms: {
        h1: "Conditions d’utilisation",
        description: "Les conditions d’utilisation d’Inches to Pixel : un convertisseur gratuit fourni en l’état, l’usage que vous pouvez faire du site et de ses résultats, et les limites de notre responsabilité.",
        intro: "Les présentes Conditions d’utilisation s’appliquent à votre utilisation d’Inches to Pixel (InchestoPixel.com), y compris ses convertisseurs, calculateurs, tableaux de référence et guides. Veuillez les lire attentivement. En utilisant le site, vous acceptez ces conditions.",
        sections: [
          {
            heading: "Acceptation des conditions",
            blocks: [
              {
                type: "p",
                text: "En accédant au site ou en l’utilisant, vous confirmez avoir lu, compris et accepté les présentes Conditions d’utilisation. Si vous ne les acceptez pas, veuillez ne pas utiliser le site."
              }
            ]
          },
          {
            heading: "À propos du service",
            blocks: [
              {
                type: "p",
                text: "Inches to Pixel est un outil en ligne gratuit qui convertit des mesures physiques, comme les pouces, en dimensions en pixels selon le DPI ou le PPI choisi, et inversement. Le site propose aussi des tableaux de référence et des explications pour l’impression et l’écran."
              },
              {
                type: "p",
                text: "Le service est gratuit. Aucun compte n’est nécessaire et les calculs s’effectuent dans votre navigateur."
              }
            ]
          },
          {
            heading: "Utilisation du site",
            blocks: [
              {
                type: "p",
                text: "Vous pouvez utiliser le site pour des travaux personnels, pédagogiques et commerciaux, y compris des projets pour des clients. En l’utilisant, vous vous engagez à ne pas :"
              },
              {
                type: "list",
                items: [
                  "utiliser le site d’une manière contraire aux lois ou réglementations applicables ;",
                  "tenter d’accéder sans autorisation au site, à ses serveurs ou aux systèmes associés ;",
                  "perturber ou surcharger le site, par exemple au moyen de requêtes automatisées, d’extraction de données (scraping) ou d’attaques ;",
                  "copier, republier ou vendre le site ou une partie importante de son contenu comme s’il s’agissait du vôtre ;",
                  "envoyer des messages illicites, injurieux ou trompeurs au moyen du formulaire de contact."
                ]
              }
            ]
          },
          {
            heading: "Exactitude des résultats",
            blocks: [
              {
                type: "p",
                text: "Les conversions reposent sur la formule standard : pixels = pouces × DPI/PPI. Nous veillons à l’exactitude des calculateurs et des tableaux, mais les résultats peuvent être arrondis au pixel entier, et la bonne résolution dépend de votre projet."
              },
              {
                type: "p",
                text: "Vérifiez toujours les valeurs importantes, comme les formats d’impression, le fond perdu et les exigences de résolution, auprès de votre imprimeur, de votre éditeur ou selon la spécification que vous suivez avant la production finale. Vous êtes responsable de l’usage que vous faites des résultats."
              }
            ]
          },
          {
            heading: "Aucun conseil professionnel",
            blocks: [
              {
                type: "p",
                text: "Le contenu du site est une information générale destinée à vous aider à comprendre les tailles d’image et la résolution. Il ne constitue pas un conseil professionnel en impression, en design ou en technique adapté à votre situation."
              }
            ]
          },
          {
            heading: "Propriété intellectuelle",
            blocks: [
              {
                type: "p",
                text: "Le design, les textes, les graphismes, le logo et le code du site appartiennent à Inches to Pixel et sont protégés par le droit d’auteur et d’autres lois. Vous pouvez partager des liens vers n’importe quelle page. Vous ne pouvez pas copier ni réutiliser une partie importante du site sans notre autorisation écrite."
              },
              {
                type: "p",
                text: "Les valeurs que vous calculez vous appartiennent et vous pouvez les utiliser librement dans vos travaux."
              }
            ]
          },
          {
            heading: "Liens vers d’autres sites",
            blocks: [
              {
                type: "p",
                text: "Certaines pages renvoient vers d’autres sites, comme des pages d’aide de logiciels. Ces liens sont fournis pour votre commodité. Nous ne contrôlons pas ces sites et ne sommes pas responsables de leur contenu, de leur disponibilité ni de leurs pratiques en matière de confidentialité."
              }
            ]
          },
          {
            heading: "Disponibilité et modifications du site",
            blocks: [
              {
                type: "p",
                text: "Nous nous efforçons de maintenir le site accessible, mais nous ne garantissons pas qu’il sera toujours en ligne, sans interruption ni erreur. Nous pouvons modifier, ajouter ou supprimer des fonctionnalités, des pages ou du contenu à tout moment et sans préavis."
              }
            ]
          },
          {
            heading: "Exclusion de garanties",
            blocks: [
              {
                type: "p",
                text: "Le site et son contenu sont fournis « en l’état » et « selon disponibilité », sans garantie d’aucune sorte, expresse ou implicite, y compris les garanties d’exactitude, d’adéquation à un usage particulier et d’absence de contrefaçon."
              }
            ]
          },
          {
            heading: "Limitation de responsabilité",
            blocks: [
              {
                type: "p",
                text: "Dans toute la mesure permise par la loi, Inches to Pixel ne saurait être tenu responsable de toute perte ou de tout dommage direct, indirect, accessoire ou consécutif résultant de l’utilisation ou de l’impossibilité d’utiliser le site ou ses résultats. Cela comprend les frais de réimpression, le travail perdu et le manque à gagner."
              },
              {
                type: "p",
                text: "Aucune disposition des présentes conditions ne limite les droits dont vous disposez et qui ne peuvent pas être limités en vertu de la loi qui vous est applicable."
              }
            ]
          },
          {
            heading: "Confidentialité",
            blocks: [
              {
                type: "p",
                text: "Notre [Politique de confidentialité](privacy) explique quelles informations le site traite et de quelle manière. En utilisant le site, vous acceptez également cette politique."
              }
            ]
          },
          {
            heading: "Modifications des conditions",
            blocks: [
              {
                type: "p",
                text: "Nous pouvons mettre à jour les présentes Conditions d’utilisation de temps à autre. La date indiquée en haut de cette page correspond à leur dernière mise à jour. Si vous continuez à utiliser le site après une modification, vous acceptez les conditions mises à jour."
              }
            ]
          },
          {
            heading: "Nous contacter",
            blocks: [
              {
                type: "p",
                text: "Pour toute question sur les présentes Conditions d’utilisation, utilisez notre [formulaire de contact](contact) ou écrivez à contact@inchestopixel.com."
              }
            ]
          }
        ]
      } as InfoText,
    },
    hubs: {
      // Content: Content/Software Page Content.docx
      software: {
        nav: "Logiciels",
        h1: "Pouces en pixels dans les logiciels",
        seoTitle: "Pouces en pixels dans les logiciels : conversion et tailles",
        description: "Convertissez des pouces en pixels avec le DPI/PPI de votre choix. Formule, exemples détaillés et conseils de dimensionnement pour les applis de design, documents, présentations et tableurs.",
        answer: "Convertissez des pouces en pixels pour votre design, document ou présentation en multipliant la mesure par la résolution requise : pixels = pouces × PPI. Par exemple, 1 pouce équivaut à 300 pixels à 300 PPI, ou à 96 pixels à 96 PPI. La bonne valeur dépend de la sortie prévue.",
        sections: [
          {
            heading: "Comment convertir des pouces en pixels dans les logiciels",
            blocks: [
              {
                type: "steps",
                items: [
                  "Identifiez la mesure en pouces. Pour une image rectangulaire, traitez la largeur et la hauteur séparément.",
                  "Choisissez le nombre de pixels par pouce requis pour votre sortie. Utilisez la spécification de votre imprimeur ou la convention de design écran appropriée.",
                  "Multipliez chaque mesure par cette résolution.",
                  "Utilisez les dimensions en pixels obtenues pour préparer l’image, puis vérifiez les dimensions du fichier exporté."
                ]
              },
              {
                type: "note",
                text: "Si votre destination indique déjà une taille en pixels, utilisez directement cette taille."
              }
            ]
          },
          {
            heading: "Formule et exemples détaillés",
            blocks: [
              {
                type: "math",
                lines: [
                  "Pixels = pouces × PPI"
                ],
                large: true
              },
              {
                type: "list",
                items: [
                  "Pixels : le nombre de pixels de l’image sur une dimension.",
                  "Pouces : la longueur physique prévue de cette dimension.",
                  "PPI : pixels par pouce."
                ]
              },
              {
                type: "p",
                text: "Pour la conversion inverse :"
              },
              {
                type: "math",
                lines: [
                  "Pouces = pixels ÷ PPI"
                ],
                large: true
              },
              {
                type: "note",
                text: "La formule s’écrit aussi pixels = pouces × DPI. Pour dimensionner une image, cela suppose que « DPI » désigne les pixels d’image par pouce. La spécification physique d’une imprimante en points par pouce est une autre mesure."
              },
              {
                type: "sub",
                heading: "Exemple : une image de 4 × 6 pouces à 300 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Pour une image de 4 pouces de large et 6 pouces de haut :"
                  },
                  {
                    type: "math",
                    lines: [
                      "Largeur : 4 × 300 = 1 200 pixels",
                      "Hauteur : 6 × 300 = 1 800 pixels"
                    ]
                  },
                  {
                    type: "p",
                    text: "La taille d’image requise est de 1 200 × 1 800 pixels, exprimée en largeur × hauteur. Ici, 300 PPI est une exigence explicite du projet, pas une valeur par défaut universelle."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exemple : une largeur de 2 pouces en CSS",
                blocks: [
                  {
                    type: "p",
                    text: "Le CSS définit 1 pouce comme 96 pixels CSS, donc :"
                  },
                  {
                    type: "math",
                    lines: [
                      "2 × 96 = 192 pixels CSS"
                    ]
                  },
                  {
                    type: "p",
                    text: "Il s’agit d’une relation exacte entre unités CSS. Elle ne garantit pas que l’élément mesure 2 pouces physiques à l’écran, et les pixels CSS ne correspondent pas forcément un pour un aux pixels de l’appareil."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exemple : une mesure fractionnaire",
                blocks: [
                  {
                    type: "p",
                    text: "Pour une largeur de 2⅜ pouces à 150 PPI, conservez la valeur décimale complète :"
                  },
                  {
                    type: "math",
                    lines: [
                      "2,375 × 150 = 356,25 pixels"
                    ]
                  },
                  {
                    type: "p",
                    text: "Le résultat mathématique est exact, mais une image matricielle a besoin d’une largeur en pixels entiers. Arrondie au pixel le plus proche, la largeur est de 356 pixels. Si la spécification exige d’atteindre ou de dépasser la largeur calculée, arrondissez plutôt à 357 pixels."
                  }
                ]
              },
              {
                type: "note",
                text: "N’arrondissez que le résultat final."
              }
            ]
          },
          {
            heading: "Tableau de référence des pouces en pixels",
            blocks: [
              {
                type: "p",
                text: "Chaque cellule indique les pixels d’une dimension au PPI indiqué. Appliquez le calcul séparément à la largeur et à la hauteur. Pour des longueurs de 1/8 de pouce à 96 pouces, consultez le [tableau de conversion des pouces en pixels](chart)."
              },
              {
                type: "table",
                caption: "Pouces en pixels à 72, 96, 150, 300 et 600 PPI",
                table: softwareTable("fr", { corner: "Pouces", col: "{ppi} PPI" })
              },
              {
                type: "p",
                text: "Ce sont des valeurs arithmétiques exactes, pas des réglages recommandés pour tous les projets. En CSS, la colonne 96 décrit des pixels CSS et pas nécessairement la densité de pixels d’une image."
              }
            ]
          },
          {
            heading: "Appliquer le résultat dans votre logiciel",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop : distinguez redimensionnement et rééchantillonnage",
                blocks: [
                  {
                    type: "p",
                    text: "Dans Photoshop, la taille physique, la résolution et les dimensions en pixels sont liées. Modifier la résolution sans rééchantillonnage change la taille d’impression prévue tout en conservant le nombre de pixels. Le rééchantillonnage modifie le nombre de pixels. Vérifiez l’opération dont votre projet a besoin avant d’appliquer une conversion. [Explication d’Adobe sur la taille d’image et le rééchantillonnage](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html) (en anglais)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Illustrator et InDesign : séparez le format de page et l’image exportée",
                blocks: [
                  {
                    type: "p",
                    text: "Pour un travail dans Illustrator ou Adobe InDesign, déterminez d’abord si l’exigence porte sur une page physique ou sur une image matricielle. Utilisez la conversion pour calculer les pixels nécessaires à une image à sa taille d’impression prévue. Pour les formats photo et d’impression, consultez [pouces en pixels pour l’impression et les photos](print)."
                  },
                  {
                    type: "p",
                    text: "Lors de l’exportation d’illustrations depuis Illustrator, vérifiez les options de résolution du format choisi ; un format de document en pouces ne définit pas à lui seul les dimensions matricielles finales. [Guide d’exportation d’Illustrator par Adobe](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/export-artwork-from-illustrator.html) (en anglais)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Figma, Canva et Paint : vérifiez l’image finale",
                blocks: [
                  {
                    type: "p",
                    text: "Pour une image préparée dans Figma, Canva ou Microsoft Paint, considérez les dimensions calculées comme la cible du fichier matriciel final. Vérifiez sa largeur et sa hauteur après l’enregistrement ou l’exportation."
                  },
                  {
                    type: "p",
                    text: "Dans Figma, contrôlez l’échelle et les dimensions d’exportation en plus des dimensions du design. Elles font partie du processus d’exportation décrit dans la [documentation d’exportation de Figma](https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma) (en anglais)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "PowerPoint, Word et Google Slides : partez de la taille d’affichage prévue",
                blocks: [
                  {
                    type: "p",
                    text: "Lorsque vous préparez une image pour PowerPoint, Word ou Google Slides, calculez à partir de la taille à laquelle l’image apparaîtra. Une image destinée à occuper 4 pouces d’une page imprimée nécessite 1 200 pixels de large à 300 PPI spécifiés."
                  },
                  {
                    type: "p",
                    text: "Séparez les dimensions de la diapositive ou de la page des exigences d’exportation de l’image. Google Slides accepte des formats de page personnalisés en pouces, centimètres, points ou pixels, mais ce réglage ne doit pas être considéré comme une règle universelle de résolution d’exportation. [Aide de Google Slides sur le format de page](https://support.google.com/docs/answer/3447672?co=GENIE.Platform%3DDesktop&hl=en-uk) (en anglais)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Excel et Google Sheets : calculez avec une formule",
                blocks: [
                  {
                    type: "p",
                    text: "Si la cellule A2 contient des pouces et B2 le PPI, utilisez cette formule dans Excel ou Google Sheets :"
                  },
                  {
                    type: "math",
                    lines: [
                      "=A2*B2"
                    ]
                  },
                  {
                    type: "p",
                    text: "Pour arrondir le résultat au pixel entier le plus proche :"
                  },
                  {
                    type: "math",
                    lines: [
                      "=ARRONDI(A2*B2;0)"
                    ]
                  },
                  {
                    type: "p",
                    text: "Cela calcule des dimensions d’image ; cela ne fixe pas la taille physique d’une cellule. Pour la mise en page dans Excel, vérifiez séparément les unités de mesure et l’affichage. [Aide de Microsoft sur la largeur des colonnes et la hauteur des lignes](https://support.microsoft.com/en-gb/excel/change-the-column-width-and-row-height?appver=zxl900&helpid=20926&ns=excel&syslcid=2057&uilcid=2057&version=90) (en anglais)."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Comment passer des pouces aux pixels dans Photoshop ?",
            answer: "Dans Photoshop, ouvrez Image > Taille de l’image et choisissez Pixels comme unité de largeur et de hauteur. Photoshop calcule les dimensions en pixels à partir de la taille et de la résolution de l’image :\n\nPixels = pouces × PPI\n\nPar exemple, une image de 5 pouces de large à 300 PPI fait 1 500 pixels de large. Changer seulement l’unité de mesure ne redimensionne pas l’image. L’option Rééchantillonnage détermine si le redimensionnement peut ajouter ou supprimer des pixels."
          },
          {
            question: "Pourquoi les dimensions en pixels exportées diffèrent-elles de la taille de mon plan de travail Illustrator ?",
            answer: "La taille d’un plan de travail en pouces ne détermine pas ses dimensions exportées en pixels sans résolution d’exportation. Pour une exportation matricielle :\n\nPixels exportés = pouces du plan de travail × PPI d’exportation\n\nPar exemple, un plan de travail de 4 pouces de large exporté à 300 PPI donne une largeur de 1 200 pixels, si l’exportation utilise les limites du plan de travail. Vérifiez la résolution et la zone exportées lorsque le résultat diffère de votre calcul."
          },
          {
            question: "Comment convertir des pouces en pixels pour un cadre Figma ?",
            answer: "Déterminez d’abord la résolution de sortie requise. Multipliez la largeur et la hauteur prévues en pouces par ce PPI pour obtenir les dimensions de l’image matricielle cible.\n\nPar exemple, une image destinée à être imprimée en 8,5 pouces de large × 11 pouces de haut à 300 PPI nécessite :\n\nLargeur : 8,5 × 300 = 2 550 pixels\nHauteur : 11 × 300 = 3 300 pixels\n\nVérifiez l’échelle d’exportation et les dimensions de sortie dans Figma pour que l’image finale corresponde à cette cible. Ce calcul définit les exigences de l’image matricielle ; il ne fixe pas automatiquement le format physique d’une page PDF."
          },
          {
            question: "Quelle taille en pixels faut-il pour un design Canva de 8,5 × 11 pouces à 300 PPI ?",
            answer: "Il faut 2 550 × 3 300 pixels, exprimés en largeur × hauteur :\n\n8,5 × 300 = 2 550 pixels de large\n11 × 300 = 3 300 pixels de haut\n\nCes dimensions couvrent la zone finie de 8,5 × 11 pouces. Si votre imprimeur exige un fond perdu, prévoyez cette zone supplémentaire séparément et suivez ses spécifications. Canva conseille aussi de vérifier les exigences de fond perdu de votre imprimeur."
          },
          {
            question: "Quelle formule convertit des pouces en pixels dans Excel ?",
            answer: "Si A2 contient des pouces et B2 le PPI, saisissez :\n\n=A2*B2\n\nPar exemple, 2,5 pouces à 300 PPI donnent 750 pixels. Pour arrondir un résultat fractionnaire au pixel entier le plus proche, utilisez :\n\n=ARRONDI(A2*B2;0)\n\nLes deux formules fonctionnent aussi dans Google Sheets. Calculez la largeur et la hauteur séparément, et n’arrondissez que le résultat final."
          }
        ]
      } as HubText,
      // Content: Content/Images Content.docx
      print: {
        nav: "Impression et photo",
        h1: "Pouces en pixels pour l’impression et les photos",
        seoTitle: "Calculateur pouces en pixels pour l’impression et les photos",
        description: "Convertissez des pouces en pixels pour les tirages photo et les affiches. Calculez les dimensions de l’image au PPI choisi, avec les formats d’impression courants, des exemples et des conseils de recadrage.",
        answer: "Pour l’impression et les photos, convertissez des pouces en pixels en multipliant chaque dimension par la résolution choisie en pixels par pouce (PPI). Une photo de 4 × 6 pouces à 300 PPI nécessite 1 200 × 1 800 pixels. Les pouces seuls ne déterminent pas les dimensions en pixels : le PPI compte.",
        sections: [
          {
            heading: "Comment convertir votre format d’impression",
            blocks: [
              {
                type: "steps",
                items: [
                  "Déterminez la largeur et la hauteur prévues de l’image en pouces.",
                  "Choisissez un PPI cible selon les exigences de votre imprimeur.",
                  "Calculez chaque dimension avec le même PPI.",
                  "Comparez le résultat aux dimensions en pixels de votre image après un éventuel recadrage."
                ]
              },
              {
                type: "note",
                text: "Utilisez la taille de la zone imprimée de l’image. Si votre mise en page comporte une bordure, cette zone peut être plus petite que le papier."
              }
            ]
          },
          {
            heading: "Formule pouces en pixels",
            blocks: [
              {
                type: "math",
                lines: [
                  "Largeur en pixels = largeur en pouces × PPI",
                  "Hauteur en pixels = hauteur en pouces × PPI"
                ],
                large: true
              },
              {
                type: "p",
                text: "La largeur et la hauteur décrivent le format physique d’impression. PPI signifie pixels par pouce ; les résultats s’expriment en pixels, abrégés px. Calculez chaque côté séparément, plutôt que de multiplier la largeur par la hauteur. Cette relation permet aussi de calculer le format d’impression en divisant les pixels par le PPI."
              },
              {
                type: "sub",
                heading: "Exemple : photo de 4 × 6 pouces à 300 PPI",
                blocks: [
                  {
                    type: "math",
                    lines: [
                      "Largeur : 4 × 300 = 1 200 px",
                      "Hauteur : 6 × 300 = 1 800 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Les dimensions requises sont 1 200 × 1 800 px. Pour un tirage paysage de 6 × 4 pouces, inversez-les."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exemple : photo de 8 × 10 pouces à 240 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Si votre imprimeur accepte 240 PPI :"
                  },
                  {
                    type: "math",
                    lines: [
                      "Largeur : 8 × 240 = 1 920 px",
                      "Hauteur : 10 × 240 = 2 400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Le résultat est 1 920 × 2 400 px. À 300 PPI, le même format d’impression nécessite 2 400 × 3 000 px."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exemple : affiche de 24 × 36 pouces à 150 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Si 150 PPI convient à l’imprimante et à la distance de lecture :"
                  },
                  {
                    type: "math",
                    lines: [
                      "Largeur : 24 × 150 = 3 600 px",
                      "Hauteur : 36 × 150 = 5 400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Le résultat est 3 600 × 5 400 px. Des résolutions plus faibles peuvent convenir aux grands tirages vus de plus loin, mais la spécification de l’imprimeur doit guider votre choix."
                  }
                ]
              },
              {
                type: "note",
                text: "Arrondi : conservez les mesures complètes en pouces pendant le calcul et n’arrondissez que les dimensions finales en pixels. Par exemple, 2,333 pouces × 300 PPI = 699,9 pixels, soit environ 700 px. Si vous devez atteindre un PPI minimal, arrondissez les résultats fractionnaires vers le haut. L’arrondi au pixel entier peut légèrement modifier le format physique exact ou les proportions."
              }
            ]
          },
          {
            heading: "Formats de tirages photo en pixels",
            blocks: [
              {
                type: "p",
                text: "Ce sont des calculs exacts pour les dimensions indiquées, sans fond perdu ni bordures. La colonne 150 PPI sert de comparaison ; ce n’est pas une recommandation pour tous les tirages. Pour les formats de papier comme US Letter et A4, consultez [les formats de papier courants en pixels](sizes)."
              },
              {
                type: "table",
                caption: "Formats de tirages photo en pixels à 150 et 300 PPI",
                table: printTable("fr", { corner: "Format d’impression (pouces)", cols: ["À 150 PPI (px)", "À 300 PPI (px)"], row: "{w} × {h}" })
              }
            ]
          },
          {
            heading: "Choisir le PPI de votre impression",
            blocks: [
              {
                type: "p",
                text: "300 PPI est un bon point de départ pour des tirages photo détaillés regardés de près. Utilisez une autre valeur si votre imprimeur la demande. Une cible plus basse, comme 240 PPI, peut convenir à un flux de travail particulier ; ce n’est pas une définition universelle de la « qualité photo standard »."
              },
              {
                type: "p",
                text: "Les grandes affiches et banderoles peuvent tolérer un PPI plus faible, car on les regarde de plus loin. La taille seule ne fixe pas la bonne résolution : une affiche avec un petit texte lue de près n’a pas les mêmes besoins qu’un panneau vu à distance."
              }
            ]
          },
          {
            heading: "Vérifiez ces points avant d’imprimer",
            blocks: [
              {
                type: "sub",
                heading: "PPI et DPI décrivent des choses différentes",
                blocks: [
                  {
                    type: "p",
                    text: "Le PPI décrit la densité des pixels de l’image à un format d’impression donné. Le DPI décrit les points produits par une imprimante. Le DPI annoncé d’une imprimante n’est pas la valeur à saisir automatiquement dans un calcul de taille d’image. Utilisez le PPI d’image demandé."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Respectez les proportions de la photo",
                blocks: [
                  {
                    type: "p",
                    text: "Un tirage 4 × 6 a un rapport d’aspect de 2:3 ; un tirage 8 × 10 a un rapport de 4:5. La même photo ne peut pas remplir les deux formats sans modification."
                  },
                  {
                    type: "p",
                    text: "Pour conserver les proportions, recadrez l’image pour qu’elle s’adapte ou laissez des bordures. L’étirer déforme les personnes et les objets. Vérifiez les dimensions en pixels restantes après le recadrage."
                  }
                ]
              },
              {
                type: "sub",
                heading: "N’ajoutez un fond perdu que s’il est demandé",
                blocks: [
                  {
                    type: "p",
                    text: "Le fond perdu prolonge l’image au-delà du bord de coupe final pour que de petits décalages de coupe ne laissent pas de liserés blancs. Respectez la valeur exigée par votre imprimeur."
                  },
                  {
                    type: "p",
                    text: "Par exemple, si un imprimeur demande 0,125 pouce de fond perdu sur chaque côté d’un visuel de 4 × 6 pouces :"
                  },
                  {
                    type: "math",
                    lines: [
                      "Largeur totale : 4 + 0,125 + 0,125 = 4,25 pouces",
                      "Hauteur totale : 6 + 0,125 + 0,125 = 6,25 pouces",
                      "À 300 PPI : 1 275 × 1 875 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Le format fini après coupe reste de 4 × 6 pouces."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Vérifiez les pixels dont vous disposez vraiment",
                blocks: [
                  {
                    type: "p",
                    text: "Augmenter les dimensions en pixels par rééchantillonnage ne récupère pas automatiquement les détails photographiques manquants. Modifier seulement le réglage de PPI sans rééchantillonner ne change pas le nombre de pixels."
                  },
                  {
                    type: "p",
                    text: "Vérifiez la résolution effective au format d’impression final :"
                  },
                  {
                    type: "math",
                    lines: [
                      "PPI effectif = dimension en pixels ÷ dimension imprimée en pouces"
                    ]
                  },
                  {
                    type: "p",
                    text: "Une image de 2 400 × 3 000 px imprimée en 8 × 10 pouces a 300 PPI sur les deux côtés. Vérifiez les deux dimensions après le recadrage et assurez-vous que la mise en page utilise le format prévu."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Puis-je imprimer une image indiquée à 72 PPI ?",
            answer: "Oui. Cette indication seule ne dit pas si l’image a assez de pixels. Par exemple, une image de 1 200 × 1 800 px offre 300 PPI une fois imprimée en 4 × 6 pouces, quel que soit son ancien réglage à 72 PPI. Ce sont les dimensions réelles en pixels et le format d’impression final qui déterminent le PPI effectif."
          },
          {
            question: "Atteindre le nombre de pixels cible garantit-il une photo nette ?",
            answer: "Non. Le calcul fixe la densité de pixels au format choisi. Une photo déjà floue, très compressée ou mal mise au point peut rester décevante même si ses dimensions en pixels atteignent la cible. Examinez l’image source autant que ses dimensions."
          },
          {
            question: "Modifier le DPI change-t-il le nombre de pixels d’une image ?",
            answer: "Non. Le DPI indique seulement combien de pixels sont imprimés par pouce ; il modifie donc la taille imprimée. Les dimensions en pixels de l’image restent les mêmes, sauf si vous la rééchantillonnez."
          },
          {
            question: "Quel DPI utiliser pour l’impression ?",
            answer: "300 DPI est la norme pour des impressions nettes et de haute qualité. 150 DPI suffit souvent pour les grandes affiches et banderoles vues de loin."
          }
        ]
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Formats",
        crumb: "Formats courants",
        h1: "Formats courants en pixels",
        seoTitle: "Formats courants en pixels à 72, 96, 150 et 300 PPI",
        description:
          "Formats A4, US Letter, Tabloid et Half Letter en pixels à 72, 96, 150 et 300 PPI, avec les formules de conversion et des conseils de préparation à l’impression.",
        answer:
          "À 300 PPI, le format US Letter fait 2550 x 3300 pixels et l’A4 2480 x 3508 pixels. Utilisez le tableau ci-dessous pour trouver les dimensions en pixels des formats de papier courants, ou calculez un format personnalisé à partir de sa largeur, de sa hauteur et de sa résolution.",
        sections: [
          {
            heading: "Formats de papier courants en pixels",
            blocks: [
              {
                type: "p",
                text: "Toutes les dimensions sont données en largeur x hauteur, en orientation portrait. PPI signifie pixels par pouce ; les outils de conversion appellent souvent ce réglage DPI.",
              },
              {
                type: "table",
                caption: "Formats de papier courants en pixels à 72, 96, 150 et 300 PPI",
                table: paperTable("fr", {
                  corner: "Format de papier",
                  inches: "Pouces",
                  names: ["US Letter", "A4", "Tabloid", "Half Letter", "Personnalisé"],
                }),
              },
              {
                type: "p",
                text: "*L’A4 mesure exactement 210 x 297 mm. Ses dimensions en pouces sont approximatives. Les valeurs en pixels ci-dessus sont calculées à partir des millimètres et arrondies au pixel entier le plus proche.",
              },
            ],
          },
          {
            heading: "Comment convertir des pouces en pixels",
            blocks: [
              { type: "p", text: "Multipliez chaque dimension en pouces par la résolution d’image requise :" },
              {
                type: "math",
                lines: ["Largeur en pixels = largeur en pouces x PPI", "Hauteur en pixels = hauteur en pouces x PPI"],
              },
              {
                type: "p",
                text: "Pour une page de 8,5 x 11 pouces à 300 PPI : 8,5 x 300 = 2550 pixels de large et 11 x 300 = 3300 pixels de haut. Pour des mesures en millimètres, utilisez pixels = millimètres ÷ 25,4 x PPI.",
              },
            ],
          },
          {
            heading: "Quelle résolution choisir ?",
            blocks: [
              {
                type: "p",
                text: "Pour de nombreux tirages de qualité, 300 PPI est un bon point de départ. Suivez les spécifications de votre imprimeur ; les grands tirages vus de loin peuvent nécessiter moins de résolution. Pour choisir la résolution de vos tirages, consultez [comment choisir le PPI pour l’impression photo](print).",
              },
              {
                type: "p",
                text: "Pour les sites web et les visuels numériques, choisissez des dimensions en pixels adaptées à l’écran ou à la plateforme visés. Le CSS définit 1 pouce comme 96 pixels CSS, mais cela ne signifie pas que chaque écran compte 96 pixels physiques par pouce. Ni 72 ni 96 PPI ne sont une exigence universelle pour les images web. Pour les images dans les logiciels de création et de bureautique, consultez [pouces en pixels dans les logiciels](software).",
              },
            ],
          },
          {
            heading: "Choisir les bonnes dimensions de papier",
            blocks: [
              {
                type: "sub",
                heading: "US Letter et 8 x 11 pouces",
                blocks: [
                  {
                    type: "p",
                    text: "Le format US Letter mesure 8,5 x 11 pouces. Une vraie page de 8 x 11 pouces est plus étroite et nécessite 2400 x 3300 pixels à 300 PPI. Vérifiez le format de papier prévu avant de créer votre fichier.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Papier A4",
                blocks: [
                  {
                    type: "p",
                    text: "L’A4 mesure 210 x 297 mm ; il est plus étroit et plus haut que l’US Letter. Calculez à partir des millimètres pour éviter les erreurs d’arrondi : 210 ÷ 25,4 x 300 s’arrondit à 2480 pixels. Multiplier la largeur arrondie de 8,27 pouces par 300 donne au contraire 2481 pixels.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloid et Half Letter",
                blocks: [
                  {
                    type: "p",
                    text: "Le format Tabloid mesure 11 x 17 pouces, soit deux fois la surface de l’US Letter. Le Half Letter mesure 5,5 x 8,5 pouces, soit la moitié de sa surface. Utilisez le tableau pour choisir la résolution de votre mise en page.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "DPI et PPI, est-ce la même chose ?",
            answer:
              "Non. Le PPI décrit les pixels d’image par pouce, tandis que le DPI décrit les points qu’une imprimante peut produire par pouce. Pour convertir des pouces en pixels, utilisez le PPI d’image prévu, même si l’outil appelle ce champ DPI.",
          },
          {
            question: "Comment calculer les dimensions en paysage ?",
            answer:
              "Inversez la largeur et la hauteur. À 300 PPI, l’US Letter en paysage fait 3300 x 2550 pixels, et le Tabloid en paysage 5100 x 3300 pixels.",
          },
          {
            question: "Quel DPI utiliser pour les écrans et le web ?",
            answer:
              "Utilisez 96 DPI pour le web et le CSS, car le CSS définit 96 px par pouce. Certains outils de conception et logiciels plus anciens utilisent 72 DPI comme norme.",
          },
          {
            question: "Quelle est la taille en pixels d’une page US Letter à 300 PPI ?",
            answer:
              "Le format US Letter mesure 8,5 × 11 pouces, soit 2 550 × 3 300 px à 300 PPI.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("fr", {
        nav: "Tableau",
        crumb: "Tableau de conversion",
        h1: "Tableau de conversion des pouces en pixels",
        seoTitle: "Tableau de conversion pouces en pixels (72, 96, 150, 300 DPI)",
        description:
          "Tableau des pouces en pixels de 1/8 de pouce à 96 pouces à 72, 96, 150 et 300 DPI, avec les conversions courantes et la formule Pixels = Pouces × DPI.",
        answer: "Formule : Pixels = Pouces × DPI",
        intro:
          "Ce tableau convertit des longueurs de 1/8 de pouce à 96 pouces en pixels à 72, 96, 150 et 300 DPI. Ici, DPI désigne la résolution de l’image en pixels par pouce (PPI). Repérez votre longueur dans la première colonne et lisez la valeur dans la colonne de votre résolution, ou utilisez le convertisseur ci-dessous pour toute autre valeur. Pour les formats de papier complets comme US Letter et A4, consultez [les formats de papier courants en pixels](sizes).",
        chart: {
          heading: "Pouces en pixels à 72, 96, 150 et 300 DPI",
          caption: "Tableau de conversion des pouces en pixels à 72, 96, 150 et 300 DPI",
          corner: "Pouces",
          col: "{dpi} DPI (px)",
          eighth: "1/8 ({v})",
        },
        common: {
          heading: "Conversions courantes de pouces en pixels",
          items: ["1/8 de pouce", "1 pouce", "2 pouces", "2,5 pouces", "3 pouces", "4 pouces", "6 pouces", "8,5 pouces", "11 pouces"],
          body: "{label} : {px72} px à 72 DPI, {px96} px à 96 DPI, {px150} px à 150 DPI et {px300} px à 300 DPI.",
        },
        faq: [
          {
            question: "Combien de pixels y a-t-il dans un pouce ?",
            answer:
              "Cela dépend du DPI. Un pouce correspond à 72 px à 72 DPI, 96 px à 96 DPI, 150 px à 150 DPI et 300 px à 300 DPI.",
          },
          {
            question: "Comment convertir des pouces en pixels ?",
            answer:
              "Multipliez le nombre de pouces par le DPI. Par exemple, {#8.5} pouces à 300 DPI donnent {#8.5} × 300 = {#2550} px.",
          },
          {
            question: "Comment convertir des pixels en pouces ?",
            answer:
              "Divisez le nombre de pixels par le DPI. Par exemple, {#1200} px à 300 DPI donnent {#1200} ÷ 300 = 4 pouces.",
          },
          {
            question: "Pourquoi certains résultats ont-ils des décimales ?",
            answer:
              "Certaines conversions ne donnent pas un nombre entier, comme 1/8 de pouce à 150 DPI, soit {#18.75} px. Les pixels sont des unités entières : le résultat est donc généralement arrondi au pixel le plus proche (19 px).",
          },
        ],
      }),
    },
  },
};
