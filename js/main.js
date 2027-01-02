/**
 * ============================================================================
 * FAATE - Main Renderer & Interactions (Vanilla JS, zero dependencies)
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.SITE_DATA || {};
  const LANG_STORAGE_KEY = "faate_lang";

  let currentLang = (function () {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === "pt" ? "pt" : "en";
    } catch (_) {
      return "en";
    }
  })();

  const PT_MAP = {
    // Profile & Navigation
    "Brazil": "Brasil",
    "Back": "Voltar",
    "Setup & Peripherals": "Setup & Periféricos",
    "Gear, PC specs & in-game settings": "Periféricos, specs do PC e configurações",
    "Vibrance, Gamma & DDC/CI utility app": "Aplicativo de Vibrance, Gama e DDC/CI",
    "Updates & thoughts": "Atualizações e posts",

    // Tabs & Section Titles
    "Peripherals": "Periféricos",
    "PC Specs": "Specs do PC",
    "Settings": "Configurações",

    // Peripheral Categories
    "Keyboard": "Teclado",
    "Microphone": "Microfone",
    "Audio interface": "Interface de áudio",

    // PC Specs Categories & Details
    "CPU": "Processador",
    "GPU": "Placa de vídeo",
    "Motherboard": "Placa-mãe",
    "RAM": "Memória RAM",
    "Storage": "Armazenamento",
    "PSU": "Fonte",
    "Cooling": "Cooler",
    "Case": "Gabinete",
    "Fans": "Ventoinhas",
    "8 Cores / 16 Threads": "8 Núcleos / 16 Threads",
    "Case Fans": "Ventoinhas",

    // Settings
    "Config": "Config",
    "Graphics": "Gráficos",
    "Display & Video": "Tela & Vídeo",
    "Sensitivity": "Sensibilidade",
    "Scoped sensitivity": "Sensibilidade na mira",
    "2000 (with Motion Sync)": "2000 (com Motion Sync)",
    "Resolution": "Resolução",
    "320 Hz Native": "320 Hz Nativo",
    "Vibrance / Gamma": "Vibrance / Gama",
    "NVIDIA Reflex": "NVIDIA Reflex",
    "Multithreaded rendering": "Renderização multithread",
    "Enemy highlight color": "Cor de destaque dos inimigos",
    "Yellow (Deuteranopia)": "Amarelo (Deuteranopia)",
    "Anti-aliasing": "Anti-aliasing",
    "ON + Boost": "Ligado + Boost",
    "ON": "Ligado",
    "Copy": "Copiar",
    "Copied": "Copiado",

    // Mousepads UI
    "Mousepads": "Mousepads",
    "All": "Todos",
    "Tier": "Tier",
    "Profile": "Perfil",
    "Speed": "Velocidade",
    "Initial Speed": "Velocidade Inicial",
    "Dynamic Speed": "Velocidade Dinâmica",
    "Initial Friction": "Fricção Inicial",
    "Stopping Power": "Poder de Parada",
    "Dynamic Speed / Stopping Power": "Velocidade Dinâmica / Poder de Parada",
    "View review": "Ver análise",
    "Hide review": "Ocultar",
    "Overview": "Introdução",
    "Stitching & Base": "Costura e base",
    "Learn more →": "Saiba mais →",
    "Recommended Buying Options": "Opções de compra recomendada",
    "Recommended": "Recomendado",
    "Conclusion": "Conclusão",
    "No mousepads match this filter.": "Nenhum mousepad encontrado para este filtro.",
    "Reset filters": "Limpar filtros",
    "Tierlist": "Tierlist",
    "Guide": "Guia",
    "Understand the terms →": "Entenda os termos →",
    "Enlarge image": "Ampliar imagem",
    "Close preview": "Fechar visualização",
    "Category": "Categoria",
    "Surface": "Superfície",
    "Texture": "Textura",
    "Balance": "Balanceado",
    "Sort": "Ordenar",
    "Tier": "Tier",
    "Speed": "Velocidade",
    "Stopping power": "Poder de parada",
    "Consistency": "Consistência",
    "Review soon": "Análise em breve",
    "Superfície lenta": "Superfície lenta",
    "Avg. Speed": "Vel. média"
  };

  function tr(text) {
    if (!text || currentLang !== "pt") return text;
    return Object.prototype.hasOwnProperty.call(PT_MAP, text) ? PT_MAP[text] : text;
  }

  function initLangToggle(onLangChange) {
    const toggle = document.getElementById("lang-toggle");
    if (!toggle) return;
    const buttons = Array.prototype.slice.call(toggle.querySelectorAll(".lang-btn"));

    function syncButtons() {
      document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";
      buttons.forEach(function (btn) {
        const active = btn.dataset.lang === currentLang;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextLang = btn.dataset.lang === "pt" ? "pt" : "en";
        if (nextLang === currentLang) return;
        currentLang = nextLang;
        try {
          window.localStorage.setItem(LANG_STORAGE_KEY, currentLang);
        } catch (_) {
          // Ignore storage restrictions
        }
        syncButtons();
        onLangChange();
      });
    });

    syncButtons();
  }

  // --------------------------------------------------------------------------
  // Minimalist Monochromatic Inline SVG Icon Set
  // --------------------------------------------------------------------------
  const ICONS = {
    // Social & Brand Icons
    youtube:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.57V8.43L15.82 12 9.6 15.57Z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    discord:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.26a18.27 18.27 0 0 0-5.48 0 12.64 12.64 0 0 0-.62-1.26.08.08 0 0 0-.08-.04c-1.7.29-3.34.81-4.89 1.52a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.24.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .09.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z"/></svg>',
    twitch:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.27 2 2 5.95v13.9h5.05V22h2.85l2.27-2.15h3.55L22 13.73V2H4.27Zm15.79 10.95-3.44 3.31h-4.74l-2.27 2.16v-2.16H5.77V3.84h14.29v9.11Zm-3.44-6.03h1.94v5.16h-1.94V6.92Zm-5.16 0h1.94v5.16h-1.94V6.92Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.35" cy="6.65" r="0.9" fill="currentColor" stroke="none"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26L22.82 21.75h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 6 8.5 6.5L20.5 6"/></svg>',

    // UI & Link Icons
    setup:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="3.5" width="19" height="12.5" rx="2"/><path d="M8.5 20.5h7M12 16v4.5"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19Z"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.36 0l2.83-2.83a4.5 4.5 0 0 0-6.36-6.36L11.2 6.44"/><path d="M14 10a4.5 4.5 0 0 0-6.36 0L4.81 12.83a4.5 4.5 0 1 0 6.36 6.36l1.62-1.62"/></svg>',
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 6.1 6.65.82-4.9 4.58 1.28 6.58L12 17.34l-5.88 3.24 1.28-6.58-4.9-4.58 6.65-.82L12 2.5Z"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowUpRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>',
    chevronDown:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    zoomIn:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',

    // Peripheral Placeholder Icons
    mouse:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="5.5"/><path d="M12 6.5v3.5"/></svg>',
    keyboard:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h1M9.5 10h1M13 10h1M16.5 10h1M6.5 14h11"/></svg>',
    monitor:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="3.5" width="19" height="13" rx="2"/><path d="M8.5 20.5h7M12 16.5v4"/></svg>',
    mousepad:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M6 15.5h4.5"/></svg>',
    iem:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 13a7.5 7.5 0 0 1 15 0"/><rect x="3.5" y="13" width="4" height="6.5" rx="2"/><rect x="16.5" y="13" width="4" height="6.5" rx="2"/></svg>',
    headset:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 13a7.5 7.5 0 0 1 15 0"/><rect x="3.5" y="13" width="4" height="6.5" rx="2"/><rect x="16.5" y="13" width="4" height="6.5" rx="2"/><path d="M18.5 19.5v.5a2 2 0 0 1-2 2H13"/></svg>',
    microphone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M8.5 21.5h7"/></svg>',
    audio:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="7.5" cy="12" r="1.8"/><circle cx="12.5" cy="12" r="1.8"/><path d="M17.5 10.5v3"/></svg>',
    webcam:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="10" r="6"/><circle cx="12" cy="10" r="2.2"/><path d="M7.5 20.5h9M12 16v4.5"/></svg>',
    chair:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5h10v8H7zM5 12.5h14v3H5zM12 15.5V20M8 20h8"/></svg>',
    gear:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>',

    // PC Specs Icons
    cpu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/><path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/></svg>',
    gpu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="9" cy="12" r="2.7"/><circle cx="16.5" cy="12" r="2"/><path d="M6 17.5v2.5M10 17.5v2.5"/></svg>',
    motherboard:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/><rect x="7" y="7" width="5" height="5" rx="1"/><path d="M15.5 7v5M15.5 15.5h2M7 16h5.5"/></svg>',
    ram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="7.5" width="19" height="8.5" rx="1.5"/><path d="M6.5 10.5v2.5M10 10.5v2.5M13.5 10.5v2.5M17 10.5v2.5M5.5 16v2.5M9.5 16v2.5M14.5 16v2.5M18.5 16v2.5"/></svg>',
    storage:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 14.5h17"/><circle cx="16.5" cy="17" r="0.8" fill="currentColor" stroke="none"/></svg>',
    psu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2.5 5.5 13h6l-.5 8.5L18.5 11h-6L13 2.5Z"/></svg>',
    cooling:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 10V5.5M13.8 13l3.9 2.2M10.2 13l-3.9 2.2"/></svg>',
    case:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M9 6.5h6M9 17.5h6"/></svg>',
    os:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="1"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="1"/><rect x="13" y="13" width="7.5" height="7.5" rx="1"/></svg>',

    // Game Icons (monochrome)
    valorant:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.5 4.2a.4.4 0 0 1 .7-.27l10.23 12.22a.4.4 0 0 1-.31.65H8.56a.8.8 0 0 1-.62-.3L2.6 10.1a.8.8 0 0 1-.18-.5V4.2Zm19 0a.4.4 0 0 0-.7-.27l-5.73 6.84a.4.4 0 0 0 .31.66h4.14a.8.8 0 0 0 .62-.3l1.18-1.41a.8.8 0 0 0 .18-.5V4.2Z"/></svg>'
  };

  function getIcon(name, fallback = "gear") {
    return ICONS[name] || ICONS[fallback] || ICONS.gear;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  /**
   * Probes an image path in memory before mounting the <img> element so
   * missing assets in `assets/` never display a broken-image icon.
   */
  function loadOptionalImage(src, alt, className, onSuccess) {
    if (!src || typeof src !== "string" || !src.trim()) return;
    const probe = new Image();
    probe.onload = function () {
      const img = document.createElement("img");
      img.src = src;
      img.alt = alt || "";
      img.decoding = "async";
      if (className) img.className = className;
      onSuccess(img);
    };
    probe.src = src;
  }

  // --------------------------------------------------------------------------
  // Shared Renderers
  // --------------------------------------------------------------------------

  function renderAvatar(container, profile) {
    if (!container) return;
    container.innerHTML = "";

    const fallback = el("div", "avatar-fallback");
    fallback.innerHTML = getIcon("star");
    fallback.setAttribute("aria-label", profile.displayName || "Profile");
    container.appendChild(fallback);

    loadOptionalImage(profile.avatar, profile.displayName || "Avatar", "", function (img) {
      container.innerHTML = "";
      container.appendChild(img);
    });
  }

  function renderBrandTitle(element, profile) {
    if (!element) return;
    element.innerHTML = "";
    if (profile.prefixSymbol) {
      const symbol = el("span", "brand-symbol", profile.prefixSymbol);
      symbol.setAttribute("aria-hidden", "true");
      element.appendChild(symbol);
    }
    element.appendChild(document.createTextNode(profile.displayName || "FAATE"));
  }

  function renderLocation(element, profile) {
    if (!element) return;
    if (!profile.location) {
      element.hidden = true;
      return;
    }
    element.hidden = false;
    element.innerHTML = getIcon("pin");
    element.appendChild(el("span", "", tr(profile.location)));
  }

  function renderBio(element, profile) {
    if (!element) return;
    if (!profile.bio) {
      element.hidden = true;
      return;
    }
    element.hidden = false;
    element.textContent = profile.bio;
  }

  function renderSocials(container, socials, options) {
    if (!container) return;
    const showLabels = Boolean(options && options.showLabels);
    container.innerHTML = "";
    (socials || []).forEach(function (item) {
      if (!item) return;

      function setButtonContent(target, iconKey, labelText) {
        target.innerHTML = getIcon(iconKey, "link");
        if (showLabels && labelText) {
          target.appendChild(el("span", "social-link__label", labelText));
        }
      }

      if (item.copyText) {
        const btn = el("button", "social-link social-link--copy");
        btn.type = "button";
        btn.setAttribute("aria-label", (item.label || item.icon) + " (" + item.copyText + ")");
        btn.title = tr("Copy") + " " + item.copyText;
        setButtonContent(btn, item.icon, item.label || item.icon);

        let resetTimer = null;
        btn.addEventListener("click", function () {
          copyToClipboard(item.copyText, function () {
            btn.classList.add("is-copied");
            btn.dataset.copiedLabel = tr("Copied") + ": " + item.copyText;
            setButtonContent(btn, "check", tr("Copied"));
            if (resetTimer) window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(function () {
              btn.classList.remove("is-copied");
              btn.removeAttribute("data-copied-label");
              setButtonContent(btn, item.icon, item.label || item.icon);
            }, 1600);
          });
        });

        container.appendChild(btn);
        return;
      }

      if (!item.url) return;
      const a = el("a", "social-link");
      a.href = item.url;
      a.setAttribute("aria-label", item.label || item.icon);
      a.title = item.label || item.icon;
      if (!item.url.startsWith("mailto:")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      setButtonContent(a, item.icon, item.label || item.icon);
      container.appendChild(a);
    });
  }

  function renderFooter(profile) {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    if (!profile.footerText) {
      footer.textContent = "";
      footer.hidden = true;
      return;
    }
    footer.hidden = false;
    const year = new Date().getFullYear();
    footer.textContent = "© " + year + " " + profile.footerText;
  }

  // --------------------------------------------------------------------------
  // Page 1: index.html (Linktree)
  // --------------------------------------------------------------------------

  function renderLinksList() {
    const list = document.getElementById("links-list");
    if (!list) return;
    list.innerHTML = "";

    (DATA.links || []).forEach(function (item, idx) {
      if (!item || !item.url) return;
      const isExternal = item.external !== false && /^https?:\/\//i.test(item.url);

      const cardClasses = ["bento-card"];
      if (item.wide) cardClasses.push("bento-card--wide");
      if (item.noFade) cardClasses.push("bento-card--no-fade");
      if (item.fit === "contain") cardClasses.push("bento-card--contain");
      if (item.fit === "backdrop") cardClasses.push("bento-card--backdrop");

      const card = el("a", cardClasses.join(" "));
      card.style.setProperty("--card-index", String(idx));
      card.href = item.url;
      if (isExternal) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }

      card.addEventListener("pointermove", function (e) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - rect.left + "px");
        card.style.setProperty("--my", e.clientY - rect.top + "px");
      });

      const fallback = el("span", "bento-card__fallback");
      fallback.innerHTML = getIcon(item.icon, "link");
      card.appendChild(fallback);

      if (item.bgImage) {
        loadOptionalImage(item.bgImage, item.title, "bento-card__img", function (img) {
          if (item.fit === "backdrop") {
            const backdrop = img.cloneNode(false);
            backdrop.className = "bento-card__backdrop";
            backdrop.alt = "";
            backdrop.setAttribute("aria-hidden", "true");
            img.className = "bento-card__icon-img";
            card.insertBefore(backdrop, fallback);
            card.insertBefore(img, fallback);
          } else {
            card.insertBefore(img, fallback);
          }
          fallback.hidden = true;
        });
      }

      const footer = el("span", "bento-card__footer");
      footer.appendChild(el("span", "bento-card__title", tr(item.title)));

      const arrow = el("span", "bento-card__arrow");
      arrow.innerHTML = isExternal ? getIcon("arrowUpRight") : getIcon("arrowRight");
      footer.appendChild(arrow);

      card.appendChild(footer);
      list.appendChild(card);
    });
  }

  function initLinksPage() {
    const profile = DATA.profile || {};

    function renderAll() {
      const displayName = profile.displayName || "Faate";
      document.title = displayName + " - Portfolio";
      renderAvatar(document.getElementById("profile-avatar"), profile);
      const titleEl = document.getElementById("profile-title");
      renderBrandTitle(titleEl, profile);
      if (titleEl) {
        const sep = el("span", "brand-tag", " - Portfolio");
        titleEl.appendChild(sep);
      }
      renderLocation(document.getElementById("profile-location"), profile);
      renderBio(document.getElementById("profile-bio"), profile);
      renderSocials(document.getElementById("profile-socials"), DATA.socials, { showLabels: true });
      renderFooter(profile);
      renderLinksList();
    }

    initLangToggle(renderAll);
    renderAll();
  }

  // --------------------------------------------------------------------------
  // Page 2: setup.html (Konect.gg-inspired Monochromatic Setup)
  // --------------------------------------------------------------------------

  function inferPeripheralIcon(item) {
    if (item.icon && ICONS[item.icon]) return item.icon;
    const cat = (item.category || "").toLowerCase();
    if (cat.includes("mousepad") || cat.includes("pad")) return "mousepad";
    if (cat.includes("mouse")) return "mouse";
    if (cat.includes("keyboard") || cat.includes("teclado")) return "keyboard";
    if (cat.includes("monitor") || cat.includes("display")) return "monitor";
    if (cat.includes("iem") || cat.includes("ear")) return "iem";
    if (cat.includes("headset") || cat.includes("headphone")) return "headset";
    if (cat.includes("mic")) return "microphone";
    if (cat.includes("audio") || cat.includes("dac") || cat.includes("amp") || cat.includes("interface")) return "audio";
    if (cat.includes("cam")) return "webcam";
    if (cat.includes("chair")) return "chair";
    return "gear";
  }

  function renderHardwareGrid(gridId, countId, items, labels, resolveIcon, defaultCategory) {
    const grid = document.getElementById(gridId);
    const count = document.getElementById(countId);
    if (!grid) return;
    grid.innerHTML = "";

    const list = items || [];
    if (count) {
      const unitSet = currentLang === "pt" ? labels.pt : labels.en;
      count.textContent = list.length + (list.length === 1 ? unitSet[0] : unitSet[1]);
    }

    list.forEach(function (item) {
      const hasUrl = Boolean(item.url && item.url.trim());
      const card = el(
        hasUrl ? "a" : "article",
        "peripheral-card" + (hasUrl ? " peripheral-card--clickable" : "")
      );

      if (hasUrl) {
        card.href = item.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }

      const media = el("div", "peripheral-card__media");
      const placeholder = el("div", "peripheral-card__placeholder");
      placeholder.innerHTML = getIcon(resolveIcon(item), "gear");
      media.appendChild(placeholder);

      if (hasUrl) {
        const ext = el("span", "peripheral-card__ext");
        ext.innerHTML = getIcon("arrowUpRight");
        media.appendChild(ext);
      }

      loadOptionalImage(item.image, item.name, "peripheral-card__img", function (img) {
        if (placeholder.parentNode === media) {
          media.replaceChild(img, placeholder);
        }
      });

      const info = el("div", "peripheral-card__info");
      info.appendChild(el("span", "peripheral-card__category", tr(item.category || defaultCategory)));
      info.appendChild(el("h3", "peripheral-card__name", item.name || ""));
      if (item.detail) {
        info.appendChild(el("span", "peripheral-card__detail", tr(item.detail)));
      }

      card.appendChild(media);
      card.appendChild(info);
      grid.appendChild(card);
    });
  }

  function renderPeripherals() {
    renderHardwareGrid(
      "peripherals-grid",
      "peripherals-count",
      DATA.peripherals,
      { pt: [" item", " itens"], en: [" item", " items"] },
      function (item) { return inferPeripheralIcon(item); },
      "GEAR"
    );
  }

  function renderPcSpecs() {
    renderHardwareGrid(
      "specs-grid",
      "specs-count",
      DATA.pcSpecs,
      { pt: [" componente", " componentes"], en: [" component", " components"] },
      function (item) { return item.icon || "cpu"; },
      "SPEC"
    );
  }

  function copyToClipboard(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(function () {
        fallbackCopy(text, onDone);
      });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (_) {
      // Ignore clipboard failure silently
    }
    document.body.removeChild(area);
  }

  let activeSettingsGameId = null;
  let activeSettingsSubtabId = null;

  function renderSettings() {
    const gamesNav = document.getElementById("settings-games-nav");
    const subtabsNav = document.getElementById("settings-subtabs");
    const container = document.getElementById("settings-groups");
    if (!container) return;

    const games = DATA.settingsGames || [];
    if (!games.length) {
      container.innerHTML = "";
      return;
    }

    const activeGame =
      games.find(function (g) {
        return g.id === activeSettingsGameId;
      }) || games[0];
    activeSettingsGameId = activeGame.id;

    if (!activeSettingsSubtabId && activeGame.tabs && activeGame.tabs.length) {
      activeSettingsSubtabId = activeGame.tabs[0].id;
    }

    function renderActiveGroups(game, subtab) {
      container.innerHTML = "";
      const groups = subtab ? subtab.groups || [] : game.groups || [];

      groups.forEach(function (group) {
        const panel = el("section", "settings-panel");

        const header = el("div", "settings-panel__header");
        if (group.icon) {
          const icon = el("span", "settings-panel__icon");
          icon.innerHTML = getIcon(group.icon, "gear");
          header.appendChild(icon);
        }
        header.appendChild(el("h3", "settings-panel__title", tr(group.group || "SETTINGS")));
        panel.appendChild(header);

        const cols = group.columns || (group.wide ? 1 : 2);
        const grid = el("div", "settings-grid settings-grid--cols-" + cols);

        (group.items || []).forEach(function (item) {
          const cell = el("div", "setting-item");
          const top = el("div", "setting-item__top");
          top.appendChild(el("span", "setting-item__label", tr(item.label || "")));

          if (item.copyable && item.value) {
            const btn = el("button", "copy-btn");
            btn.type = "button";
            btn.innerHTML = getIcon("copy") + "<span>" + tr("Copy") + "</span>";
            btn.addEventListener("click", function () {
              copyToClipboard(item.value, function () {
                btn.classList.add("is-copied");
                btn.innerHTML = getIcon("check") + "<span>" + tr("Copied") + "</span>";
                window.setTimeout(function () {
                  btn.classList.remove("is-copied");
                  btn.innerHTML = getIcon("copy") + "<span>" + tr("Copy") + "</span>";
                }, 1600);
              });
            });
            top.appendChild(btn);
          }

          let valueEl;
          if (item.url) {
            valueEl = el("a", "setting-item__value setting-item__link");
            valueEl.href = item.url;
            valueEl.target = "_blank";
            valueEl.rel = "noopener noreferrer";
            valueEl.appendChild(el("span", "", tr(item.value || "")));
            const arrow = el("span", "setting-item__link-icon");
            arrow.innerHTML = getIcon("arrowUpRight");
            valueEl.appendChild(arrow);
          } else {
            valueEl = el(
              "div",
              "setting-item__value" + (item.copyable ? " setting-item__value--mono" : ""),
              tr(item.value || "")
            );
          }

          cell.appendChild(top);
          cell.appendChild(valueEl);

          if (item.note) {
            cell.appendChild(el("span", "setting-item__note", tr(item.note)));
          }

          grid.appendChild(cell);
        });

        panel.appendChild(grid);
        container.appendChild(panel);
      });
    }

    function renderSubtabs(game) {
      if (!subtabsNav) return;
      subtabsNav.innerHTML = "";
      const tabs = game.tabs || [];
      if (!tabs.length) {
        subtabsNav.hidden = true;
        renderActiveGroups(game, null);
        return;
      }

      subtabsNav.hidden = false;
      const currentTab =
        tabs.find(function (t) {
          return t.id === activeSettingsSubtabId;
        }) || tabs[0];
      activeSettingsSubtabId = currentTab.id;

      tabs.forEach(function (tab) {
        const btn = el("button", "subtab-btn", tr(tab.label || tab.id));
        btn.type = "button";
        btn.setAttribute("role", "tab");
        const selected = tab.id === activeSettingsSubtabId;
        btn.setAttribute("aria-selected", selected ? "true" : "false");
        btn.classList.toggle("is-active", selected);
        btn.addEventListener("click", function () {
          activeSettingsSubtabId = tab.id;
          renderSubtabs(game);
        });
        subtabsNav.appendChild(btn);
      });

      renderActiveGroups(game, currentTab);
    }

    function renderGamesNav() {
      if (!gamesNav) return;
      gamesNav.innerHTML = "";

      games.forEach(function (game) {
        const btn = el("button", "game-tab-btn");
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.title = game.name || game.id;
        btn.setAttribute("aria-label", game.name || game.id);
        const selected = game.id === activeSettingsGameId;
        btn.setAttribute("aria-selected", selected ? "true" : "false");
        btn.classList.toggle("is-active", selected);
        btn.innerHTML = getIcon(game.icon, "gear");
        btn.addEventListener("click", function () {
          activeSettingsGameId = game.id;
          activeSettingsSubtabId = game.tabs && game.tabs.length ? game.tabs[0].id : null;
          renderGamesNav();
          renderSubtabs(game);
        });
        gamesNav.appendChild(btn);
      });
    }

    renderGamesNav();
    renderSubtabs(activeGame);
  }

  let activeTierSort = null; // null | "desc" (S+ -> A) | "asc" (A -> S+)
  let activeSpeedSort = null; // null | "desc" (Fastest -> Slowest) | "asc" (Slowest -> Fastest)
  const expandedMousepads = new Set();
  let activateMousepadTabFn = null;

  function openGuideBasesSection() {
    if (typeof activateMousepadTabFn === "function") {
      activateMousepadTabFn("guide", true);
    }
    window.requestAnimationFrame(function () {
      const target = document.getElementById("mp-guide-bases");
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.classList.remove("is-highlighted");
      void target.offsetWidth;
      target.classList.add("is-highlighted");
      window.setTimeout(function () {
        target.classList.remove("is-highlighted");
      }, 1400);
    });
  }

  let lightboxState = null;

  function ensureMousepadLightbox() {
    if (lightboxState) return lightboxState;

    const root = el("div", "mp-lightbox");
    root.id = "mp-lightbox";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", "mp-lightbox-title");
    root.hidden = true;

    const dialog = el("div", "mp-lightbox__dialog");
    const head = el("div", "mp-lightbox__head");
    const identity = el("div", "mp-lightbox__identity");

    const tierEl = el("span", "mp-tier");
    const titleEl = el("h3", "mp-lightbox__title");
    titleEl.id = "mp-lightbox-title";
    identity.appendChild(tierEl);
    identity.appendChild(titleEl);

    const closeBtn = el("button", "mp-lightbox__close");
    closeBtn.type = "button";
    closeBtn.innerHTML = getIcon("close");
    closeBtn.setAttribute("aria-label", tr("Close preview"));

    head.appendChild(identity);
    head.appendChild(closeBtn);

    const stage = el("div", "mp-lightbox__stage");
    const imgEl = document.createElement("img");
    imgEl.className = "mp-lightbox__img";
    imgEl.alt = "";
    stage.appendChild(imgEl);

    dialog.appendChild(head);
    dialog.appendChild(stage);
    root.appendChild(dialog);
    document.body.appendChild(root);

    function close() {
      if (root.hidden) return;
      root.classList.remove("is-open");
      root.hidden = true;
      document.body.style.overflow = "";
      if (lightboxState && lightboxState.lastTrigger && typeof lightboxState.lastTrigger.focus === "function") {
        lightboxState.lastTrigger.focus();
      }
    }

    closeBtn.addEventListener("click", close);
    root.addEventListener("click", function (e) {
      if (e.target === root) {
        close();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !root.hidden) {
        close();
      }
    });

    lightboxState = {
      root: root,
      tierEl: tierEl,
      titleEl: titleEl,
      closeBtn: closeBtn,
      imgEl: imgEl,
      lastTrigger: null,
      close: close
    };
    return lightboxState;
  }

  function openMousepadLightbox(src, title, tier, triggerEl) {
    const lb = ensureMousepadLightbox();
    lb.lastTrigger = triggerEl || null;
    lb.imgEl.src = src;
    lb.imgEl.alt = title || "";
    lb.titleEl.textContent = title || "";
    lb.closeBtn.setAttribute("aria-label", tr("Close preview"));

    if (tier) {
      lb.tierEl.textContent = tier;
      lb.tierEl.className = "mp-tier" + (tier === "S+" ? " mp-tier--splus" : "");
      lb.tierEl.hidden = false;
    } else {
      lb.tierEl.textContent = "";
      lb.tierEl.className = "mp-tier";
      lb.tierEl.hidden = true;
    }

    lb.root.hidden = false;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(function () {
      lb.root.classList.add("is-open");
    });
    lb.closeBtn.focus();
  }

  const STOPPING_EN_MAP = {
    Superfície: "Surface",
    "Textura Abrasiva": "Abrasive Texture",
    Maciez: "Softness",
    Nenhum: "None",
    Nenhuma: "None"
  };

  function normalizeStoppingMethods(value) {
    if (Array.isArray(value)) {
      return value.map(function (v) { return String(v || "").trim(); }).filter(Boolean);
    }
    const single = String(value || "").trim();
    return single ? [single] : [];
  }

  function translateStoppingMethod(rawMethod) {
    if (currentLang === "en" && Object.prototype.hasOwnProperty.call(STOPPING_EN_MAP, rawMethod)) {
      return STOPPING_EN_MAP[rawMethod];
    }
    return rawMethod;
  }

  const CONSISTENCY_EN_MAP = {
    Alta: "High",
    "Meio-termo": "Moderate",
    Lamacento: "Muddy"
  };

  function translateConsistency(rawConsistency) {
    if (
      currentLang === "en" &&
      Object.prototype.hasOwnProperty.call(CONSISTENCY_EN_MAP, rawConsistency)
    ) {
      return CONSISTENCY_EN_MAP[rawConsistency];
    }
    return rawConsistency;
  }

  function getMousepadField(item, field) {
    if (currentLang === "en" && item.en && Object.prototype.hasOwnProperty.call(item.en, field)) {
      return item.en[field] || "";
    }
    return item[field] || "";
  }

  function getMousepadTagTooltip(kind, rawValue) {
    const val = (rawValue || "").toLowerCase();
    const isPt = currentLang === "pt";

    if (kind === "surface") {
      if (val.includes("híbrido") || val.includes("hybrid")) {
        return isPt
          ? "Trama sintética mais rígida, maior equilíbrio, mais durável, resistente à umidade/sujeira e sensação levemente plastificada."
          : "Firmer synthetic weave, balanced speed/control, more durable, humidity/dirt-resistant, slightly plastic-like skin feel.";
      }
      if (val.includes("pano") || val.includes("cloth")) {
        return isPt
          ? "Tecido tradicional, sensação de pano na pele; varia do lento ao rápido, mais sensível à umidade, sujeira e desgaste."
          : "Traditional fabric weave, cloth-like skin feel; ranges slow to fast, more sensitive to humidity, dirt, and wear.";
      }
    }

    if (kind === "profile") {
      if (val === "control") {
        return isPt
          ? "Baseado na média de velocidade: foco em estabilidade e precisão."
          : "Based on average speed: focused on stability and precision.";
      }
      if (val === "balance") {
        return isPt
          ? "Baseado na média de velocidade: meio-termo versátil para qualquer jogo."
          : "Based on average speed: versatile middle ground for any game.";
      }
      if (val === "speed") {
        return isPt
          ? "Baseado na média de velocidade: foco em liberdade, tracking e aimtrainers."
          : "Based on average speed: focused on freedom of movement, tracking, and aim trainers.";
      }
    }

    if (kind === "texture") {
      if (val.includes("lisa") || val.includes("smooth")) {
        return isPt
          ? "Quase zero atrito na pele e muito confortável, pouco feedback tátil; menor durabilidade e pode dar aquaplanagem com suor."
          : "Almost zero skin friction and very comfortable, minimal tactile feedback; lower durability and can hydroplane with sweat.";
      }
      if (val.includes("micro")) {
        return isPt
          ? "Textura fina e controlada: entrega um pouco de feedback tátil e poder de parada sem irritar tanto o braço."
          : "Fine, controlled texture: gives light tactile feedback and stopping power without irritating your arm as much.";
      }
      if (val.includes("áspera") || val.includes("abrasiva") || val.includes("rough")) {
        return isPt
          ? "Trama bem marcante tipo lixa: muito feedback tátil e durabilidade, mas pode incomodar peles sensíveis."
          : "Prominent sandpaper-like weave: lots of tactile feedback and higher durability, can irritate sensitive skin.";
      }
      if (val.includes("texturizada") || val.includes("textured")) {
        return isPt
          ? "Superfície com trama perceptível: entrega bom feedback tátil e bom poder de parada; pode incomodar algumas pessoas."
          : "Noticeable weave: good tactile feedback and solid stopping power; can feel uncomfortable for some users.";
      }
    }

    if (kind === "stopping") {
      if (val.includes("maciez") || val.includes("xsoft") || val.includes("soft")) {
        return isPt
          ? "Bases macias permitem afundar o mouse ao pressionar, criando mais atrito e parada (geralmente pede feet inteiros)."
          : "Soft bases let you press the mouse down for extra friction and stopping power (usually requires full-size skates).";
      }
      if (val.includes("abrasiva") || val.includes("textura")) {
        return isPt
          ? "A aspereza da superfície gera atrito no braço e nos dedos o suficiente para frear o mouse."
          : "Surface roughness creates enough friction against your arm and fingertips to help brake the mouse.";
      }
      if (val.includes("nenhum") || val === "none") {
        return isPt
          ? "O mousepad quase não intervém; parar o mouse depende majoritariamente do controle da sua mão."
          : "The mousepad barely intervenes; stopping relies mostly on your hand control.";
      }
      if (val.includes("superfície") || val.includes("surface") || val.includes("control") || val.includes("lenta")) {
        return isPt
          ? "A superfície do mousepad tem a velocidade dinâmica mais lenta/controlada, facilitando parar o mouse em movimento."
          : "The mousepad surface has a slower, more controlled dynamic speed, making it easier to stop the mouse in motion.";
      }
    }

    if (kind === "consistency") {
      if (val.includes("alta") || val === "high" || val.includes("consistente")) {
        return isPt
          ? "Consistente: mantém a velocidade original muito bem por meses ou anos; pouca influência da umidade, fibra mais respirável e ótima durabilidade."
          : "Consistent: maintains its original speed very well for months or years; minimal humidity impact, more breathable weave, and great durability.";
      }
      if (val.includes("meio") || val === "moderate") {
        return isPt
          ? "Estável no uso normal, mas pode variar em dias muito úmidos ou secos e é mais suscetível a slowspots (lavar a cada 3 a 6 meses costuma restaurar)."
          : "Stable in normal use, though glide can shift in very humid or dry weather and it is more prone to slowspots (washing every 3 to 6 months helps restore it).";
      }
      if (val.includes("lamacento") || val === "muddy") {
        return isPt
          ? "Facilmente afetado pela umidade, tende a durar menos e, pela trama bem fechada, quanto mais você usa, mais lento ele fica (não confundir com mousepad control)."
          : "Easily affected by humidity, tends to have shorter durability, and due to its tight weave it gets slower the more you use it (not the same as a control mousepad).";
      }
    }

    return "";
  }

  function renderGuideTag(entry) {
    const tag = el("span", "mp-tag mp-guide-tag" + (entry.bold ? " mp-guide-tag--bold" : ""));
    if (entry.key) {
      tag.appendChild(el("span", "mp-tag__key", entry.key + ": "));
    }
    tag.appendChild(el("span", "mp-tag__val", entry.term));
    return tag;
  }

  function renderMousepadGuide() {
    const container = document.getElementById("mousepads-guide");
    if (!container) return;
    container.innerHTML = "";

    const isPt = currentLang === "pt";
    const cards = isPt
      ? [
          {
            title: "Perfis (baseados na média de velocidade do mousepad)",
            wide: true,
            items: [
              {
                key: "Velocidade",
                term: "Control",
                bold: true,
                desc: "Foco em estabilidade e precisão."
              },
              {
                key: "Velocidade",
                term: "Balanceado",
                bold: true,
                desc: "Meio-termo versátil para qualquer jogo."
              },
              {
                key: "Velocidade",
                term: "Speed",
                bold: true,
                desc: "Foco em liberdade, tracking e aimtrainers."
              }
            ]
          },
          {
            title: "Escalas (0-10)",
            items: [
              {
                term: "Velocidade Inicial",
                desc: "Facilidade para começar a mover o mouse. Quanto maior, mais fácil e leve é iniciar; quanto menor, mais resistência o mousepad oferece antes do mouse andar. Afeta diretamente os microajustes.\nMais baixa (pesada): sensação de mira firme ou \"travada\". Ótima para segurar ângulos e evitar que o mouse se mexa sem querer na hora do clique, mas pode dificultar microajustes curtos. Geralmente é a responsável pela sensação de \"lama\" em mousepads muito lentos.\nMais alta (solta): sensação de agilidade e liberdade imediata, ótima para microajustes rápidos, reações e transições de flick para tracking."
              },
              {
                term: "Velocidade Dinâmica",
                desc: "Facilidade para manter o deslize quando o mouse já está em movimento. Quanto maior, mais livre é o movimento contínuo; quanto menor, mais o mousepad segura o trajeto (o que normalmente aumenta o poder de parada).\nMais baixa (pesada): sensação de estabilidade e controle durante o trajeto, ajudando muito em flicks precisos e FPS táticos.\nMais alta (solta): sensação de mira \"flutuante\" e contínua, sempre em movimento, ideal para tracking e aimtrainers."
              },
              {
                term: "Poder de Parada",
                desc: "Facilidade para frear o mouse no ponto exato no fim de um movimento ou flick, sem passar do alvo. Quanto maior, mais o mousepad te ajuda a parar a mira com precisão; quanto menor, mais esse freio depende só da sua mão. Ele não vem apenas de o mousepad ser \"lento\": pode ser gerado por uma velocidade dinâmica baixa (superfície control), por uma textura abrasiva que cria atrito na frenagem, ou pela maciez da base (Soft/XSoft), onde pressionar levemente o mouse faz os skates afundarem na espuma para travar o deslize.\nMais baixo: o mousepad quase não ajuda a frear; exige mais controle fino da sua mão para parar sem tremer ou passar do alvo.\nMais alto: o mousepad segura o fim do flick com firmeza, trazendo paradas mais secas e perdoando pequenos erros de mira, mas também permitindo menos ajustes depois de parar."
              }
            ]
          },
          {
            title: "Superfície & Abrasividade",
            items: [
              {
                key: "Superfície",
                term: "Lisa",
                desc: "Quase zero atrito na pele e muito confortável, mas oferece pouco feedback tátil na mira. Também costuma vir acompanhada de menor durabilidade, perda mais rápida do deslize e um efeito de \"aquaplanagem\" com o suor: a superfície é tão lisa que a umidade pode deixar o contato escorregadio, inconsistente ou fazer a pele grudar, por isso talvez seja necessário o uso de manguito. (Exemplos: Artisan Raiden, Artisan Type99)"
              },
              {
                key: "Superfície",
                term: "Micro-texturizada",
                desc: "Textura fina e controlada; entrega um pouco de feedback tátil e poder de parada sem irritar tanto o braço. (Exemplos: LGG Neptune Pro, LGG Saturn Pro)"
              },
              {
                key: "Superfície",
                term: "Texturizada",
                desc: "Superfície com trama perceptível; entrega bom feedback tátil e um bom poder de parada. Já pode começar a ser incômoda para certas pessoas. (Exemplos: Artisan Zero, Artisan Hayate Otsu, Musashi Gear Void, Aqua Control Plus / Pro)"
              },
              {
                key: "Superfície",
                term: "Áspera / Abrasiva",
                desc: "Trama bem marcante, semelhante a uma lixa. Muito feedback tátil, geralmente acompanhado de maior durabilidade, mas pode ser bem incômoda ou até inutilizável para peles mais sensíveis. (Exemplos: Artisan Hien, Razer Strider, Aqua Control II, mousepads de Cordura)"
              }
            ]
          },
          {
            title: "Categoria / Material",
            items: [
              {
                key: "Categoria",
                term: "Pano",
                desc: "Tecido comum tradicional. Varia do super lento ao super rápido. Tende a ser mais sensível à umidade, acúmulo de sujeira e desgaste ao longo do tempo. Tem a sensação na pele semelhante a um pano."
              },
              {
                key: "Categoria",
                term: "Híbrido",
                desc: "Trama sintética/especial mais rígida. Maior equilíbrio entre velocidade e controle. Geralmente mais durável, resistente à umidade e à sujeira. Tem a sensação na pele de algo mais plastificado."
              }
            ]
          },
          {
            title: "Métodos de Poder de Parada",
            items: [
              {
                badge: true,
                term: "Superfície",
                desc: "O próprio mousepad possui um tecido com alta fricção dinâmica, o que faz os movimentos serem lentos e naturalmente mais fáceis de parar (exemplo: Zowie GSR, Artisan Type99)."
              },
              {
                badge: true,
                term: "Textura Abrasiva",
                desc: "A aspereza da superfície gera no seu braço e nas pontas dos dedos atrito o suficiente para frear o mouse (exemplo: Artisan Hien, Aqua Control 2)."
              },
              {
                badge: true,
                term: "Maciez",
                desc: "Bases macias como o poron XSoft da Artisan permitem afundar o mouse nelas ao aplicar pressão, criando mais atrito e poder de parada (exemplo: Qualquer mousepad da Artisan em XSoft). Geralmente bases macias requerem feet inteiros e não são compatíveis com dots."
              },
              {
                badge: true,
                term: "Nenhum",
                desc: "O mousepad quase não intervém. Parar o mouse depende majoritariamente do controle da sua mão, que é o foco de mousepads speed (exemplo: Artisan Raiden, PD170)."
              }
            ]
          },
          {
            title: "Consistência",
            wide: true,
            items: [
              {
                key: "Consistência",
                term: "Alta",
                desc: "Consistente: mantém a velocidade original muito bem por meses ou até anos. Sofre pouca influência da umidade, tem uma fibra mais respirável e entrega ótima durabilidade."
              },
              {
                key: "Consistência",
                term: "Meio-termo",
                desc: "Não é facilmente afetado no uso normal, mas em dias muito úmidos ou muito secos o deslize pode mudar. A durabilidade é boa, porém é mais suscetível a slowspots (pontos específicos do mousepad mais lentos que o resto). Se lavado a cada 3 a 6 meses, costuma voltar praticamente a ser novo."
              },
              {
                key: "Consistência",
                term: "Lamacento",
                desc: "Facilmente afetado pela umidade, tende a ter durabilidade menor e, por ter a trama das fibras bem fechada, quanto mais você usa, mais lento ele fica."
              },
              {
                term: "Control não é sinônimo de lamacento",
                fullRow: true,
                desc: "Vale lembrar que muita gente tem preferência por esse estilo (o antigo Zowie G-SR ficou famoso justamente por ser assim). Se for gosto pessoal, não há problema; o erro comum é confundir mousepads control com lamacentos, sendo que são coisas diferentes. Exemplo: o Musashi Gear Void V2 é um control extremamente consistente que usei por meses e continuou perfeitamente usável; já o Type-99, em cerca de uma semana, foi ficando mais lento a cada dia até chegar num ponto inutilizável pro que eu prefiro."
              }
            ]
          },
          {
            id: "mp-guide-bases",
            title: "Bases / Dureza (Poron)",
            wide: true,
            items: [
              {
                badge: true,
                term: "Soft",
                desc: "Meio-termo geral. É a opção mais segura caso você não saiba exatamente qual escolher; geralmente funciona com qualquer feet e não gera tanta inconsistência."
              },
              {
                badge: true,
                term: "Mid",
                desc: "Base rígida, semelhante a um hardpad. Focada em consistência pura, já que você praticamente não consegue afundar o mouse no mousepad. Na Artisan, os modelos Mid têm apenas 3mm de espessura, o que piora bastante a fixação na mesa (podendo nem fixar dependendo da superfície) e pode deixar o uso mais desconfortável ao \"remar\" o mouse contra algo mais duro."
              },
              {
                badge: true,
                term: "XSoft",
                desc: "Base super macia. Geralmente deixa o mousepad mais confortável e adiciona mais poder de parada. A ressalva é que o mouse pode \"afundar\" demais em momentos de estresse (como um clutch) e passar sensação de inconsistência; também pede feets maiores ou inteiros, pois dots tendem a afundar e fazer a carcaça raspar na fibra."
              },
              {
                term: "Padronização Artisan e variação por marca / superfície",
                fullRow: true,
                desc: "As explicações acima seguem a linha dos Artisan Ninja FX (geralmente 4mm de espessura no Soft e XSoft, e 3mm no Mid) e podem variar bastante de marca para marca; os detalhes específicos de cada modelo ficam descritos na review individual de cada mousepad. A base também reage com a superfície: por exemplo, o Artisan Hayate Otsu v2 fica ótimo na maciez XSoft, enquanto no Artisan Zero eu não recomendo XSoft por deixá-lo ainda mais abrasivo."
              }
            ]
          }
        ]
      : [
          {
            title: "Profiles (based on average mousepad speed)",
            wide: true,
            items: [
              {
                key: "Speed",
                term: "Control",
                bold: true,
                desc: "Focused on stability and precision."
              },
              {
                key: "Speed",
                term: "Balance",
                bold: true,
                desc: "Versatile middle ground for any game."
              },
              {
                key: "Speed",
                term: "Speed",
                bold: true,
                desc: "Focused on freedom of movement, tracking, and aim trainers."
              }
            ]
          },
          {
            title: "Scales (0-10)",
            items: [
              {
                term: "Initial Speed",
                desc: "How easily the mouse starts moving from rest. Higher means easier and lighter to initiate; lower means the mousepad offers more resistance before moving. Directly affects micro-adjustments.\nLower (heavy): locked-in or firm aim feel. Great for holding angles and preventing accidental movement when clicking, though it can make tiny micro-adjustments harder. Usually responsible for the \"muddy\" feel on very slow pads.\nHigher (free): immediate agility and freedom, great for quick micro-adjustments, reactions, and flick-to-tracking transitions."
              },
              {
                term: "Dynamic Speed",
                desc: "How easily the mouse keeps gliding once already in motion. Higher means freer continuous movement; lower means the mousepad slows down the path more (which normally increases stopping power).\nLower (heavy): stability and control mid-glide, helping a lot with precise flicks and tactical FPS.\nHigher (free): floating, continuous aim feel that stays in motion, ideal for tracking and aim trainers."
              },
              {
                term: "Stopping Power",
                desc: "How easily you can brake the mouse at the exact spot at the end of a motion or flick without overshooting. Higher means the mousepad helps you stop more precisely; lower means braking relies mostly on your hand. It doesn't come only from a \"slow\" pad: it can come from low dynamic speed (control surface), an abrasive texture creating braking friction, or base softness (Soft/XSoft) where pressing lightly sinks the skates into the foam.\nLower: the mousepad barely helps brake; demands finer hand control to stop without shaking or overshooting.\nHigher: the mousepad firmly catches the end of a flick, giving crisper stops and forgiving small aim errors, while allowing fewer post-stop adjustments."
              }
            ]
          },
          {
            title: "Surface & Abrasiveness",
            items: [
              {
                key: "Surface",
                term: "Smooth",
                desc: "Almost zero skin friction and very comfortable, but offers minimal tactile feedback while aiming. It also tends to come with lower durability, faster glide loss, and a \"hydroplaning\" effect from sweat: the surface is so smooth that moisture can make contact feel slippery, inconsistent, or sticky against skin, so an arm sleeve may be needed. (Examples: Artisan Raiden, Artisan Type99)"
              },
              {
                key: "Surface",
                term: "Micro-textured",
                desc: "Fine, controlled texture; provides a bit of tactile feedback and stopping power without irritating your arm as much. (Examples: LGG Neptune Pro, LGG Saturn Pro)"
              },
              {
                key: "Surface",
                term: "Textured",
                desc: "Surface with a noticeable weave; delivers good tactile feedback and solid stopping power. Can already start feeling uncomfortable for some people. (Examples: Artisan Zero, Artisan Hayate Otsu, Musashi Gear Void, Aqua Control Plus / Pro)"
              },
              {
                key: "Surface",
                term: "Rough / Abrasive",
                desc: "Very prominent sandpaper-like weave. Lots of tactile feedback, usually paired with higher durability, but can be quite uncomfortable or even unusable for more sensitive skin. (Examples: Artisan Hien, Razer Strider, Aqua Control II, Cordura mousepads)"
              }
            ]
          },
          {
            title: "Category / Material",
            items: [
              {
                key: "Category",
                term: "Cloth",
                desc: "Traditional common fabric weave. Ranges from very slow to very fast. Tends to be more sensitive to humidity, dirt buildup, and wear over time. Feels like fabric against your skin."
              },
              {
                key: "Category",
                term: "Hybrid",
                desc: "Firmer synthetic/specialty weave. Greater balance between speed and control. Generally more durable, humidity-resistant, and dirt-resistant. Feels slightly more plastic-like against your skin."
              }
            ]
          },
          {
            title: "Stopping Power Methods",
            items: [
              {
                badge: true,
                term: "Surface",
                desc: "The mousepad weave itself has high dynamic friction, making movements slower and naturally easier to stop (e.g., Zowie GSR, Artisan Type99)."
              },
              {
                badge: true,
                term: "Abrasive Texture",
                desc: "Surface roughness creates enough friction against your arm and fingertips to help brake the mouse (e.g., Artisan Hien, Aqua Control 2)."
              },
              {
                badge: true,
                term: "Softness",
                desc: "Soft bases like Artisan's Poron XSoft let you press the mouse down when applying pressure, creating extra friction and stopping power (e.g., any Artisan mousepad in XSoft). Soft bases generally require full-size skates and are not compatible with dot skates."
              },
              {
                badge: true,
                term: "None",
                desc: "The mousepad barely intervenes. Stopping the mouse relies mostly on your hand control, which is the focus of speed mousepads (e.g., Artisan Raiden, PD170)."
              }
            ]
          },
          {
            title: "Consistency",
            wide: true,
            items: [
              {
                key: "Consistency",
                term: "High",
                desc: "Consistent: maintains its original speed very well for months or even years. Minimal humidity impact, features a more breathable fiber weave, and delivers great durability."
              },
              {
                key: "Consistency",
                term: "Moderate",
                desc: "Not easily affected in normal daily use, though glide can shift on very humid or very dry days. Durability is good, but it is more prone to slowspots (specific spots wearing slower than the rest). When washed every 3 to 6 months, it usually feels almost new again."
              },
              {
                key: "Consistency",
                term: "Muddy",
                desc: "Easily affected by humidity, tends to have shorter durability, and due to its tightly woven fibers, the more you use it, the slower it gets."
              },
              {
                term: "Control does not mean muddy",
                fullRow: true,
                desc: "Worth remembering that plenty of players actually prefer this feel (the classic Zowie G-SR became famous for it). If it matches personal preference, there is nothing wrong with it; the common mistake is confusing control pads with muddy pads, which are two different things. Example: the Musashi Gear Void V2 is an extremely consistent control pad I used for months and it stayed completely usable, whereas the Type-99 got noticeably slower each day within roughly a week until it reached a point I find unusable."
              }
            ]
          },
          {
            id: "mp-guide-bases",
            title: "Bases / Hardness (Poron)",
            wide: true,
            items: [
              {
                badge: true,
                term: "Soft",
                desc: "Overall middle ground. It is the safest choice if you are not sure which base to pick, generally works with any mouse skates, and avoids unwanted inconsistency."
              },
              {
                badge: true,
                term: "Mid",
                desc: "Firm base, similar to a hardpad. Focused on pure consistency since you practically cannot press the mouse down into the pad. On Artisan pads, Mid is only 3mm thick, making desk grip noticeably worse (or failing to stick depending on the desk) and feeling less comfortable when pushing downward onto a hard surface."
              },
              {
                badge: true,
                term: "XSoft",
                desc: "Super soft base. Usually makes the pad more comfortable and adds stopping power, though pressing down harder in tense moments like a clutch can cause the mouse to sink and feel inconsistent; larger or full-size skates are recommended because dots tend to sink and make the shell scrape."
              },
              {
                term: "Artisan standard & brand / surface variation",
                fullRow: true,
                desc: "The notes above follow Artisan Ninja FX standards (typically 4mm on Soft and XSoft, 3mm on Mid) and can vary from brand to brand; model-specific behavior is detailed inside each pad's individual review. Base softness also interacts with the surface: for instance, the Artisan Hayate Otsu v2 feels great in XSoft, whereas I do not recommend XSoft on the Artisan Zero because it makes the Zero even more abrasive."
              }
            ]
          }
        ];

    cards.forEach(function (cardData) {
      const card = el(
        "article",
        "mp-guide-card" + (cardData.wide ? " mp-guide-card--wide" : "")
      );
      if (cardData.id) {
        card.id = cardData.id;
      }
      card.appendChild(el("h2", "mp-guide-card__title", cardData.title));

      const list = el("dl", "mp-guide-list");
      cardData.items.forEach(function (entry) {
        const row = el("div", "mp-guide-item" + (entry.fullRow ? " mp-guide-item--full" : ""));
        const dt = el("dt", "mp-guide-term");
        if (entry.badge) {
          dt.appendChild(el("span", "mp-badge", entry.term));
        } else if (entry.tag || entry.key || entry.bold) {
          dt.appendChild(renderGuideTag(entry));
        } else {
          dt.textContent = entry.term;
        }
        row.appendChild(dt);
        row.appendChild(el("dd", "mp-guide-desc", entry.desc));
        list.appendChild(row);
      });

      card.appendChild(list);
      container.appendChild(card);
    });
  }

  function getMousepadInitialSpeed(item) {
    if (typeof item.initialSpeed === "number") return item.initialSpeed;
    if (typeof item.initialFriction === "number") return 10 - item.initialFriction;
    return 0;
  }

  function getMousepadDynamicSpeed(item) {
    if (typeof item.dynamicSpeed === "number") return item.dynamicSpeed;
    if (typeof item.speed === "number") return item.speed;
    return 0;
  }

  function getMousepadAvgSpeed(item) {
    return (getMousepadInitialSpeed(item) + getMousepadDynamicSpeed(item)) / 2;
  }

  function getTierRank(tier) {
    const order = { "S+": 0, "S": 1, "A": 2, "B": 3, "C": 4 };
    return Object.prototype.hasOwnProperty.call(order, tier) ? order[tier] : 99;
  }

  function renderMousepads() {
    const filtersEl = document.getElementById("mousepads-filters");
    const legendEl = document.getElementById("mousepads-legend");
    const listEl = document.getElementById("mousepads-list");
    const countEl = document.getElementById("mousepads-count");
    if (!listEl) return;

    const allItems = DATA.mousepads || [];

    if (legendEl) {
      legendEl.textContent =
        currentLang === "pt"
          ? "Velocidade Inicial e Dinâmica (maior = mais rápido) · Poder de Parada (maior = mais fácil de parar)"
          : "Initial & Dynamic Speed (higher = faster) · Stopping Power (higher = easier to stop)";
    }

    if (filtersEl) {
      filtersEl.innerHTML = "";

      const sortGroup = el("div", "mp-filter-group");
      sortGroup.appendChild(el("span", "mp-filter-label", tr("Sort")));

      function cycleSort(current) {
        if (current === null) return "desc";
        if (current === "desc") return "asc";
        return null;
      }

      const tierBtn = el(
        "button",
        "mp-pill" + (activeTierSort ? " is-active" : ""),
        tr("Tier") + (activeTierSort === "desc" ? " ↓" : activeTierSort === "asc" ? " ↑" : "")
      );
      tierBtn.type = "button";
      tierBtn.setAttribute("aria-pressed", activeTierSort ? "true" : "false");
      tierBtn.addEventListener("click", function () {
        activeTierSort = cycleSort(activeTierSort);
        renderMousepads();
      });

      const speedBtn = el(
        "button",
        "mp-pill" + (activeSpeedSort ? " is-active" : ""),
        tr("Speed") + (activeSpeedSort === "desc" ? " ↓" : activeSpeedSort === "asc" ? " ↑" : "")
      );
      speedBtn.type = "button";
      speedBtn.setAttribute("aria-pressed", activeSpeedSort ? "true" : "false");
      speedBtn.addEventListener("click", function () {
        activeSpeedSort = cycleSort(activeSpeedSort);
        renderMousepads();
      });

      sortGroup.appendChild(tierBtn);
      sortGroup.appendChild(speedBtn);
      filtersEl.appendChild(sortGroup);
    }

    const indexed = allItems.map(function (item, idx) {
      return { item: item, idx: idx };
    });

    indexed.sort(function (a, b) {
      if (activeTierSort) {
        const tierDiff = getTierRank(a.item.tier) - getTierRank(b.item.tier);
        if (tierDiff !== 0) {
          return activeTierSort === "desc" ? tierDiff : -tierDiff;
        }
      }
      if (activeSpeedSort) {
        const speedDiff = getMousepadAvgSpeed(b.item) - getMousepadAvgSpeed(a.item);
        if (speedDiff !== 0) {
          return activeSpeedSort === "desc" ? speedDiff : -speedDiff;
        }
      }
      return a.idx - b.idx;
    });

    const sorted = indexed.map(function (entry) {
      return entry.item;
    });

    if (countEl) {
      countEl.textContent = allItems.length + (allItems.length === 1 ? " mousepad" : " mousepads");
    }

    listEl.innerHTML = "";

    sorted.forEach(function (item) {
      const introText = getMousepadField(item, "intro");
      const initialText = getMousepadField(item, "initialFrictionNotes");
      const stoppingText = getMousepadField(item, "stoppingNotes");
      const baseText = getMousepadField(item, "baseStitching");
      const buyingRecText = getMousepadField(item, "buyingRecommendation");
      const conclusionText = getMousepadField(item, "conclusion");

      const hasDetails = Boolean(
        introText ||
          initialText ||
          stoppingText ||
          baseText ||
          buyingRecText ||
          conclusionText
      );
      const isOpen = hasDetails && expandedMousepads.has(item.name);
      const card = el("article", "mp-card" + (isOpen ? " is-open" : ""));

      // Summary row: photo opens zoom lightbox, right body toggles review accordion
      const summaryContainer = el(
        "div",
        "mp-card__summary" + (hasDetails ? "" : " mp-card__summary--static")
      );

      const summaryLayout = el("div", "mp-card__layout");

      const photoBox = el(item.image ? "button" : "div", "mp-card__photo");
      if (item.image) {
        photoBox.type = "button";
        photoBox.setAttribute("aria-label", tr("Enlarge image") + ": " + (item.name || ""));
      }
      const photoPlaceholder = el("div", "mp-card__photo-placeholder");
      photoPlaceholder.innerHTML = getIcon("mousepad");
      photoBox.appendChild(photoPlaceholder);
      if (item.image) {
        loadOptionalImage(item.image, item.name, "mp-card__photo-img", function (img) {
          if (photoPlaceholder.parentNode === photoBox) {
            photoBox.replaceChild(img, photoPlaceholder);
            photoBox.classList.add("mp-card__photo--zoomable");
            const zoomBadge = el("span", "mp-card__photo-zoom");
            zoomBadge.innerHTML = getIcon("zoomIn");
            photoBox.appendChild(zoomBadge);
            photoBox.addEventListener("click", function (e) {
              e.stopPropagation();
              openMousepadLightbox(img.src, item.name, item.tier, photoBox);
            });
          }
        });
      }

      const summaryBody = el(
        hasDetails ? "button" : "div",
        "mp-card__body" + (hasDetails ? " mp-card__body--toggle" : "")
      );
      if (hasDetails) {
        summaryBody.type = "button";
        summaryBody.setAttribute("aria-expanded", isOpen ? "true" : "false");
      }

      const topRow = el("div", "mp-card__top");
      const titleGroup = el("div", "mp-card__identity");

      const tierText = item.tier ? item.tier : "-";
      const tierBadge = el(
        "span",
        "mp-tier" +
          (item.tier === "S+" ? " mp-tier--splus" : item.tier ? "" : " mp-tier--unranked"),
        tierText
      );

      titleGroup.appendChild(tierBadge);
      titleGroup.appendChild(el("h3", "mp-card__name", item.name || ""));

      const hint = el("span", "mp-card__hint" + (hasDetails ? "" : " mp-card__hint--muted"));
      const hintText = el(
        "span",
        "mp-card__hint-text",
        hasDetails ? (isOpen ? tr("Hide review") : tr("View review")) : tr("Review soon")
      );
      hint.appendChild(hintText);
      if (hasDetails) {
        const chevron = el("span", "mp-card__chevron");
        chevron.innerHTML = getIcon("chevronDown");
        hint.appendChild(chevron);
      }

      topRow.appendChild(titleGroup);
      topRow.appendChild(hint);

      const tags = el("div", "mp-card__tags");
      const displaySurface =
        currentLang === "en"
          ? item.surface === "Híbrido"
            ? "Hybrid"
            : item.surface === "Pano"
              ? "Cloth"
              : item.surface
          : item.surface;
      const displayProfile =
        item.profile === "Balance" && currentLang === "pt" ? "Balanceado" : item.profile;
      const displayTexture =
        currentLang === "en"
          ? item.texture === "Lisa"
            ? "Smooth"
            : item.texture === "Micro-texturizada"
              ? "Micro-textured"
              : item.texture === "Texturizada"
                ? "Textured"
                : item.texture === "Áspera / Abrasiva"
                  ? "Rough / Abrasive"
                  : item.texture
          : item.texture;
      const displayConsistency = item.consistency ? translateConsistency(item.consistency) : "";
      const stoppingMethods = normalizeStoppingMethods(item.stoppingMethod);

      [
        { kind: "surface", label: tr("Category"), value: displaySurface, raw: item.surface },
        { kind: "profile", label: tr("Speed"), value: displayProfile, raw: item.profile, bold: true },
        { kind: "texture", label: tr("Surface"), value: displayTexture, raw: item.texture },
        {
          kind: "consistency",
          label: tr("Consistency"),
          value: displayConsistency,
          raw: item.consistency
        }
      ].forEach(function (entry) {
        if (!entry.value) return;
        const tagEl = el("span", "mp-tag" + (entry.bold ? " mp-tag--bold" : ""));
        tagEl.appendChild(el("span", "mp-tag__key", entry.label + ": "));
        tagEl.appendChild(el("span", "mp-tag__val", entry.value));
        const tip = getMousepadTagTooltip(entry.kind, entry.raw);
        if (tip) {
          tagEl.setAttribute("data-tooltip", tip);
        }
        tags.appendChild(tagEl);
      });

      if (stoppingMethods.length > 0) {
        const isMulti = stoppingMethods.length > 1;
        const stopTag = el("span", "mp-tag" + (isMulti ? " mp-tag--multi" : ""));
        stopTag.appendChild(el("span", "mp-tag__key", tr("Stopping power") + ": "));

        if (!isMulti) {
          const singleMethod = stoppingMethods[0];
          stopTag.appendChild(el("span", "mp-tag__val", translateStoppingMethod(singleMethod)));
          const singleTip = getMousepadTagTooltip("stopping", singleMethod);
          if (singleTip) {
            stopTag.setAttribute("data-tooltip", singleTip);
          }
        } else {
          stoppingMethods.forEach(function (rawMethod, idx) {
            if (idx > 0) {
              stopTag.appendChild(el("span", "mp-tag__sep", " + "));
            }
            const itemSpan = el("span", "mp-tag__item", translateStoppingMethod(rawMethod));
            const tip = getMousepadTagTooltip("stopping", rawMethod);
            if (tip) {
              itemSpan.setAttribute("data-tooltip", tip);
            }
            stopTag.appendChild(itemSpan);
          });
        }

        tags.appendChild(stopTag);
      }

      // 3 numeric metrics with monochrome progress bars (0 to 10)
      const initialSpeedVal = getMousepadInitialSpeed(item);
      const dynamicSpeedVal = getMousepadDynamicSpeed(item);

      const metrics = el("div", "mp-metrics");
      [
        { label: tr("Initial Speed"), value: initialSpeedVal },
        { label: tr("Dynamic Speed"), value: dynamicSpeedVal },
        { label: tr("Stopping Power"), value: item.stoppingPower }
      ].forEach(function (m) {
        const val = typeof m.value === "number" ? m.value : 0;
        const pct = Math.max(0, Math.min(100, (val / 10) * 100));

        const metric = el("div", "mp-metric");
        const metricHead = el("div", "mp-metric__head");
        metricHead.appendChild(el("span", "mp-metric__label", m.label));
        metricHead.appendChild(el("span", "mp-metric__value", val + " / 10"));

        const track = el("div", "mp-bar");
        const fill = el("div", "mp-bar__fill");
        fill.style.width = pct + "%";
        track.appendChild(fill);

        metric.appendChild(metricHead);
        metric.appendChild(track);
        metrics.appendChild(metric);
      });

      summaryBody.appendChild(topRow);
      summaryBody.appendChild(tags);
      summaryBody.appendChild(metrics);
      summaryLayout.appendChild(photoBox);
      summaryLayout.appendChild(summaryBody);
      summaryContainer.appendChild(summaryLayout);

      if (hasDetails) {
        const details = el("div", "mp-card__details");
        details.inert = !isOpen;
        details.setAttribute("aria-hidden", isOpen ? "false" : "true");

        const detailsOverflow = el("div", "mp-card__details-overflow");
        const detailsInner = el("div", "mp-card__details-inner");

        if (introText) {
          const block = el("div", "mp-detail-block");
          block.appendChild(el("h4", "mp-detail-title", tr("Overview")));
          block.appendChild(el("p", "mp-detail-text", introText));
          detailsInner.appendChild(block);
        }

        if (initialText) {
          const block = el("div", "mp-detail-block");
          block.appendChild(el("h4", "mp-detail-title", tr("Initial Speed")));
          block.appendChild(el("p", "mp-detail-text", initialText));
          detailsInner.appendChild(block);
        }

        if (stoppingText || stoppingMethods.length > 0) {
          const block = el("div", "mp-detail-block");
          const head = el("div", "mp-detail-head");
          head.appendChild(el("h4", "mp-detail-title", tr("Dynamic Speed / Stopping Power")));
          stoppingMethods.forEach(function (rawMethod) {
            const stopBadge = el("span", "mp-badge", translateStoppingMethod(rawMethod));
            const stopTip = getMousepadTagTooltip("stopping", rawMethod);
            if (stopTip) {
              stopBadge.setAttribute("data-tooltip", stopTip);
            }
            head.appendChild(stopBadge);
          });
          block.appendChild(head);
          if (stoppingText) {
            block.appendChild(el("p", "mp-detail-text", stoppingText));
          }
          detailsInner.appendChild(block);
        }

        if (baseText) {
          const block = el("div", "mp-detail-block");
          const head = el("div", "mp-detail-head");
          head.appendChild(el("h4", "mp-detail-title", tr("Stitching & Base")));
          const basesLink = el("button", "mp-detail-link", tr("Learn more →"));
          basesLink.type = "button";
          basesLink.addEventListener("click", openGuideBasesSection);
          head.appendChild(basesLink);
          block.appendChild(head);
          block.appendChild(el("p", "mp-detail-text", baseText));
          detailsInner.appendChild(block);
        }

        if (buyingRecText) {
          const block = el("div", "mp-detail-block");
          block.appendChild(el("h4", "mp-detail-title", tr("Recommended Buying Options")));
          block.appendChild(el("p", "mp-detail-text", buyingRecText));
          detailsInner.appendChild(block);
        }

        if (conclusionText) {
          const conclusion = el("div", "mp-conclusion");
          conclusion.appendChild(el("h4", "mp-detail-title", tr("Conclusion")));
          conclusion.appendChild(el("p", "mp-detail-text", conclusionText));
          detailsInner.appendChild(conclusion);
        }

        detailsOverflow.appendChild(detailsInner);
        details.appendChild(detailsOverflow);

        function toggleReview() {
          const nextOpen = !card.classList.contains("is-open");
          card.classList.toggle("is-open", nextOpen);
          summaryBody.setAttribute("aria-expanded", nextOpen ? "true" : "false");
          details.inert = !nextOpen;
          details.setAttribute("aria-hidden", nextOpen ? "false" : "true");
          hintText.textContent = nextOpen ? tr("Hide review") : tr("View review");
          if (nextOpen) {
            expandedMousepads.add(item.name);
          } else {
            expandedMousepads.delete(item.name);
          }
        }

        summaryBody.addEventListener("click", toggleReview);
        summaryContainer.addEventListener("click", function (e) {
          if (photoBox.contains(e.target) || summaryBody.contains(e.target)) return;
          toggleReview();
        });

        card.appendChild(summaryContainer);
        card.appendChild(details);
      } else {
        card.appendChild(summaryContainer);
      }
      listEl.appendChild(card);
    });
  }

  function initTabs() {
    const tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs-nav [role="tab"]'));
    const panels = Array.prototype.slice.call(document.querySelectorAll('.setup-main > [role="tabpanel"]'));
    if (!tabs.length) return;

    function activateTab(tabId, updateHash) {
      tabs.forEach(function (tab) {
        const isActive = tab.dataset.tab === tabId;
        tab.setAttribute("aria-selected", isActive ? "true" : "false");
        tab.tabIndex = isActive ? 0 : -1;
      });

      panels.forEach(function (panel) {
        const isActive = panel.dataset.panel === tabId;
        panel.classList.toggle("is-active", isActive);
        panel.hidden = !isActive;
      });

      if (updateHash && window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#" + tabId);
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activateTab(tab.dataset.tab, true);
      });

      tab.addEventListener("keydown", function (event) {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (nextIndex !== null) {
          event.preventDefault();
          tabs[nextIndex].focus();
          activateTab(tabs[nextIndex].dataset.tab, true);
        }
      });
    });

    const initialHash = window.location.hash.replace("#", "").toLowerCase();
    const validTab = tabs.some(function (t) {
      return t.dataset.tab === initialHash;
    });
    activateTab(validTab ? initialHash : tabs[0].dataset.tab, false);
  }

  function translateSetupStaticLabels() {
    const profile = DATA.profile || {};
    const prefix = profile.displayName || "Faate";
    document.title = prefix + " - " + tr("Setup & Peripherals");

    const backLabel = document.getElementById("back-link-label");
    if (backLabel) backLabel.textContent = tr("Back");

    const tabPeripherals = document.getElementById("tab-peripherals");
    const tabSpecs = document.getElementById("tab-specs");
    const tabSettings = document.getElementById("tab-settings");
    const tabMousepads = document.getElementById("tab-mousepads");
    if (tabPeripherals) tabPeripherals.textContent = tr("Peripherals");
    if (tabSpecs) tabSpecs.textContent = tr("PC Specs");
    if (tabSettings) tabSettings.textContent = tr("Settings");
    if (tabMousepads) tabMousepads.textContent = "Mousepad Tierlist";

    const titlePeripherals = document.getElementById("title-peripherals");
    const titleSpecs = document.getElementById("title-specs");
    const titleSettings = document.getElementById("title-settings");
    if (titlePeripherals) titlePeripherals.textContent = tr("Peripherals");
    if (titleSpecs) titleSpecs.textContent = tr("PC Specs");
    if (titleSettings) titleSettings.textContent = tr("Settings");
  }

  function initSetupPage() {
    const profile = DATA.profile || {};

    function renderAll() {
      translateSetupStaticLabels();
      renderAvatar(document.getElementById("profile-avatar"), profile);
      const titleEl = document.getElementById("profile-title");
      renderBrandTitle(titleEl, profile);
      if (titleEl) {
        titleEl.appendChild(el("span", "brand-tag", " - Portfolio"));
      }
      renderLocation(document.getElementById("profile-location"), profile);
      renderBio(document.getElementById("profile-bio"), profile);
      renderSocials(document.getElementById("profile-socials"), DATA.socials, { showLabels: true });
      renderFooter(profile);

      renderPeripherals();
      renderPcSpecs();
      renderSettings();
    }

    initLangToggle(renderAll);
    renderAll();
    initTabs();
  }

  function initMousepadViewTabs() {
    const tabs = Array.prototype.slice.call(document.querySelectorAll("[data-mp-tab]"));
    const panels = Array.prototype.slice.call(document.querySelectorAll("[data-mp-panel]"));
    const countEl = document.getElementById("mousepads-count");
    if (!tabs.length) return function () {};

    function activate(tabId, updateHash) {
      tabs.forEach(function (tab) {
        const active = tab.dataset.mpTab === tabId;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.tabIndex = active ? 0 : -1;
      });

      panels.forEach(function (panel) {
        const active = panel.dataset.mpPanel === tabId;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });

      if (countEl) {
        countEl.hidden = tabId !== "tierlist";
      }

      if (updateHash && window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#" + tabId);
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activate(tab.dataset.mpTab, true);
      });

      tab.addEventListener("keydown", function (event) {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (nextIndex !== null) {
          event.preventDefault();
          tabs[nextIndex].focus();
          activate(tabs[nextIndex].dataset.mpTab, true);
        }
      });
    });

    const shortcut = document.getElementById("mp-guide-shortcut");
    if (shortcut) {
      shortcut.addEventListener("click", function () {
        activate("guide", true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const initialHash = window.location.hash.replace("#", "").toLowerCase();
    const valid = tabs.some(function (t) {
      return t.dataset.mpTab === initialHash;
    });
    activate(valid ? initialHash : "tierlist", false);

    return activate;
  }

  function initMousepadsPage() {
    const profile = DATA.profile || {};

    function renderAll() {
      const prefix = profile.displayName || "Faate";
      document.title = prefix + " - Mousepad Tierlist";

      const backLabel = document.getElementById("back-link-label");
      if (backLabel) backLabel.textContent = tr("Back");

      const setupLabel = document.getElementById("setup-link-label");
      if (setupLabel) setupLabel.textContent = "Setup";

      const tabTierlist = document.getElementById("mp-tab-tierlist");
      const tabGuide = document.getElementById("mp-tab-guide");
      if (tabTierlist) tabTierlist.textContent = tr("Tierlist");
      if (tabGuide) tabGuide.textContent = tr("Guide");

      const shortcut = document.getElementById("mp-guide-shortcut");
      if (shortcut) shortcut.textContent = tr("Understand the terms →");

      renderFooter(profile);
      renderMousepads();
      renderMousepadGuide();
    }

    initLangToggle(renderAll);
    renderAll();
    activateMousepadTabFn = initMousepadViewTabs();
  }

  // --------------------------------------------------------------------------
  // Bootstrap
  // --------------------------------------------------------------------------

  document.addEventListener("DOMContentLoaded", function () {
    const page = document.body.dataset.page;
    if (page === "links") {
      initLinksPage();
    } else if (page === "setup") {
      initSetupPage();
    } else if (page === "mousepads") {
      initMousepadsPage();
    }
  });
})();
