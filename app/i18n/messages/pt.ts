/** Portuguese (Português). Same shape as en.ts. */
import type { HubText, InfoText } from "../../lib/hubs";
import { chartHub, homeTable, paperTable, printTable, softwareTable } from "../build";
import type { Messages } from "./en";

const sizeLabels = [
  "8,5 × 11 polegadas (Carta)",
  "Formato A4",
  "5 × 7 polegadas",
  "4 × 6 polegadas",
  "8 × 10 polegadas",
  "18 × 24 polegadas",
  "24 × 36 polegadas",
  "2 × 2 polegadas",
  "Formato cartão (2,5 × 3,5)",
];

export const pt: Messages = {
  ui: {
    common: {
      pageNames: { home: "Início", software: "Software", print: "Impressão e foto", sizes: "Tamanhos", chart: "Tabela" },
      quality: { archival: "Alta qualidade de impressão", proof: "Qualidade de prova de impressão", screen: "Resolução de ecrã" },
      qualityInline: { archival: "alta qualidade de impressão", proof: "qualidade de prova de impressão", screen: "resolução de ecrã" },
      copied: "Copiado!",
      copyFailed: "Falha ao copiar",
    },
    nav: {
      brandSub: "CONVERSOR DE DPI E PPI",
      homeAria: "Início do Inches to Pixel",
      topAria: "Inches to Pixel, voltar ao topo",
      pagesAria: "Páginas",
      pages: "Páginas",
      onThisPage: "Nesta página",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      share: "Partilhar",
      linkCopied: "Link copiado",
      sections: { converter: "Conversor", visual: "Escala visual", slides: "Diapositivos", presets: "Tamanhos", guide: "Guia de DPI", faq: "FAQ" },
      language: "Idioma",
      languageAria: "Escolher idioma",
      more: "Mais",
      info: { about: "Sobre nós", contact: "Contacto", privacy: "Política de privacidade", terms: "Termos de utilização" },
    },
    /** 404 page. */
    notFound: {
      title: "Página não encontrada",
      eyebrow: "Erro 404",
      heading: "Não foi possível encontrar esta página",
      body: "A página que procura pode ter sido movida, mudado de nome ou nunca ter existido. Verifique o endereço ou escolha uma das páginas abaixo.",
      home: "Voltar à página inicial",
      converter: "Abrir o conversor",
      popular: "Páginas populares",
    },
    theme: { toDark: "Mudar para modo escuro", toLight: "Mudar para modo claro", dark: "Modo escuro", light: "Modo claro" },
    footer: { languages: "Idiomas" },
    contact: {
      formTitle: "Envie-nos uma mensagem",
      directTitle: "Escreva-nos por email",
      directText: "Prefere usar a sua aplicação de email? Escreva-nos para",
      name: "O seu nome",
      email: "O seu email",
      message: "Mensagem",
      send: "Enviar mensagem",
      sending: "A enviar…",
      sent: "Obrigado! A sua mensagem foi enviada. Vamos responder para {email}.",
      failed: "Lamentamos, de momento não foi possível enviar a mensagem. Escreva-nos diretamente para",
      rateLimited:
        "Enviou várias mensagens em pouco tempo. Aguarde alguns minutos e tente novamente, ou escreva-nos para",
      invalidName: "Introduza o seu nome.",
      invalidEmail: "Introduza um endereço de email válido.",
      invalidMessage: "Escreva uma mensagem com pelo menos 10 caracteres.",
      privacyNote: "Usamos o seu nome e email apenas para lhe responder. Consulte a nossa",
    },
    faq: { eyebrow: "FAQ", title: "Perguntas", highlight: "frequentes" },
    hero: {
      badge: "Calculadora de píxeis gratuita",
      badgeRule: "Ecrã e impressão",
      h1Before: "Conversor de polegadas para ",
      h1Highlight: "píxeis",
      h1After: "",
      shelfTitle: "Escolha a resolução de destino (DPI / PPI)",
      tags: { standard: "Padrão", fineArt: "Impressão" },
      presets: [
        { label: "Ecrã básico", desc: "Valor comum em apps de imagem" },
        { label: "Padrão CSS", desc: "CSS do W3C e Windows a 100%" },
        { label: "Impressão de rascunho", desc: "Provas e cartazes grandes" },
        { label: "Impressão de qualidade", desc: "Fotos, livros e visão de perto" },
        { label: "Telemóvel de alta densidade", desc: "p. ex., ecrã do iPhone 11 Pro" },
      ],
      equations: [
        { label: "Regra W3C", value: "1 in = 96 px", note: "padrão CSS" },
        { label: "Regra de impressão", value: "1 in = 300 px", note: "a 300 DPI" },
        { label: "Conversão métrica", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
      ],
    },
    converter: {
      title: "Calculadora de polegadas para píxeis",
      modeAria: "Modo do conversor",
      tabLengthShort: "Comprimento",
      tabLength: "Comprimento único (1D)",
      tabSizeShort: "L × A",
      tabSize: "Dimensões 2D (L × A)",
      resolution: "Resolução",
      dpiRange: "Use de 1 a {max}",
      enterAbove0: "Introduza um número maior que 0.",
      physicalSize: "Tamanho físico (polegadas)",
      swap: "Trocar",
      swapTitle: "Trocar largura e altura",
      ratioLocked: "Proporção bloqueada",
      lockRatio: "Bloquear proporção",
      width: "Largura",
      height: "Altura",
      lockHint: "A largura e a altura mudam em conjunto para manter {ratio}.",
      totalArea: "Área total",
      sqIn: "pol²",
      aspectRatio: "Proporção",
      digitalSize: "Tamanho digital (píxeis)",
      copySize: "Copiar tamanho",
      totalPixels: "Total de píxeis",
      megapixels: "Megapíxeis",
      ratioTitle: "Definir a altura a partir da largura pela proporção",
      ratios: ["1:1 Quadrado", "4:3 Clássico", "16:9 Panorâmico", "3:2 Foto 35 mm", "4:5 Galeria", "5:7 Impressão"],
      centimeters: "Centímetros",
      millimeters: "Milímetros",
      points: "Pontos (72 / pol)",
      surfaceArea: "Área",
      lengthInInches: "Comprimento em polegadas",
      lengthInPixels: "Comprimento em píxeis",
      pixelsAt: "Tamanho em píxeis",
      copyPixels: "Copiar píxeis",
      formulaTitle: "A fórmula",
      formula: "Píxeis = Polegadas × DPI/PPI",
      reverse: "Inverso: Polegadas = Píxeis ÷ DPI/PPI",
      copyCss: "Copiar CSS",
    },
    visual: {
      eyebrow: "Vista em tempo real",
      title: "Pré-visualização ao vivo",
      highlight: "de polegadas para píxeis",
      description:
        "Pré-visualize como as dimensões em polegadas selecionadas correspondem a píxeis no PPI escolhido. Altere a resolução para comparar o resultado.",
      modeAria: "Modo de pré-visualização",
      modes: { canvas: "Tela", loupe: "Zoom de píxeis", gallery: "Impressão emoldurada" },
      zoomOut: "Diminuir zoom",
      zoomIn: "Aumentar zoom",
      resetZoom: "Repor zoom",
      summary: "{w} por {h} polegadas, {wpx} por {hpx} píxeis a {dpi} DPI",
      loupeTitle: "Uma polegada física à lupa",
      loupeDesc: "Como a densidade de píxeis muda de 72 DPI para a referência CSS de 96 DPI e para uma impressão a 300 DPI.",
      loupe72: "72 DPI · Baixa resolução",
      loupe72Note: "Arestas de píxeis grosseiras visíveis a olho nu.",
      loupe96: "96 DPI · Referência CSS",
      loupe96Note: "1 polegada corresponde exatamente a 96 píxeis CSS.",
      loupe300: "300 DPI · Impressão detalhada",
      loupe300Note: "Detalhe fino e margens suaves.",
      yourSetting: "A sua definição:",
    },
    slides: {
      eyebrow: "Explicação em cinco diapositivos",
      title: "Polegadas para píxeis:",
      highlight: "guia visual",
      description:
        "Cinco diapositivos curtos sobre como o PPI, os píxeis CSS, os formatos de impressão e os ecrãs de alta densidade alteram o número de píxeis numa polegada.",
      carouselAria: "Diapositivos de polegadas para píxeis",
      slide: "Diapositivo",
      pauseAria: "Pausar a apresentação automática",
      playAria: "Iniciar a apresentação automática",
      pause: "Pausa",
      play: "Reproduzir",
      prev: "Diapositivo anterior",
      next: "Diapositivo seguinte",
      slideOf: "{n} de {total}: {title}",
      axiom: "Fórmula:",
      calibrate: "USAR ESTAS MEDIDAS NO CONVERSOR",
      chooseSlide: "Escolher diapositivo",
      slideLabel: "Diapositivo {n}: {title}",
      specsTitle: "Valores principais:",
      items: [
        {
          badge: "NOÇÕES DE DENSIDADE DE PÍXEIS",
          title: "Porque é que uma polegada não tem um número fixo de píxeis",
          subtitle: "O número de píxeis depende da resolução escolhida",
          quote: "Uma polegada física nunca muda, mas o número de píxeis que contém depende da resolução.",
          keyFormula: "Píxeis = Polegadas × DPI/PPI",
          description:
            "Uma polegada física mede sempre 2,54 cm, mas uma imagem digital não tem um número fixo de píxeis por polegada. Multiplique o tamanho em polegadas pela resolução em píxeis por polegada (PPI, muitas vezes chamada DPI) para obter o número de píxeis.",
          specs: [
            { label: "72 DPI", value: "72 píxeis" },
            { label: "96 DPI (referência CSS)", value: "96 píxeis" },
            { label: "150 DPI", value: "150 píxeis" },
            { label: "300 DPI (impressão detalhada)", value: "300 píxeis" },
            { label: "600 DPI", value: "600 píxeis" },
          ],
        },
        {
          badge: "NORMA CSS DO W3C",
          title: "O padrão de 96 píxeis CSS",
          subtitle: "Como o CSS define a polegada",
          quote: "Em CSS, 1in corresponde exatamente a 96px, por isso polegadas e píxeis CSS convertem-se sempre na mesma proporção.",
          keyFormula: "1 polegada ≡ 96 px CSS ≡ 2,54 cm ≡ 72 pt ≡ 6 pc",
          description:
            "Em 1996, o World Wide Web Consortium fixou o píxel de referência a uma distância de visualização de 28 polegadas, com um ângulo de 0,0213 graus. Assim ficou estabelecido que 1 polegada CSS corresponde matematicamente a exatamente 96 píxeis CSS.",
          specs: [
            { label: "Distância de referência", value: "28 polegadas (71 cm)" },
            { label: "Ângulo subtendido", value: "0,0213 graus" },
            { label: "Carta EUA (8,5×11\")", value: "816 × 1056 px" },
            { label: "Pontos (pt) por polegada", value: "72 pt" },
            { label: "Paicas (pc) por polegada", value: "6 pc" },
          ],
        },
        {
          badge: "RESOLUÇÃO DE IMPRESSÃO",
          title: "300 DPI para impressões detalhadas",
          subtitle: "Um alvo comum para ver de perto, não uma regra universal",
          quote: "300 PPI é um alvo muito usado para impressões vistas de perto; impressões grandes vistas de mais longe precisam muitas vezes de menos.",
          keyFormula: "Píxeis necessários = Polegadas de impressão × DPI/PPI",
          description:
            "Muitos serviços de impressão recomendam cerca de 300 PPI para fotos e documentos vistos na mão. Cartazes e outras impressões grandes costumam ser vistos de mais longe, por isso 150–240 PPI parecem muitas vezes nítidos. Os DPI de uma impressora (pontos de tinta por polegada) são uma definição diferente dos PPI da imagem.",
          specs: [
            { label: "16 × 20\" a 300 DPI", value: "4800 × 6000 px" },
            { label: "16 × 20\" a 240 DPI", value: "3840 × 4800 px" },
            { label: "16 × 20\" a 150 DPI", value: "2400 × 3000 px" },
            { label: "Tamanho da imagem a 300 DPI", value: "28,8 megapíxeis" },
            { label: "DPI da impressora", value: "Pontos de tinta, não píxeis" },
          ],
        },
        {
          badge: "ECRÃS DE ALTA DENSIDADE",
          title: "A relação de píxeis do dispositivo (DPR)",
          subtitle: "Píxeis CSS e píxeis físicos do ecrã",
          quote: "Uma polegada CSS tem sempre 96 píxeis CSS; quantos píxeis físicos a desenham depende do ecrã.",
          keyFormula: "Píxeis do dispositivo = Píxeis CSS × DPR",
          description:
            "Os ecrãs de alta densidade desenham cada píxel CSS com vários píxeis físicos. O iPhone 16 Pro tem uma relação de píxeis do dispositivo de 3 e cerca de 460 PPI, por isso uma linha de 96 px CSS usa 288 píxeis do dispositivo e mede cerca de 0,63 polegadas físicas.",
          specs: [
            { label: "1 polegada CSS", value: "96 px CSS" },
            { label: "iPhone 16 Pro DPR", value: "3" },
            { label: "Píxeis do dispositivo usados", value: "288 px" },
            { label: "Densidade do ecrã", value: "460 PPI" },
            { label: "Comprimento físico", value: "≈ 0,63 in" },
          ],
        },
        {
          badge: "TAMANHOS DE MOLDURA COMUNS",
          title: "Tamanhos de moldura a 300 DPI",
          subtitle: "Dimensões em píxeis de tamanhos de impressão e moldura populares",
          quote: "Depois de escolher a resolução de impressão, cada tamanho de moldura tem um alvo fixo em píxeis.",
          keyFormula: "Píxeis = Polegadas × 300",
          description:
            "Estas são as dimensões em píxeis necessárias para imprimir tamanhos de moldura comuns a 300 PPI. Para impressões grandes vistas à distância, um PPI mais baixo costuma bastar.",
          specs: [
            { label: "Impressão 8 × 10\"", value: "2400 × 3000 px" },
            { label: "Impressão 11 × 14\"", value: "3300 × 4200 px" },
            { label: "Impressão 16 × 20\"", value: "4800 × 6000 px" },
            { label: "Cartaz 24 × 36\"", value: "7200 × 10 800 px" },
            { label: "Impressão grande 40 × 60\"", value: "12 000 × 18 000 px" },
          ],
        },
      ],
      spectrum: {
        title: "PÍXEIS NUMA POLEGADA EM DIFERENTES RESOLUÇÕES",
        bars: ["72 DPI", "96 DPI (referência CSS)", "150 DPI", "300 DPI (impressão detalhada)"],
        note: "A 300 DPI, uma polegada contém em largura mais de 4 vezes os píxeis que a 72 DPI.",
      },
      w3c: {
        title: "PÍXEL DE REFERÊNCIA E ÂNGULO DO W3C",
        observer: "Observador",
        distance: "Distância de visualização 28\" (0,0213°)",
        cssInch: "Polegada CSS",
        centimeters: "Centímetros",
        typographyPt: "Pontos tipográficos",
        picas: "Paicas",
      },
      fineart: {
        title: "RESOLUÇÃO DE IMPRESSÃO BAIXA E ALTA",
        printed72: "Impresso a 72 DPI",
        jagged: "Arestas serrilhadas visíveis (aliasing)",
        archival300: "Impresso a 300 DPI",
        smooth: "Margens suaves e nítidas",
        summary: "16 × 20 polegadas a 300 DPI = 4800 × 6000 píxeis (28,8 MP)",
      },
      retina: {
        title: "RELAÇÃO DE PÍXEIS DO DISPOSITIVO (DPR)",
        rows: [
          { name: "1x DPR", device: "Monitor de densidade padrão", value: "1 CSS px = 1 px do dispositivo" },
          { name: "2x DPR", device: "MacBook e iPad Retina", value: "1 CSS px = 4 px do dispositivo (2×2)" },
          { name: "3x DPR", device: "Modelos iPhone Pro", value: "1 CSS px = 9 px do dispositivo (3×3)" },
        ],
        summary: "96 px CSS no iPhone 16 Pro = ",
        summaryStrong: "288 píxeis do dispositivo (≈ 0,63 in)",
      },
      framing: {
        title: "TAMANHOS DE MOLDURA COMUNS A 300 DPI",
        sensor: "Tamanho da imagem: {mp}",
        note: "As impressões grandes (24 × 36\" ou mais) precisam de muitíssimos píxeis a 300 DPI. Ampliar uma imagem torna-a maior, mas não acrescenta detalhe real, por isso nos cartazes usa-se muitas vezes um PPI mais baixo.",
      },
    },
    presets: {
      eyebrow: "Tamanhos predefinidos",
      title: "Formatos populares",
      highlight: "para impressão e ecrã",
      description:
        "Tamanhos comuns de impressão, papel, ecrã e redes sociais com as suas dimensões em píxeis. Escolha um para o carregar no conversor.",
      filterAria: "Filtrar tamanhos por categoria",
      categories: {
        all: "Todos os tamanhos",
        art: "Fotos e molduras",
        editorial: "Papel e impressão",
        device: "Ecrãs",
        social: "Redes sociais",
      },
      showing: "A mostrar {shown} de {total} tamanhos",
      recommended: "{dpi} DPI recomendados",
      physicalSize: "Tamanho físico",
      web: "96 DPI (web)",
      print: "300 DPI (impressão)",
      use: "USAR ESTE TAMANHO",
      useAria: "Usar {name} a {dpi} DPI no conversor",
      items: [
        { name: "Fotografia 8 × 10\"", description: "Tamanho popular para retratos e fotos emolduradas." },
        { name: "Impressão 11 × 14\"", description: "Tamanho de moldura comum para fotos e reproduções de arte." },
        { name: "Impressão 16 × 20\"", description: "Impressão grande de parede para fotos e obras." },
        { name: "Cartaz 24 × 36\"", description: "Tamanho padrão de cartaz grande." },
        { name: "Impressão grande 30 × 40\"", description: "Impressão de parede de grande formato ou cartaz de exposição." },
        { name: "Carta EUA 8,5 × 11\"", description: "Tamanho de papel padrão nos EUA e no Canadá." },
        { name: "Papel A4 8,27 × 11,69\"", description: "Tamanho de papel internacional (ISO 216), 210 × 297 mm." },
        { name: "Cartão de visita 3,5 × 2\"", description: "Tamanho padrão de cartão de visita nos EUA e no Canadá." },
        { name: "Fotolivro quadrado 12 × 12\"", description: "Tamanho comum de fotolivro quadrado e página de álbum." },
        { name: "Ecrã do iPhone 16 Pro", description: "Ecrã de 6,3 polegadas: 1206 × 2622 px a 460 PPI." },
        { name: "Ecrã do MacBook Pro de 16 polegadas", description: "Ecrã de 16,2 polegadas: 3456 × 2234 px a 254 PPI." },
        { name: "Ecrã de TV 4K 55\"", description: "Painel UHD de 3840 × 2160 a cerca de 80 PPI." },
        { name: "Publicação quadrada de 1080 × 1080 px", description: "Publicação quadrada para redes sociais, expressa em polegadas a 96 DPI." },
        { name: "Story ou reel de 1080 × 1920 px", description: "Story ou vídeo vertical em ecrã inteiro (9:16)." },
      ],
    },
    hubCalc: {
      titleIn: "Calculadora de polegadas para píxeis",
      titlePx: "Calculadora de píxeis para polegadas",
      size: "Tamanho",
      customSize: "Tamanho personalizado",
      width: "Largura",
      height: "Altura",
      dpi: "DPI",
      custom: "Outro",
      dpiError: "Use um valor de DPI entre 1 e {max}.",
      result: "Resultado",
      resultSub: "{w} × {h} {unit} a {dpi} DPI",
      enterBoth: "Introduza uma largura e uma altura maiores que 0.",
      needMore: "Precisa de bloquear a proporção, de outras unidades ou de uma pré-visualização?",
      openFull: "Abrir o conversor completo",
    },
    sizeLabels,
  },
  content: {
    meta: {
      siteTitle: "Conversor de polegadas para píxeis (in para px) - DPI/PPI personalizável",
      siteDescription:
        "Conversor e calculadora de polegadas para píxeis gratuito e instantâneo, com qualquer DPI. Converta (in para px) a 72, 96, 150, 300 ou DPI personalizado para obter tamanhos exatos em píxeis.",
    },
    page: {
      skipToConverter: "Saltar para o conversor",
      skipToCalculator: "Saltar para a calculadora",
      breadcrumb: "Navegação estrutural",
      related: "Páginas relacionadas",
      relatedHome: "Conversor de polegadas para píxeis",
      hubFaqDescription: "Respostas curtas às perguntas mais frequentes sobre este tema.",
      lastUpdated: "Última atualização: {date}",
    },
    footer: {
      blurb:
        "Conversor gratuito de polegadas para píxeis para ecrãs, impressão e qualquer outro uso. Converta qualquer tamanho com qualquer DPI e PPI, verifique tamanhos e consulte valores comuns num só lugar.",
      openConverter: "Abrir o conversor",
      pages: "Páginas",
      copyright: "©2026 InchestoPixel.com",
      /** Shown after the copyright; {heart} becomes a heart icon. */
      madeWith: "Feito com {heart}",
      love: "amor",
      backToTop: "VOLTAR AO TOPO",
    },
    // Content: Content/Home Page Content (1).docx
    home: {
      intro:
        "Converta polegadas em píxeis multiplicando a medida em polegadas pela resolução escolhida. A 300 DPI/PPI, 1 polegada equivale a 300 píxeis; a 96 DPI/PPI, equivale a 96 píxeis. O resultado correto depende do valor de DPI/PPI que utilizar.",
      pixelsPerInch: {
        heading: "Quantos píxeis tem uma polegada?",
        intro:
          "O número de píxeis numa polegada depende da resolução, medida em píxeis por polegada (PPI). Não existe uma resposta única para todas as imagens ou ecrãs.",
        lead: "Para um comprimento de uma polegada:",
        items: [
          "A 72 PPI: 1 polegada = 72 píxeis.",
          "A 96 PPI: 1 polegada = 96 píxeis.",
          "A 150 PPI: 1 polegada = 150 píxeis.",
          "A 300 PPI: 1 polegada = 300 píxeis.",
        ],
        after:
          "Se uma especificação de impressão pedir 300 DPI e usar esse termo para indicar a resolução da imagem, uma imagem com uma polegada de largura precisa de 300 píxeis de largura. Uma imagem de 1 × 1 polegada a 300 PPI precisa de 300 × 300 píxeis, ou seja, 90 000 píxeis no total.",
      },
      howTo: {
        heading: "Como converter polegadas em píxeis",
        steps: [
          "Introduza a medida em polegadas. Para frações, use o valor decimal completo: 2⅜ polegadas são 2,375 polegadas.",
          "Use a resolução exigida pelo seu projeto. Para impressão, confirme o PPI de imagem pedido.",
          "Calcule cada dimensão separadamente. Numa imagem, converta a largura e a altura com a mesma resolução.",
        ],
        note: "Guarde a resolução junto do resultado: «1200 px a 300 PPI» dá mais contexto do que apenas «1200 px».",
      },
      formula: {
        heading: "Fórmula de conversão e exemplos",
        main: "Píxeis = Polegadas × PPI",
        dpiLead: "Nas calculadoras que chamam DPI à resolução da imagem, costuma escrever-se assim:",
        dpiMain: "Píxeis = Polegadas × DPI",
        explain: "Aqui, as polegadas são o comprimento físico, o PPI é o número de píxeis de imagem por polegada e os píxeis (px) são a contagem resultante nessa dimensão.",
        note: "PPI e DPI têm significados técnicos diferentes: o PPI descreve os píxeis da imagem e o DPI descreve os pontos da impressora. Para as dimensões da imagem, use o PPI de imagem exigido em vez do DPI de hardware anunciado para a impressora.",
        whLead: "Para a largura e a altura:",
        wh: ["Largura em px = largura em polegadas × PPI", "Altura em px = altura em polegadas × PPI"],
        examples: [
          {
            heading: "Exemplo 1: um comprimento CSS de 2 polegadas",
            lead: "O CSS define 1 in = 96 px, por isso:",
            math: ["2 × 96 = 192 px CSS"],
            after: [
              "Trata-se de uma relação entre unidades CSS. Não garante que o elemento meça duas polegadas físicas em todos os ecrãs.",
            ],
          },
          {
            heading: "Exemplo 2: uma página de 8,5 × 11 polegadas a 300 PPI",
            lead: "Converta as dimensões separadamente:",
            math: ["Largura: 8,5 × 300 = 2550 px", "Altura: 11 × 300 = 3300 px"],
            after: [
              "O resultado é 2550 × 3300 px, expresso como largura × altura. Este exemplo pressupõe que a imagem ocupa toda a página, sem sangria adicional.",
            ],
          },
          {
            heading: "Exemplo 3: uma medida fracionária a 150 PPI",
            lead: "Para um comprimento de 2⅜ polegadas:",
            math: ["2,375 × 150 = 356,25 px"],
            after: [
              "O resultado matemático é exatamente 356,25 px. Se precisar de uma dimensão em píxeis inteiros, arredondar ao píxel mais próximo dá 356 px. Se uma especificação exigir pelo menos a contagem calculada, arredonde para cima, para 357 px.",
            ],
          },
        ],
        closing: "Mantenha toda a precisão durante o cálculo e arredonde apenas o resultado final.",
      },
      reference: {
        heading: "Tabela de referência de polegadas para píxeis",
        intro:
          "Encontre a sua medida na coluna da esquerda e leia na horizontal até à resolução pretendida. Todos os valores de conversão estão em píxeis (px) e são exatos.",
        dpiNote:
          "Aqui, os cabeçalhos DPI referem-se à [resolução da imagem em PPI](print) e não à resolução de hardware da impressora. Para mais comprimentos, consulte a [tabela de conversão de polegadas para píxeis](chart).",
        table: homeTable("pt", { corner: "Tamanho (polegadas)", col: "{ppi} DPI" }),
        caption: "Polegadas para píxeis a 72, 96, 150 e 300 DPI",
        after:
          "Por exemplo, uma imagem com 4 polegadas de largura × 6 polegadas de altura a 300 PPI precisa de 1200 × 1800 px. Procure a largura e a altura separadamente.",
      },
      guide: { eyebrow: "Guia de resolução", title: "Escolher a", highlight: "resolução certa" },
      choosing: {
        paragraphs: [
          "Para impressão, use a resolução de imagem indicada pela sua gráfica. 300 PPI é um alvo comum para impressões detalhadas, mas o valor adequado depende do processo de impressão, da imagem de origem e da distância de observação. Um número mais alto, por si só, não garante um resultado melhor.",
          "Para layout CSS, use a relação fixa de 96 px por polegada CSS. Para uma medida física no ecrã, precisa da densidade de píxeis real do ecrã e de ter em conta o dimensionamento; 96 não é um PPI universal dos monitores.",
        ],
        cardsLead: "Tenha presentes estes limites práticos:",
        cards: [
          {
            heading: "Preserve a proporção",
            text:
              "Usar o mesmo PPI na largura e na altura preserva a sua proporção antes do arredondamento a píxeis inteiros. Uma imagem de origem com proporções diferentes pode exigir recorte ou margens.",
          },
          {
            heading: "Verifique a área de imagem prevista",
            text:
              "O tamanho do papel, o tamanho da imagem e um ficheiro de impressão com sangria podem ter dimensões diferentes.",
          },
          {
            heading: "Separe o cálculo da edição da imagem",
            text:
              "Calcular um número maior de píxeis não acrescenta detalhe a uma imagem existente. Alterar o seu PPI sem reamostragem muda o tamanho de impressão previsto e mantém as dimensões em píxeis.",
          },
        ],
      },
      browse: "Explorar por tema",
      faqDescription: "Respostas às perguntas mais comuns sobre a conversão de polegadas em píxeis.",
      faqs: [
        {
          question: "Posso converter polegadas em píxeis sem saber o DPI ou o PPI?",
          answer:
            "Sem uma resolução, não existe uma conversão física única de polegadas para píxeis. Obtenha o PPI exigido ou indique um pressuposto explícito. Os comprimentos CSS são um caso definido: uma polegada CSS equivale a 96 píxeis CSS.",
        },
        {
          question: "Como converto píxeis de volta em polegadas?",
          answer:
            "Use Polegadas = Píxeis ÷ PPI, com um valor de PPI positivo. Por exemplo, 1800 px ÷ 300 PPI = 6 polegadas. Calcule a largura e a altura separadamente para obter as dimensões de impressão de uma imagem.",
        },
        {
          question: "Duplicar a resolução duplica o número total de píxeis?",
          answer:
            "Duplica cada dimensão para o mesmo tamanho físico, pelo que o número total de píxeis fica quatro vezes maior. Uma imagem de 4 × 6 polegadas tem 600 × 900 px a 150 PPI e 1200 × 1800 px a 300 PPI: 540 000 píxeis contra 2 160 000 píxeis.",
        },
      ],
    },
    sitemap: {
      label: "Mapa do site",
      h1: "Mapa do site",
      description: "A lista de todas as páginas do Inches to Pixel: conversores, guias, tabelas de referência e informações sobre o site.",
      intro: "Todas as páginas do Inches to Pixel num só lugar. Escolha uma página para a abrir ou mude de língua abaixo.",
      tools: "Conversores e guias",
      info: "Sobre este site",
      languages: "Outras línguas",
    },
    info: {
      about: {
        h1: "Sobre nós",
        description:
          "Inches to Pixel é uma ferramenta gratuita para converter polegadas em píxeis com qualquer PPI, com calculadoras, tabelas de referência e explicações claras para impressão e ecrã.",
        intro:
          "Inches to Pixel (InchestoPixel.com) é uma ferramenta online gratuita que converte medidas físicas em dimensões em píxeis. Ajuda designers, fotógrafos, programadores e qualquer pessoa que prepare imagens para impressão ou ecrã a saber exatamente de quantos píxeis precisa.",
        sections: [
          {
            heading: "O que oferecemos",
            blocks: [
              {
                type: "list",
                items: [
                  "Um conversor de polegadas para píxeis para comprimentos simples e tamanhos completos de largura × altura.",
                  "Calculadoras para software, impressão e fotografias, e formatos de papel comuns.",
                  "Tabelas de referência e uma tabela de conversão completa de 1/8 a 96 polegadas.",
                  "Explicações claras sobre PPI, DPI e píxeis CSS, com exemplos resolvidos.",
                ],
              },
            ],
          },
          {
            heading: "Como calculamos",
            blocks: [
              {
                type: "p",
                text: "Todos os resultados usam uma única fórmula: píxeis = polegadas × PPI. As nossas tabelas são calculadas com essa mesma fórmula, por isso os números coincidem em todas as páginas. Os exemplos mostram resultados exatos e indicam claramente quando um valor foi arredondado.",
              },
            ],
          },
          {
            heading: "Fontes e normas",
            blocks: [
              {
                type: "p",
                text: "Os nossos valores seguem normas publicadas. A proporção fixa de 96 píxeis CSS por polegada vem da [especificação CSS Values and Units](https://www.w3.org/TR/css-values-3/#absolute-lengths) do W3C, que também define 1 polegada como 2,54 cm, 72 pontos e 6 paicas. O A4 e os restantes tamanhos de papel A vêm da norma ISO 216 (o A4 mede 210 × 297 mm). Os exemplos de dispositivos usam a resolução e a densidade de píxeis publicadas pelo fabricante, como as [especificações técnicas do iPhone 16 Pro da Apple](https://support.apple.com/en-us/121031).",
              },
            ],
          },
          {
            heading: "A nossa abordagem",
            blocks: [
              {
                type: "p",
                text: "As dimensões em píxeis dependem da resolução escolhida, por isso nunca apresentamos um único valor como universal. Explicamos a diferença entre a resolução de imagem (PPI) e a resolução da impressora (DPI), e recomendamos que siga os requisitos exatos da sua gráfica ou da plataforma onde vai carregar a imagem.",
              },
            ],
          },
          {
            heading: "Gratuito e disponível em várias línguas",
            blocks: [
              {
                type: "p",
                text: "O site é gratuito, não precisa de conta e funciona em telemóveis, tablets e computadores. Está disponível em inglês, espanhol, russo, francês, alemão, italiano, português, indonésio, árabe e sueco, com modo claro e modo escuro.",
              },
            ],
          },
          {
            heading: "A sua privacidade",
            blocks: [
              {
                type: "p",
                text: "O conversor funciona no seu navegador e os valores que introduz não nos são enviados nem guardados. A nossa Política de privacidade explica os pormenores.",
              },
            ],
          },
        ],
      } as InfoText,
      contact: {
        h1: "Contacto",
        description:
          "Contacte o Inches to Pixel com perguntas, correções ou ideias. Envie uma mensagem pelo formulário ou escreva para contact@inchestopixel.com.",
        intro:
          "Tem uma pergunta sobre a conversão de polegadas para píxeis, encontrou um erro ou tem uma ideia para o site? Envie-nos uma mensagem pelo formulário abaixo e responderemos por email.",
        sections: [],
      } as InfoText,
      privacy: {
        h1: "Política de privacidade",
        description:
          "Como o Inches to Pixel trata a informação: o conversor funciona no navegador, não há contas e os únicos dados pessoais que recebemos são os enviados pelo formulário de contacto.",
        intro:
          "Esta Política de privacidade explica que informação o Inches to Pixel (InchestoPixel.com) trata quando utiliza o site. Em resumo: o conversor funciona no seu navegador, não há contas e os únicos dados pessoais que recebemos são os que decide enviar-nos pelo formulário de contacto.",
        sections: [
          {
            heading: "Informação que introduz",
            blocks: [
              {
                type: "p",
                text: "Os valores que escreve nos conversores, como polegadas, píxeis e DPI, são calculados no seu navegador. Não nos são enviados nem ficam guardados nos nossos servidores.",
              },
            ],
          },
          {
            heading: "Mensagens que nos envia",
            blocks: [
              {
                type: "p",
                text: "Se usar o formulário de contacto, recebemos o seu nome, o seu endereço de email e a sua mensagem. Usamo-los apenas para ler e responder à mensagem, e guardamo-los apenas durante o tempo necessário para essa conversa.",
              },
              {
                type: "p",
                text: "As mensagens chegam à nossa caixa de correio através do nosso fornecedor de serviços de email, a Resend, que as trata em nosso nome apenas para as entregar. Se nos escrever diretamente por email, a sua mensagem é tratada da mesma forma pelo nosso fornecedor de email.",
              },
            ],
          },
          {
            heading: "Informação guardada no seu dispositivo",
            blocks: [
              {
                type: "p",
                text: "Se alternar entre o modo claro e o modo escuro, o site guarda essa escolha no armazenamento local do navegador para usar o mesmo tema na próxima visita. Esta definição fica no seu dispositivo, não nos é enviada e não serve para o identificar. Pode removê-la a qualquer momento limpando os dados do site no navegador.",
              },
              { type: "p", text: "O site não usa cookies para publicidade ou rastreamento." },
            ],
          },
          {
            heading: "Informação recolhida automaticamente",
            blocks: [
              {
                type: "p",
                text: "Como na maioria dos sites, os servidores que entregam as nossas páginas podem registar informação técnica padrão, como o endereço IP, o tipo de navegador, a página pedida e a hora do pedido. Esta informação serve para disponibilizar o site, mantê-lo seguro e resolver problemas. Não a usamos para criar perfis de visitantes.",
              },
            ],
          },
          {
            heading: "Análise, publicidade e terceiros",
            blocks: [
              {
                type: "p",
                text: "Atualmente, o site não usa ferramentas de análise, redes de publicidade nem rastreamento de redes sociais. As fontes são servidas a partir do nosso próprio site, por isso carregar uma página não envia a sua informação a um fornecedor de fontes. Não vendemos nem partilhamos dados pessoais. Se isso mudar, atualizaremos esta política antes de a alteração entrar em vigor.",
              },
            ],
          },
          {
            heading: "Privacidade das crianças",
            blocks: [
              {
                type: "p",
                text: "O site é uma ferramenta de uso geral. Não recolhe conscientemente dados pessoais de crianças.",
              },
            ],
          },
          {
            heading: "As suas escolhas",
            blocks: [
              {
                type: "p",
                text: "Se nos contactou e quer que apaguemos a sua mensagem, escreva para contact@inchestopixel.com e iremos removê-la. Para além das mensagens de contacto, não recolhemos dados pessoais através do site, por isso normalmente não há nada para consultar, corrigir ou eliminar. Pode apagar a qualquer momento a definição de tema guardada no navegador.",
              },
            ],
          },
          {
            heading: "Alterações a esta política",
            blocks: [
              {
                type: "p",
                text: "Podemos atualizar esta Política de privacidade quando o site mudar. A data no topo desta página indica a última atualização.",
              },
            ],
          },
        ],
      } as InfoText,
      terms: {
        h1: "Termos de utilização",
        description: "As condições de utilização do Inches to Pixel: um conversor gratuito fornecido tal como está, como pode usar o site e os seus resultados e os limites da nossa responsabilidade.",
        intro: "Estes Termos de utilização aplicam-se à sua utilização do Inches to Pixel (InchestoPixel.com), incluindo os conversores, calculadoras, tabelas de referência e guias. Leia-os com atenção. Ao usar o site, aceita estes termos.",
        sections: [
          {
            heading: "Aceitação destes termos",
            blocks: [
              {
                type: "p",
                text: "Ao aceder ao site ou ao usá-lo, confirma que leu, compreendeu e aceita estes Termos de utilização. Se não concordar, não use o site."
              }
            ]
          },
          {
            heading: "Sobre o serviço",
            blocks: [
              {
                type: "p",
                text: "O Inches to Pixel é uma ferramenta online gratuita que converte medidas físicas, como polegadas, em dimensões em píxeis com o DPI ou PPI escolhido, e vice-versa. O site também disponibiliza tabelas de referência e explicações para impressão e ecrã."
              },
              {
                type: "p",
                text: "O serviço é gratuito. Não precisa de conta e os cálculos são feitos no seu navegador."
              }
            ]
          },
          {
            heading: "Utilização do site",
            blocks: [
              {
                type: "p",
                text: "Pode usar o site para trabalhos pessoais, educativos e comerciais, incluindo projetos para clientes. Ao usá-lo, compromete-se a não:"
              },
              {
                type: "list",
                items: [
                  "usar o site de qualquer forma que viole as leis ou regulamentos aplicáveis;",
                  "tentar aceder sem autorização ao site, aos seus servidores ou a sistemas relacionados;",
                  "perturbar ou sobrecarregar o site, por exemplo com pedidos automáticos, extração de dados (scraping) ou ataques;",
                  "copiar, republicar ou vender o site ou partes substanciais do seu conteúdo como se fossem seus;",
                  "enviar mensagens ilegais, abusivas ou enganosas através do formulário de contacto."
                ]
              }
            ]
          },
          {
            heading: "Exatidão dos resultados",
            blocks: [
              {
                type: "p",
                text: "As conversões usam a fórmula padrão: píxeis = polegadas × DPI/PPI. Trabalhamos para manter as calculadoras e tabelas corretas, mas os resultados podem ser arredondados a píxeis inteiros e a resolução certa depende do seu projeto."
              },
              {
                type: "p",
                text: "Antes da produção final, confirme sempre os valores importantes, como tamanhos de impressão, sangria e requisitos de resolução, com a sua gráfica, editora ou a especificação que segue. É responsável pela forma como usa os resultados."
              }
            ]
          },
          {
            heading: "Sem aconselhamento profissional",
            blocks: [
              {
                type: "p",
                text: "O conteúdo do site é informação geral para o ajudar a compreender tamanhos de imagem e resolução. Não constitui aconselhamento profissional de impressão, design ou técnico para a sua situação específica."
              }
            ]
          },
          {
            heading: "Propriedade intelectual",
            blocks: [
              {
                type: "p",
                text: "O design, os textos, os gráficos, o logótipo e o código do site pertencem ao Inches to Pixel e estão protegidos por direitos de autor e outras leis. Pode partilhar links para qualquer página. Não pode copiar nem reutilizar partes substanciais do site sem a nossa autorização por escrito."
              },
              {
                type: "p",
                text: "Os valores que calcular são seus e pode usá-los livremente no seu trabalho."
              }
            ]
          },
          {
            heading: "Links para outros sites",
            blocks: [
              {
                type: "p",
                text: "Algumas páginas têm links para outros sites, como páginas de ajuda de programas. Disponibilizamos estes links por conveniência. Não controlamos esses sites e não somos responsáveis pelo seu conteúdo, disponibilidade ou práticas de privacidade."
              }
            ]
          },
          {
            heading: "Disponibilidade e alterações do site",
            blocks: [
              {
                type: "p",
                text: "Procuramos manter o site disponível, mas não garantimos que esteja sempre online, sem interrupções ou sem erros. Podemos alterar, acrescentar ou remover funcionalidades, páginas ou conteúdo a qualquer momento e sem aviso prévio."
              }
            ]
          },
          {
            heading: "Exclusão de garantias",
            blocks: [
              {
                type: "p",
                text: "O site e o seu conteúdo são fornecidos «tal como estão» e «conforme disponíveis», sem garantias de qualquer tipo, expressas ou implícitas, incluindo garantias de exatidão, adequação a um fim específico e não violação."
              }
            ]
          },
          {
            heading: "Limitação de responsabilidade",
            blocks: [
              {
                type: "p",
                text: "Na máxima medida permitida por lei, o Inches to Pixel não é responsável por quaisquer perdas ou danos diretos, indiretos, acidentais ou consequentes resultantes da utilização, ou da impossibilidade de utilização, do site ou dos seus resultados. Isto inclui custos de reimpressão, trabalho perdido ou lucros cessantes."
              },
              {
                type: "p",
                text: "Nada nestes termos limita direitos que tenha e que não possam ser limitados ao abrigo da lei que lhe é aplicável."
              }
            ]
          },
          {
            heading: "Privacidade",
            blocks: [
              {
                type: "p",
                text: "A nossa [Política de privacidade](privacy) explica que informações o site trata e de que forma. Ao usar o site, também aceita essa política."
              }
            ]
          },
          {
            heading: "Alterações a estes termos",
            blocks: [
              {
                type: "p",
                text: "Podemos atualizar estes Termos de utilização periodicamente. A data no topo desta página indica quando foram atualizados pela última vez. Se continuar a usar o site depois de uma alteração, aceita os termos atualizados."
              }
            ]
          },
          {
            heading: "Contacte-nos",
            blocks: [
              {
                type: "p",
                text: "Se tiver dúvidas sobre estes Termos de utilização, use o nosso [formulário de contacto](contact) ou envie um email para contact@inchestopixel.com."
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
        h1: "Polegadas para píxeis em software",
        seoTitle: "Polegadas para píxeis em software: guia de conversão e tamanhos",
        description: "Converta polegadas em píxeis com o DPI/PPI que escolher. Veja a fórmula, exemplos práticos e orientações de tamanho para apps de design, documentos, apresentações e folhas de cálculo.",
        answer: "Converta polegadas em píxeis para o seu design, documento ou apresentação multiplicando a medida pela resolução exigida: píxeis = polegadas × PPI. Por exemplo, 1 polegada equivale a 300 píxeis a 300 PPI, ou a 96 píxeis a 96 PPI. O valor certo depende da saída pretendida.",
        sections: [
          {
            heading: "Como converter polegadas em píxeis em software",
            blocks: [
              {
                type: "steps",
                items: [
                  "Identifique a medida em polegadas. Numa imagem retangular, trate a largura e a altura separadamente.",
                  "Escolha os píxeis por polegada exigidos para a saída. Use a especificação da sua gráfica ou a convenção de design para ecrã adequada.",
                  "Multiplique cada medida por essa resolução.",
                  "Use as dimensões em píxeis obtidas ao preparar a imagem e depois verifique as dimensões do ficheiro exportado."
                ]
              },
              {
                type: "note",
                text: "Se o destino já indicar um tamanho em píxeis, use esse tamanho diretamente."
              }
            ]
          },
          {
            heading: "Fórmula e exemplos práticos",
            blocks: [
              {
                type: "math",
                lines: [
                  "Píxeis = polegadas × PPI"
                ],
                large: true
              },
              {
                type: "list",
                items: [
                  "Píxeis: o número de píxeis da imagem ao longo de uma dimensão.",
                  "Polegadas: o comprimento físico pretendido dessa dimensão.",
                  "PPI: píxeis por polegada."
                ]
              },
              {
                type: "p",
                text: "Para a conversão inversa:"
              },
              {
                type: "math",
                lines: [
                  "Polegadas = píxeis ÷ PPI"
                ],
                large: true
              },
              {
                type: "note",
                text: "Também pode ver a fórmula escrita como píxeis = polegadas × DPI. Para dimensionar imagens, isso pressupõe que «DPI» significa píxeis de imagem por polegada. A especificação física de pontos por polegada de uma impressora é uma medida diferente."
              },
              {
                type: "sub",
                heading: "Exemplo: uma imagem de 4 × 6 polegadas a 300 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Para uma imagem com 4 polegadas de largura e 6 de altura:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Largura: 4 × 300 = 1200 píxeis",
                      "Altura: 6 × 300 = 1800 píxeis"
                    ]
                  },
                  {
                    type: "p",
                    text: "O tamanho de imagem necessário é 1200 × 1800 píxeis, expresso como largura × altura. Aqui, 300 PPI é um requisito explícito do projeto, não um valor predefinido universal."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exemplo: uma largura de 2 polegadas em CSS",
                blocks: [
                  {
                    type: "p",
                    text: "O CSS define 1 polegada como 96 píxeis CSS, por isso:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2 × 96 = 192 píxeis CSS"
                    ]
                  },
                  {
                    type: "p",
                    text: "Trata-se de uma relação exata entre unidades CSS. Não garante que o elemento meça 2 polegadas físicas no ecrã, e os píxeis CSS não correspondem necessariamente um a um aos píxeis do dispositivo."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exemplo: uma medida fracionária",
                blocks: [
                  {
                    type: "p",
                    text: "Para uma largura de 2⅜ polegadas a 150 PPI, mantenha o valor decimal completo:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2,375 × 150 = 356,25 píxeis"
                    ]
                  },
                  {
                    type: "p",
                    text: "O resultado matemático é exato, mas uma imagem rasterizada precisa de uma largura em píxeis inteiros. Arredondada ao píxel mais próximo, a largura é de 356 píxeis. Se a especificação exigir atingir ou ultrapassar a largura calculada, arredonde para cima, para 357 píxeis."
                  }
                ]
              },
              {
                type: "note",
                text: "Arredonde apenas o resultado final."
              }
            ]
          },
          {
            heading: "Tabela de referência de polegadas para píxeis",
            blocks: [
              {
                type: "p",
                text: "Cada célula mostra os píxeis de uma dimensão ao PPI indicado. Aplique o cálculo separadamente à largura e à altura. Para comprimentos de 1/8 de polegada a 96 polegadas, consulte a [tabela de conversão de polegadas para píxeis](chart)."
              },
              {
                type: "table",
                caption: "Polegadas para píxeis a 72, 96, 150, 300 e 600 PPI",
                table: softwareTable("pt", { corner: "Polegadas", col: "{ppi} PPI" })
              },
              {
                type: "p",
                text: "São valores aritméticos exatos, não definições recomendadas para todos os projetos. Em CSS, a coluna 96 descreve píxeis CSS e não necessariamente a densidade de píxeis de uma imagem."
              }
            ]
          },
          {
            heading: "Aplicar o resultado no seu software",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop: distinga redimensionar de reamostrar",
                blocks: [
                  {
                    type: "p",
                    text: "No Photoshop, o tamanho físico, a resolução e as dimensões em píxeis estão ligados. Alterar a resolução sem reamostrar muda o tamanho de impressão pretendido e mantém o número de píxeis. A reamostragem altera o número de píxeis. Verifique que operação o seu projeto exige antes de aplicar uma conversão. [Explicação da Adobe sobre tamanho de imagem e reamostragem](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html) (em inglês)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Illustrator e InDesign: separe o tamanho da página da imagem exportada",
                blocks: [
                  {
                    type: "p",
                    text: "Em trabalhos no Illustrator ou no Adobe InDesign, identifique primeiro se o requisito diz respeito a uma página física ou a uma imagem rasterizada. Use a conversão para calcular os píxeis necessários para uma imagem no tamanho de impressão pretendido. Para tamanhos de fotografia e impressão, consulte [polegadas para píxeis para impressão e fotografias](print)."
                  },
                  {
                    type: "p",
                    text: "Ao exportar ilustrações do Illustrator, verifique as opções de resolução do formato escolhido; um tamanho de documento em polegadas não define, por si só, as dimensões rasterizadas finais. [Guia da Adobe sobre exportação no Illustrator](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/export-artwork-from-illustrator.html) (em inglês)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Figma, Canva e Paint: verifique a imagem final",
                blocks: [
                  {
                    type: "p",
                    text: "Numa imagem preparada no Figma, no Canva ou no Microsoft Paint, trate as dimensões calculadas como alvo para o ficheiro rasterizado final. Confirme a largura e a altura depois de guardar ou exportar."
                  },
                  {
                    type: "p",
                    text: "No Figma, verifique a escala e as dimensões de exportação, além das dimensões do design. Fazem parte do processo de exportação descrito na [documentação de exportação do Figma](https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma) (em inglês)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "PowerPoint, Word e Google Slides: use o tamanho de colocação pretendido",
                blocks: [
                  {
                    type: "p",
                    text: "Ao preparar uma imagem para o PowerPoint, o Word ou o Google Slides, calcule a partir do tamanho com que a imagem vai aparecer. Uma imagem que deve ocupar 4 polegadas de uma página impressa precisa de 1200 píxeis de largura a 300 PPI especificados."
                  },
                  {
                    type: "p",
                    text: "Mantenha as dimensões do diapositivo ou da página separadas dos requisitos de exportação da imagem. O Google Slides suporta tamanhos de página personalizados em polegadas, centímetros, pontos ou píxeis, mas essa definição não deve ser tratada como uma regra universal de resolução de exportação. [Ajuda do Google Slides sobre o tamanho da página](https://support.google.com/docs/answer/3447672?co=GENIE.Platform%3DDesktop&hl=en-uk) (em inglês)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Excel e Google Sheets: calcule com uma fórmula",
                blocks: [
                  {
                    type: "p",
                    text: "Se a célula A2 contiver polegadas e B2 o PPI, use esta fórmula no Excel ou no Google Sheets:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=A2*B2"
                    ]
                  },
                  {
                    type: "p",
                    text: "Para arredondar o resultado ao píxel inteiro mais próximo:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=ARRED(A2*B2;0)"
                    ]
                  },
                  {
                    type: "p",
                    text: "Isto calcula dimensões de imagem; não define o tamanho físico de uma célula. Para trabalhos de layout no Excel, verifique separadamente as unidades de medida e a vista. [Ajuda da Microsoft sobre a largura das colunas e a altura das linhas](https://support.microsoft.com/en-gb/excel/change-the-column-width-and-row-height?appver=zxl900&helpid=20926&ns=excel&syslcid=2057&uilcid=2057&version=90) (em inglês)."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Como mudo de polegadas para píxeis no Photoshop?",
            answer: "No Photoshop, abra Imagem > Tamanho da imagem e mude as unidades de largura e altura para Píxeis. O Photoshop calcula as dimensões em píxeis a partir do tamanho e da resolução da imagem:\n\nPíxeis = polegadas × PPI\n\nPor exemplo, uma imagem com 5 polegadas de largura a 300 PPI tem 1500 píxeis de largura. Mudar apenas a unidade de medida não redimensiona a imagem. A opção Reamostrar determina se o redimensionamento pode acrescentar ou remover píxeis."
          },
          {
            question: "Porque é que as dimensões em píxeis exportadas diferem do tamanho da minha prancheta no Illustrator?",
            answer: "O tamanho de uma prancheta em polegadas não determina as dimensões exportadas em píxeis sem uma resolução de exportação. Para uma exportação rasterizada:\n\nPíxeis exportados = polegadas da prancheta × PPI de exportação\n\nPor exemplo, uma prancheta com 4 polegadas de largura exportada a 300 PPI produz uma largura de 1200 píxeis, desde que a exportação use os limites da prancheta. Verifique a resolução e a área exportadas quando o resultado for diferente do seu cálculo."
          },
          {
            question: "Como converto polegadas em píxeis para um frame do Figma?",
            answer: "Primeiro, decida a resolução de saída necessária. Multiplique a largura e a altura pretendidas em polegadas por esse PPI para calcular as dimensões da imagem rasterizada pretendida.\n\nPor exemplo, uma imagem para imprimir com 8,5 polegadas de largura × 11 de altura a 300 PPI precisa de:\n\nLargura: 8,5 × 300 = 2550 píxeis\nAltura: 11 × 300 = 3300 píxeis\n\nVerifique a escala de exportação e as dimensões de saída no Figma para que a imagem final corresponda a esse alvo. Este cálculo define os requisitos da imagem rasterizada; não estabelece automaticamente o tamanho físico da página de um PDF."
          },
          {
            question: "Que tamanho em píxeis preciso para um design do Canva de 8,5 × 11 polegadas a 300 PPI?",
            answer: "Precisa de 2550 × 3300 píxeis, expresso como largura × altura:\n\n8,5 × 300 = 2550 píxeis de largura\n11 × 300 = 3300 píxeis de altura\n\nEstas dimensões cobrem a área final de 8,5 × 11 polegadas. Se a gráfica exigir sangria, considere essa área adicional separadamente e siga as suas especificações. O Canva também aconselha a verificar os requisitos de sangria da sua gráfica."
          },
          {
            question: "Que fórmula converte polegadas em píxeis no Excel?",
            answer: "Se A2 contiver polegadas e B2 o PPI, introduza:\n\n=A2*B2\n\nPor exemplo, 2,5 polegadas a 300 PPI equivalem a 750 píxeis. Para arredondar um resultado fracionário ao píxel inteiro mais próximo, use:\n\n=ARRED(A2*B2;0)\n\nAs duas fórmulas também funcionam no Google Sheets. Faça cálculos separados para a largura e a altura, e arredonde apenas o resultado final."
          }
        ]
      } as HubText,
      // Content: Content/Images Content.docx
      print: {
        nav: "Impressão e foto",
        h1: "Polegadas para píxeis para impressão e fotografias",
        seoTitle: "Calculadora de polegadas para píxeis para impressão e fotografias",
        description: "Converta polegadas em píxeis para impressões fotográficas e pósteres. Calcule as dimensões da imagem com o PPI que escolher, com tamanhos de impressão comuns, exemplos e dicas de recorte.",
        answer: "Para impressão e fotografias, converta polegadas em píxeis multiplicando cada dimensão pela resolução escolhida em píxeis por polegada (PPI). Uma fotografia de 4 × 6 polegadas a 300 PPI precisa de 1200 × 1800 píxeis. As polegadas, por si só, não determinam as dimensões em píxeis: o PPI é que conta.",
        sections: [
          {
            heading: "Como converter o seu tamanho de impressão",
            blocks: [
              {
                type: "steps",
                items: [
                  "Identifique a largura e a altura previstas da imagem em polegadas.",
                  "Escolha um PPI alvo de acordo com os requisitos da sua gráfica.",
                  "Calcule cada dimensão com o mesmo PPI.",
                  "Compare o resultado com as dimensões em píxeis da sua imagem depois de qualquer recorte."
                ]
              },
              {
                type: "note",
                text: "Use o tamanho da área impressa da imagem. Se o seu layout incluir uma margem, essa área pode ser menor do que o papel."
              }
            ]
          },
          {
            heading: "Fórmula de polegadas para píxeis",
            blocks: [
              {
                type: "math",
                lines: [
                  "Largura em píxeis = largura em polegadas × PPI",
                  "Altura em píxeis = altura em polegadas × PPI"
                ],
                large: true
              },
              {
                type: "p",
                text: "A largura e a altura descrevem o tamanho físico da impressão. PPI significa píxeis por polegada; os resultados medem-se em píxeis, abreviados px. Calcule cada lado separadamente, em vez de multiplicar a largura pela altura. Esta relação também permite calcular o tamanho de impressão dividindo os píxeis pelo PPI."
              },
              {
                type: "sub",
                heading: "Exemplo: fotografia de 4 × 6 polegadas a 300 PPI",
                blocks: [
                  {
                    type: "math",
                    lines: [
                      "Largura: 4 × 300 = 1200 px",
                      "Altura: 6 × 300 = 1800 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "As dimensões necessárias são 1200 × 1800 px. Para uma impressão horizontal de 6 × 4 polegadas, inverta-as."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exemplo: fotografia de 8 × 10 polegadas a 240 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Se a sua gráfica aceitar 240 PPI:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Largura: 8 × 240 = 1920 px",
                      "Altura: 10 × 240 = 2400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "O resultado é 1920 × 2400 px. A 300 PPI, o mesmo tamanho de impressão exige 2400 × 3000 px."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exemplo: póster de 24 × 36 polegadas a 150 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Se 150 PPI for adequado à impressora e à distância de visualização:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Largura: 24 × 150 = 3600 px",
                      "Altura: 36 × 150 = 5400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "O resultado é 3600 × 5400 px. Resoluções mais baixas podem funcionar em impressões grandes vistas de mais longe, mas a especificação da gráfica deve orientar a sua escolha."
                  }
                ]
              },
              {
                type: "note",
                text: "Arredondamento: mantenha as medidas completas em polegadas durante o cálculo e arredonde apenas as dimensões finais em píxeis. Por exemplo, 2,333 polegadas × 300 PPI = 699,9 píxeis, ou cerca de 700 px. Se tiver de atingir um PPI mínimo, arredonde os resultados fracionários para cima. O arredondamento para píxeis inteiros pode alterar ligeiramente o tamanho físico exato ou as proporções."
              }
            ]
          },
          {
            heading: "Tamanhos de impressão fotográfica em píxeis",
            blocks: [
              {
                type: "p",
                text: "São cálculos exatos para as dimensões indicadas, sem sangria nem margens. A coluna de 150 PPI serve de comparação e não é uma recomendação para todas as impressões. Para formatos de papel como US Letter e A4, consulte [formatos de papel comuns em píxeis](sizes)."
              },
              {
                type: "table",
                caption: "Tamanhos de impressão fotográfica em píxeis a 150 e 300 PPI",
                table: printTable("pt", { corner: "Tamanho de impressão (polegadas)", cols: ["A 150 PPI (px)", "A 300 PPI (px)"], row: "{w} × {h}" })
              }
            ]
          },
          {
            heading: "Como escolher o PPI para a sua impressão",
            blocks: [
              {
                type: "p",
                text: "300 PPI é um bom ponto de partida para impressões fotográficas detalhadas vistas de perto. Use outro valor quando a sua gráfica o pedir. Um valor mais baixo, como 240 PPI, pode ser adequado para um determinado fluxo de trabalho; não é uma definição universal de «qualidade fotográfica padrão»."
              },
              {
                type: "p",
                text: "Pósteres e faixas de grandes dimensões podem tolerar um PPI mais baixo porque são vistos de mais longe. O tamanho, por si só, não define a resolução certa: um póster com texto pequeno lido de perto tem necessidades diferentes das de um painel visto à distância."
              }
            ]
          },
          {
            heading: "Verifique estes detalhes antes de imprimir",
            blocks: [
              {
                type: "sub",
                heading: "PPI e DPI descrevem coisas diferentes",
                blocks: [
                  {
                    type: "p",
                    text: "O PPI descreve a densidade de píxeis da imagem num determinado tamanho de impressão. O DPI descreve os pontos que uma impressora produz. O DPI anunciado de uma impressora não é o valor a introduzir automaticamente num cálculo de tamanho de imagem. Use o PPI de imagem pedido."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Respeite as proporções da fotografia",
                blocks: [
                  {
                    type: "p",
                    text: "Uma impressão de 4 × 6 tem uma proporção de 2:3; uma de 8 × 10 tem uma proporção de 4:5. A mesma fotografia não consegue preencher as duas formas sem alterações."
                  },
                  {
                    type: "p",
                    text: "Para manter as proporções, recorte a imagem para encaixar ou deixe margens. Esticá-la altera a forma das pessoas e dos objetos. Verifique as dimensões em píxeis que restam depois do recorte."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Acrescente sangria apenas quando for pedida",
                blocks: [
                  {
                    type: "p",
                    text: "A sangria prolonga a arte para lá da linha de corte final, para que pequenos desvios no corte não deixem filetes brancos. Siga a medida exigida pela sua gráfica."
                  },
                  {
                    type: "p",
                    text: "Por exemplo, se uma gráfica pedir 0,125 polegadas de sangria em cada lado de um design de 4 × 6 polegadas:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Largura total: 4 + 0,125 + 0,125 = 4,25 polegadas",
                      "Altura total: 6 + 0,125 + 0,125 = 6,25 polegadas",
                      "A 300 PPI: 1275 × 1875 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "O tamanho final depois do corte continua a ser de 4 × 6 polegadas."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Verifique os píxeis que tem realmente",
                blocks: [
                  {
                    type: "p",
                    text: "Aumentar as dimensões em píxeis por reamostragem não recupera automaticamente o detalhe fotográfico em falta. Alterar apenas a definição de PPI sem reamostrar mantém o número de píxeis."
                  },
                  {
                    type: "p",
                    text: "Verifique a resolução efetiva no tamanho de impressão final:"
                  },
                  {
                    type: "math",
                    lines: [
                      "PPI efetivo = dimensão em píxeis ÷ dimensão impressa em polegadas"
                    ]
                  },
                  {
                    type: "p",
                    text: "Uma imagem de 2400 × 3000 px impressa a 8 × 10 polegadas tem 300 PPI nos dois lados. Verifique as duas dimensões depois do recorte e confirme que o layout de impressão usa o tamanho previsto."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Posso imprimir uma imagem marcada com 72 PPI?",
            answer: "Sim. A indicação, por si só, não diz se a imagem tem píxeis suficientes. Por exemplo, uma imagem de 1200 × 1800 px oferece 300 PPI quando impressa a 4 × 6 polegadas, independentemente de uma definição anterior de 72 PPI. São as dimensões reais em píxeis e o tamanho final de impressão que determinam o PPI efetivo."
          },
          {
            question: "Atingir os píxeis pretendidos garante uma fotografia nítida?",
            answer: "Não. O cálculo define a densidade de píxeis no tamanho escolhido. Uma fotografia já desfocada, muito comprimida ou mal focada pode continuar a ter mau aspeto, mesmo que as suas dimensões em píxeis atinjam o objetivo. Analise a imagem original, além das suas dimensões."
          },
          {
            question: "Alterar o DPI altera o número de píxeis de uma imagem?",
            answer: "Não. O DPI apenas define quantos píxeis são impressos por polegada, por isso altera o tamanho impresso. As dimensões em píxeis da imagem mantêm-se, a menos que a reamostre."
          },
          {
            question: "Que PPI devo usar para imprimir?",
            answer: "300 PPI é um bom ponto de partida para impressões detalhadas vistas de perto. No entanto, a resolução correta depende do tamanho de impressão, da distância de visualização, da qualidade da imagem e das especificações do serviço de impressão. O PPI descreve a densidade de píxeis da imagem, enquanto o DPI descreve a resolução de pontos da impressora."
          }
        ]
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Tamanhos",
        crumb: "Tamanhos comuns",
        h1: "Tamanhos comuns em píxeis",
        seoTitle: "Tamanhos comuns em píxeis a 72, 96, 150 e 300 PPI",
        description:
          "Formatos A4, Carta (US Letter), Tabloide e Meia carta em píxeis a 72, 96, 150 e 300 PPI, com fórmulas de conversão e dicas para preparar a impressão.",
        answer:
          "A 300 PPI, o formato Carta tem 2550 × 3300 píxeis e o A4 tem 2480 × 3508 píxeis. Use a tabela abaixo para encontrar as dimensões em píxeis dos formatos de papel mais comuns, ou calcule um tamanho personalizado a partir da largura, da altura e da resolução.",
        sections: [
          {
            heading: "Formatos de papel comuns em píxeis",
            blocks: [
              {
                type: "p",
                text: "Todas as dimensões são largura × altura na orientação vertical. PPI significa píxeis por polegada; as ferramentas de conversão chamam muitas vezes DPI a esta definição.",
              },
              {
                type: "table",
                caption: "Formatos de papel comuns em píxeis a 72, 96, 150 e 300 PPI",
                table: paperTable("pt", {
                  corner: "Formato de papel",
                  inches: "Polegadas",
                  names: ["Carta (EUA)", "A4", "Tabloide", "Meia carta", "Personalizado"],
                }),
              },
              {
                type: "p",
                text: "*O A4 mede exatamente 210 × 297 mm. As medidas em polegadas são aproximadas. Os valores em píxeis da tabela usam as medidas em milímetros e são arredondados ao píxel inteiro mais próximo.",
              },
            ],
          },
          {
            heading: "Como converter polegadas em píxeis",
            blocks: [
              { type: "p", text: "Multiplique cada dimensão em polegadas pela resolução de imagem necessária:" },
              {
                type: "math",
                lines: ["Largura em píxeis = largura em polegadas × PPI", "Altura em píxeis = altura em polegadas × PPI"],
              },
              {
                type: "p",
                text: "Para uma página de 8,5 × 11 polegadas a 300 PPI: 8,5 × 300 = 2550 píxeis de largura e 11 × 300 = 3300 píxeis de altura. Para medidas em milímetros, use píxeis = milímetros ÷ 25,4 × PPI.",
              },
            ],
          },
          {
            heading: "Que resolução deve usar?",
            blocks: [
              {
                type: "p",
                text: "Para muitas impressões de alta qualidade, 300 PPI é um bom ponto de partida. Siga as especificações da sua gráfica; impressões grandes vistas à distância podem precisar de menos resolução. Para escolher a resolução das suas impressões, consulte [como escolher o PPI para impressões fotográficas](print).",
              },
              {
                type: "p",
                text: "Para sites e gráficos digitais, escolha dimensões em píxeis adequadas ao ecrã ou à plataforma pretendidos. O CSS define 1 polegada como 96 píxeis CSS, mas isso não significa que todos os ecrãs tenham 96 píxeis físicos por polegada. Nem 72 nem 96 PPI são um requisito universal para imagens web. Para imagens em aplicações de design e escritório, consulte [polegadas para píxeis em software](software).",
              },
            ],
          },
          {
            heading: "Escolher as dimensões de papel certas",
            blocks: [
              {
                type: "sub",
                heading: "Carta (EUA) e 8 × 11 polegadas",
                blocks: [
                  {
                    type: "p",
                    text: "O formato Carta mede 8,5 × 11 polegadas. Uma página real de 8 × 11 polegadas é mais estreita e precisa de 2400 × 3300 píxeis a 300 PPI. Confirme o tamanho de papel pretendido antes de criar o ficheiro.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Papel A4",
                blocks: [
                  {
                    type: "p",
                    text: "O A4 mede 210 × 297 mm e é mais estreito e mais alto do que o Carta. Calcule a partir dos milímetros para evitar erros de arredondamento: 210 ÷ 25,4 × 300 arredonda para 2480 píxeis. Multiplicar a largura arredondada de 8,27 polegadas por 300 dá, em vez disso, 2481 píxeis.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloide e Meia carta",
                blocks: [
                  {
                    type: "p",
                    text: "O Tabloide mede 11 × 17 polegadas e tem o dobro da área do Carta. A Meia carta mede 5,5 × 8,5 polegadas e tem metade da área. Use a tabela para escolher a resolução do seu layout.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "DPI e PPI são a mesma coisa?",
            answer:
              "Não. O PPI descreve os píxeis de imagem por polegada, enquanto o DPI descreve os pontos que uma impressora consegue produzir por polegada. Para converter polegadas em píxeis, use o PPI de imagem pretendido, mesmo que a ferramenta chame DPI a esse campo.",
          },
          {
            question: "Como calculo as dimensões na horizontal?",
            answer:
              "Troque a largura e a altura. A 300 PPI, o Carta na horizontal tem 3300 × 2550 píxeis e o Tabloide na horizontal tem 5100 × 3300 píxeis.",
          },
          {
            question: "Que DPI devo usar para ecrãs e para a web?",
            answer:
              "Use 96 DPI para trabalho web e CSS, porque o CSS define 96 px por polegada. Algumas ferramentas de design e programas mais antigos usam 72 DPI como padrão.",
          },
          {
            question: "Qual é o tamanho em píxeis de uma página US Letter a 300 PPI?",
            answer:
              "O US Letter mede 8,5 × 11 polegadas, o que dá 2550 × 3300 px a 300 PPI.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("pt", {
        nav: "Tabela",
        crumb: "Tabela de conversão",
        h1: "Tabela de conversão de polegadas para píxeis",
        seoTitle: "Tabela de polegadas para píxeis (72, 96, 150, 300 DPI)",
        description:
          "Tabela de polegadas para píxeis de 1/8 de polegada a 96 polegadas a 72, 96, 150 e 300 DPI, com conversões comuns e a fórmula Píxeis = Polegadas × DPI.",
        answer: "Fórmula: Píxeis = Polegadas × DPI",
        intro:
          "Esta tabela converte comprimentos de 1/8 de polegada a 96 polegadas em píxeis a 72, 96, 150 e 300 DPI. Aqui, DPI significa a resolução da imagem em píxeis por polegada. Encontre o seu comprimento na primeira coluna e leia o valor na coluna da sua resolução, ou use o conversor abaixo para qualquer outro valor. Para formatos de papel completos como US Letter e A4, consulte [formatos de papel comuns em píxeis](sizes).",
        chart: {
          heading: "Polegadas para píxeis a 72, 96, 150 e 300 DPI",
          caption: "Tabela de conversão de polegadas para píxeis a 72, 96, 150 e 300 DPI",
          corner: "Polegadas",
          col: "{dpi} DPI (px)",
          eighth: "1/8 ({v})",
        },
        common: {
          heading: "Conversões comuns de polegadas para píxeis",
          items: ["1/8 de polegada", "1 polegada", "2 polegadas", "2,5 polegadas", "3 polegadas", "4 polegadas", "6 polegadas", "8,5 polegadas", "11 polegadas"],
          body: "{label}: {px72} px a 72 DPI, {px96} px a 96 DPI, {px150} px a 150 DPI e {px300} px a 300 DPI.",
        },
        faq: [
          {
            question: "Quantos píxeis tem uma polegada?",
            answer:
              "Depende do DPI. Uma polegada corresponde a 72 px a 72 DPI, 96 px a 96 DPI, 150 px a 150 DPI e 300 px a 300 DPI.",
          },
          {
            question: "Como converto polegadas em píxeis?",
            answer:
              "Multiplique o número de polegadas pelo DPI. Por exemplo, {#8.5} polegadas a 300 DPI dão {#8.5} × 300 = {#2550} px.",
          },
          {
            question: "Como converto píxeis em polegadas?",
            answer:
              "Divida o número de píxeis pelo DPI. Por exemplo, {#1200} px a 300 DPI dão {#1200} ÷ 300 = 4 polegadas.",
          },
          {
            question: "Porque é que alguns resultados têm casas decimais?",
            answer:
              "Algumas conversões não dão números inteiros, como 1/8 de polegada a 150 DPI, que dá {#18.75} px. Os píxeis são unidades inteiras, por isso o resultado costuma ser arredondado ao píxel mais próximo (19 px).",
          },
        ],
      }),
    },
  },
};
