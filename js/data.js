/**
 * ============================================================================
 * FAATE - Central Site Data Configuration
 * ============================================================================
 * Everything displayed across index.html, setup.html, and mousepads.html is
 * controlled from this file. It uses the global `window.SITE_DATA` object
 * instead of `fetch()` so it works both on GitHub Pages and via file://.
 *
 * EDITING TIPS:
 * - Images: place files in `assets/` (e.g., `assets/avatar.webp`,
 *   `assets/mouse.webp`). If an image is missing, the site automatically
 *   renders a minimal dark placeholder with an SVG icon.
 * - Clickable peripheral cards: set `url` to a product or review link.
 *   Leave `url: ""` for informational cards.
 * - Available icons (`icon`):
 *   Social/Links: "setup", "code", "youtube", "github", "discord", "twitch",
 *                 "instagram", "x", "email", "globe", "link", "sparkles"
 *   Peripherals:  "mouse", "keyboard", "monitor", "mousepad", "iem",
 *                 "microphone", "audio", "headset", "webcam", "chair", "gear"
 *   PC Specs:     "cpu", "gpu", "motherboard", "ram", "storage", "psu",
 *                 "cooling", "case", "os"
 * ============================================================================
 */

window.SITE_DATA = {
  // --------------------------------------------------------------------------
  // 1. PROFILE (used in the home banner and setup sidebar)
  // --------------------------------------------------------------------------
  profile: {
    displayName: "Faate",
    prefixSymbol: "",
    location: "",
    // Short tagline shown below location (leave "" to hide)
    bio: "",
    // Place your avatar in assets/avatar.webp and banner in assets/header.webp
    avatar: "assets/avatar.webp?v=3",
    headerImage: "assets/header.webp",
    footerText: ""
  },

  // --------------------------------------------------------------------------
  // 2. SOCIALS (icon row on home and setup sidebar)
  //    Remove, reorder, or leave `url: ""` to hide an item.
  //    Use `copyText` instead of `url` for click-to-copy buttons.
  // --------------------------------------------------------------------------
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      icon: "instagram",
      url: "https://instagram.com/imfaate"
    },
    {
      id: "discord",
      label: "Discord",
      icon: "discord",
      copyText: "imfaate" // Copies username to clipboard on click
    },
    {
      id: "x",
      label: "X",
      icon: "x",
      url: "https://x.com/FaateRW"
    },
    {
      id: "email",
      label: "Email",
      icon: "email",
      copyText: "contatofaate@outlook.com"
    }
  ],

  // --------------------------------------------------------------------------
  // 3. MAIN LINKS - 2-Column Bento Grid (index.html)
  //    - `wide: true` spans both columns (2.1:1).
  //    - `bgImage`: background photo in `assets/` (falls back to #0D0D0F + icon).
  //    - `external: false` opens in the same tab (ideal for internal pages).
  // --------------------------------------------------------------------------
  links: [
    {
      title: "Setup",
      url: "setup.html",
      icon: "setup",
      bgImage: "assets/header.webp",
      wide: true,
      noFade: true,
      external: false
    },
    {
      title: "BetterVibranceGUI",
      url: "https://github.com/faate-dev/BetterVibranceGUI",
      icon: "code",
      bgImage: "assets/bettervibrancegui.png",
      fit: "backdrop",
      wide: false,
      external: true
    },
    {
      title: "Mousepad Tierlist",
      url: "mousepads.html",
      icon: "mousepad",
      bgImage: "assets/mousepadslist.webp",
      wide: false,
      external: false
    },
    {
      title: "Far Cry 3: Weather Mod",
      url: "https://www.nexusmods.com/farcry3/mods/497",
      icon: "sparkles",
      bgImage: "assets/weathermod.webp",
      wide: true,
      external: true
    }
  ],

  // --------------------------------------------------------------------------
  // 4. TAB: PERIPHERALS (card grid in setup.html)
  //    Set `image` to a path inside `assets/` when adding product photos.
  //    Setting `url` makes the entire card clickable.
  // --------------------------------------------------------------------------
  peripherals: [
    {
      category: "Mouse",
      name: "ATK Phantom Prime White",
      image: "assets/mouse.webp?v=2",
      icon: "mouse",
      url: "" // Optional: paste product URL here
    },
    {
      category: "Mousepad",
      name: "2000Fun x Artisan FX Zero (Yako Edition) XXL Soft",
      image: "assets/mousepad.webp",
      icon: "mousepad",
      url: ""
    },
    {
      category: "Keyboard",
      name: "IROK ND63 Pro (Custom)",
      image: "assets/keyboard.webp",
      icon: "keyboard",
      url: ""
    },
    {
      category: "Monitor",
      name: "Asus TUF 27\" IPS QHD 320Hz",
      image: "assets/monitor.webp",
      icon: "monitor",
      url: ""
    },
    {
      category: "IEM",
      name: "7Hz Salnotes Zero",
      image: "assets/headphone.webp",
      icon: "iem",
      url: ""
    },
    {
      category: "Dongle",
      name: "FiiO JA11",
      image: "assets/dongle.webp?v=2",
      icon: "audio",
      url: ""
    },
    {
      category: "Headset",
      name: "Fifine H9 Black",
      image: "assets/headset.webp",
      icon: "headset",
      url: ""
    },
    {
      category: "Microphone",
      name: "Fifine K669D",
      image: "assets/microphone.webp",
      icon: "microphone",
      url: ""
    },
    {
      category: "Audio interface",
      name: "Fifine SC-1",
      image: "assets/audio-interface.webp",
      icon: "audio",
      url: ""
    }
  ],

  // --------------------------------------------------------------------------
  // 5. TAB: PC SPECS (grid in setup.html)
  //    Edit freely with your PC hardware components.
  // --------------------------------------------------------------------------
  pcSpecs: [
    {
      category: "CPU",
      name: "AMD Ryzen 7 7800X3D",
      detail: "8 Cores / 16 Threads",
      image: "assets/specs/cpu.webp",
      icon: "cpu",
      url: ""
    },
    {
      category: "GPU",
      name: "Gigabyte RTX 5070 SFF Triple Fan",
      detail: "NVIDIA GeForce RTX 5070",
      image: "assets/specs/gpu.webp",
      icon: "gpu",
      url: ""
    },
    {
      category: "Motherboard",
      name: "ASRock B650M-HDV/M.2",
      detail: "AM5 / DDR5",
      image: "assets/specs/motherboard.webp",
      icon: "motherboard",
      url: ""
    },
    {
      category: "RAM",
      name: "1x16GB 5600MHz Kingston Fury",
      detail: "DDR5",
      image: "assets/specs/ram.webp",
      icon: "ram",
      url: ""
    },
    {
      category: "Storage",
      name: "1TB NVMe XrayDisk Pro",
      detail: "M.2 SSD",
      image: "assets/specs/storage.webp",
      icon: "storage",
      url: ""
    },
    {
      category: "PSU",
      name: "MSI MAG 650W",
      detail: "80+ Bronze",
      image: "assets/specs/psu.webp",
      icon: "psu",
      url: ""
    },
    {
      category: "Cooling",
      name: "DeepCool AK400 Plus",
      detail: "Air Cooler",
      image: "assets/specs/cooling.webp?v=2",
      icon: "cooling",
      url: ""
    },
    {
      category: "Case",
      name: "Mancer Goblin V1 Black",
      detail: "Micro-ATX",
      image: "assets/specs/case.webp?v=3",
      icon: "case",
      url: ""
    },
    {
      category: "Fans",
      name: "Thermalright TL-S12",
      detail: "Case Fans",
      image: "assets/specs/fans.webp",
      icon: "cooling",
      url: ""
    }
  ],

  // --------------------------------------------------------------------------
  // 6. TAB: PER-GAME SETTINGS (setup.html)
  //    Add another object to `settingsGames` with `id`, `name`, `icon`,
  //    and `tabs` whenever you want to add another game.
  //    Available game icons: "valorant", "cs2", "apex", "fortnite", "gear"
  // --------------------------------------------------------------------------
  settingsGames: [
    {
      id: "valorant",
      name: "Valorant",
      icon: "valorant",
      tabs: [
        {
          id: "config",
          label: "Config",
          groups: [
            {
              group: "Mouse",
              icon: "mouse",
              columns: 4,
              items: [
                { label: "DPI", value: "1600" },
                { label: "Sensitivity", value: "0.175" },
                { label: "Scoped sensitivity", value: "1" },
                { label: "Hz", value: "2000 (with Motion Sync)" }
              ]
            }
          ]
        },
        {
          id: "graphics",
          label: "Graphics",
          groups: [
            {
              group: "Display & Video",
              icon: "monitor",
              columns: 2,
              items: [
                { label: "Resolution", value: "2560 × 1440", note: "320 Hz Native" },
                {
                  label: "Vibrance / Gamma",
                  value: "BetterVibranceGUI",
                  url: "https://github.com/faate-dev/BetterVibranceGUI"
                },
                { label: "NVIDIA Reflex", value: "ON + Boost" },
                { label: "Multithreaded rendering", value: "ON" },
                { label: "Enemy highlight color", value: "Yellow (Deuteranopia)" },
                { label: "Anti-aliasing", value: "MSAA 4x" }
              ]
            }
          ]
        }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 7. MOUSEPAD TIERLIST & REVIEWS (mousepads.html)
  // --------------------------------------------------------------------------
  mousepads: [
    {
      tier: "S+",
      name: "Artisan Hayate Otsu (v2)",
      image: "assets/mousepadtierlist/artisanhayateotsuv1v2.webp",
      surface: "Híbrido",
      profile: "Balance",
      texture: "Micro-texturizada",
      consistency: "Alta",
      recommendedHardness: "XSoft, Soft, Mid",
      initialSpeed: 5.5,
      dynamicSpeed: 6,
      stoppingPower: 4,
      stoppingMethod: "Superfície",
      intro: "Versão melhorada do Artisan Hayate Otsu original, corrigindo os problemas de desgaste e acúmulo de energia estática da primeira versão, usando as \"Conductive threads\" (mesma fibra utilizada no Artisan Key83).",
      initialFrictionNotes: "A fricção inicial do Otsu é muito bem balanceada, e esse é o motivo de existirem relatos que dizem que o Hayate Otsu é mais rápido que o Artisan Zero, de fato para começar o movimento e para micro-ajustes o Hayate Otsu é mais pesado/lento que o Artisan Zero.",
      stoppingNotes: "O poder de parada do Otsu ficou um pouco melhor nessa nova versão, mas ainda não é muito, o interessante é que a velocidade dinâmica do mousepad é semelhante à fricção inicial, o que dá uma sensação de equilíbrio bem forte. Isso faz do Otsu pra mim uma ótima opção para jogos mistos que tenham momentos de flicks e momentos de tracking.",
      baseStitching: "Costura Artisan: Impecável e abaixo da superfície.\nBase: Poron Japonês (XSoft e Soft com 4mm de espessura; Mid com 3mm de espessura).",
      buyingRecommendation: "XSoft (adiciona poder de parada, e no caso do Otsu ele não tem muito então fica bom)\nSoft (meio-termo)\nMid (foco total em consistência)\n\nTamanho: XL (42x49cm) e XXL (50x49cm)",
      conclusion: "Ele é ainda mais balanceado que o Hien, sendo mais controlado que ele pra jogos como CS e Valorant por ser um pouco mais lento, e também corrige algumas reclamações do Hien, como a de ser muito áspero e de ter diferença nos eixos X/Y (não que o Otsu não tenha, mas é menos). A Artisan também consertou a durabilidade e a resistência à umidade que eram problemáticas na primeira versão, então é um mousepad quase sem defeitos e que serve pra tudo.\n\nContras: a superfície ficou mais fina e levemente mais abrasiva em comparação ao Hayate Otsu original (v1), além da falta de stopping power nas bases Soft e Mid; caso seu foco seja jogos de flick/FPS tático, você pode acabar estranhando. No fim eu diria que o Otsu é um mousepad safe, ele não é rápido demais, nem lento demais, não é liso na pele mas também não é muito abrasivo, um meio termo em basicamente tudo.",
      en: {
        recommendedHardness: "XSoft, Soft, Mid",
        intro: "Improved version of the original Artisan Hayate Otsu, fixing the wear and static buildup issues of the first version by using \"Conductive threads\" (the same fiber used in the Artisan Key83).",
        initialFrictionNotes: "The Otsu's initial friction is very well balanced, which is why some people claim the Hayate Otsu is faster than the Artisan Zero; in reality, to initiate a movement and make micro-adjustments, the Hayate Otsu feels heavier/slower than the Artisan Zero.",
        stoppingNotes: "The Otsu's stopping power improved a bit in this new version, though it is still not very high. What makes it interesting is that its dynamic speed feels very similar to its initial friction, creating a strong sense of balance. That makes the Otsu a great option for me in mixed games that combine flicks and tracking.",
        baseStitching: "Artisan stitching: Flawless and sitting below the surface.\nBase: Japanese Poron (XSoft and Soft at 4mm thickness; Mid at 3mm thickness).",
        buyingRecommendation: "XSoft (adds stopping power, and in the Otsu's case it does not have much so it works well)\nSoft (middle ground)\nMid (total focus on consistency)\n\nSize: XL (42x49cm) and XXL (50x49cm)",
        conclusion: "It is even more balanced than the Hien, feeling more controlled for games like CS and Valorant by being slightly slower, and it also fixes several complaints about the Hien, such as excessive roughness and X/Y axis difference (not that the Otsu has none, but it has less). Artisan also fixed the durability and humidity resistance that were problematic on the first version, making it an almost flawless all-rounder.\n\nCons: the surface became thinner and slightly more abrasive compared to the original Hayate Otsu (v1), along with the lack of stopping power on the Soft and Mid bases; if your focus is flick-heavy or tactical FPS games, it might feel unusual at first. In the end, I would call the Otsu a safe mousepad: neither too fast nor too slow, not skin-smooth yet not overly abrasive, hitting the middle ground in basically everything."
      }
    },
    {
      tier: "S+",
      name: "Artisan Hien",
      image: "assets/mousepadtierlist/artisanhien.webp",
      surface: "Híbrido",
      profile: "Speed",
      texture: "Áspera / Abrasiva",
      consistency: "Alta",
      recommendedHardness: "Soft",
      initialSpeed: 7,
      dynamicSpeed: 7,
      stoppingPower: 5,
      stoppingMethod: "Textura Abrasiva",
      intro: "O Hien é um mousepad híbrido Speed, com uma superfície bem áspera e super resistente à umidade e ao uso.",
      initialFrictionNotes: "A velocidade inicial do Hien é bem rápida, o que facilita muito para começar um movimento e para microajustes. Passa bastante o feeling de mousepad speed e pode levar um tempo para se acostumar, não sendo uma boa escolha para FPS tático pra todo mundo.",
      stoppingNotes: "Surpreendentemente, a superfície do Hien tem muito poder de parada. Isso tem a ver com o seu material e com sua abrasividade, e faz dele, pra mim, o mousepad mais divertido de jogar, porque ele te dá uma liberdade gigante, mas quando você precisa dele, ele te ajuda a parar o mouse.",
      baseStitching: "Costura Artisan: Impecável e abaixo da superfície.\nBase: Poron Japonês (XSoft e Soft com 4mm de espessura; Mid com 3mm de espessura).",
      buyingRecommendation: "Soft (meio-termo)\nMid (foco total em consistência)\nNão recomendo XSoft, deixa o Hien ainda mais abrasivo do que já é.\n\nTamanho: XL (42x49cm) e XXL (50x49cm)",
      conclusion: "Pelo poder de parada alto, ele vai muito bem com praticamente qualquer jogo e em qualquer situação e até pode ser chamado de um mousepad balanceado. Conta com o ponto fortíssimo de ser um tanque de guerra contra a umidade e em durabilidade (Soft e XSoft, o Mid tem durabilidade pior).\n\nContras: a superfície super abrasiva, que pode incomodar e também machucar sua pele dependendo de quão sensível ela é, e também a velocidade: mesmo tendo bastante poder de parada, quem estiver acostumado com algo lento pode levar um bom tempo pra se acostumar, afinal o Hien tem sim um DNA de mousepad speed.",
      en: {
        recommendedHardness: "Soft",
        intro: "The Hien is a Speed hybrid mousepad with a very rough surface and outstanding resistance to humidity and wear.",
        initialFrictionNotes: "The Hien's initial speed is very fast, making it very easy to start a movement and make micro-adjustments. It gives a strong speed-pad feel and can take some time to get used to, making it not the ideal pick for everyone in tactical FPS.",
        stoppingNotes: "Surprisingly, the Hien's surface has a lot of stopping power. That comes down to its material and abrasiveness, and for me it makes it the most fun mousepad to play on: it gives you huge freedom of movement, yet when you need it, it helps you stop the mouse.",
        baseStitching: "Artisan stitching: Flawless and sitting below the surface.\nBase: Japanese Poron (XSoft and Soft at 4mm thickness; Mid at 3mm thickness).",
        buyingRecommendation: "Soft (middle ground)\nMid (total focus on consistency)\nI do not recommend XSoft, it makes the Hien even more abrasive than it already is.\n\nSize: XL (42x49cm) and XXL (50x49cm)",
        conclusion: "Thanks to its high stopping power, it performs very well in almost any game and situation and can even be called a balanced mousepad. It also has the huge strength of being built like a tank against humidity and durability (Soft and XSoft; Mid has worse durability).\n\nCons: the very abrasive surface, which can feel uncomfortable or hurt sensitive skin, and the speed: even with plenty of stopping power, anyone used to slow pads may take quite a while to adapt, since the Hien truly has speed-pad DNA."
      }
    },
    {
      tier: "S",
      name: "Artisan Zero",
      image: "assets/mousepadtierlist/artisanzero.webp",
      surface: "Pano",
      profile: "Balance",
      texture: "Texturizada",
      consistency: "Meio-termo",
      recommendedHardness: "Mid ou Soft",
      initialSpeed: 6,
      dynamicSpeed: 5,
      stoppingPower: 6,
      stoppingMethod: ["Superfície", "Textura Abrasiva"],
      intro: "O Zero é um mousepad de pano muito bem equilibrado, o mais vendido e o mais famoso da Artisan.",
      initialFrictionNotes: "A velocidade inicial do Zero é bem rápida para um mousepad considerado control. Ele praticamente não te ajuda a fazer micro-ajustes e deixa sua mira livre, também é muito fácil de começar um movimento.",
      stoppingNotes: "O Zero tem a velocidade dinâmica consideravelmente mais lenta que a inicial, e isso combinado com a superfície texturizada te ajuda bastante a parar o mouse e dá bastante controle pra um mousepad que ao mesmo tempo tem sensação de ser bem rápido (por conta da velocidade inicial).",
      baseStitching: "Costura Artisan: Impecável e abaixo da superfície.\nBase: Poron Japonês (XSoft e Soft com 4mm de espessura; Mid com 3mm de espessura).",
      buyingRecommendation: "Soft (meio-termo)\nMid (foco total em consistência)\nNão recomendo XSoft, deixa o Zero ainda mais abrasivo do que já é.\n\nTamanho: XL (42x49cm) e XXL (50x49cm)",
      conclusion: "O Artisan Zero é o coringa dos mousepads de pano, ele vai bem em tudo e raramente desagrada. O ponto mais forte dele é a diferença entre a velocidade dinâmica e a inicial: enquanto a velocidade inicial é bem rápida (o suficiente pra te dar controle total dos microajustes), a dinâmica é mais controlada, e juntamente com a maciez da superfície e da base (Soft e XSoft) faz com que ele seja super controlável para flicks longos e situações que precisem de stopping power. Essa combinação é maravilhosa e deixa ele bem no limite de ser um mousepad divertido de jogar, mas sem ser rápido nem incontrolável demais; mesmo assim, acho que a velocidade inicial dele é rápida o suficiente pra não agradar quem realmente busca um mousepad control (o que, sinceramente, não acho que o Zero seja, ele é mais um meio-termo).\n\nContras: a superfície que, por mais que tenha uma sensação muito semelhante a pano, é até que bem abrasiva; isso ajuda no stopping power, mas pode ser um grande incômodo, inclusive pra mim é: a superfície do Zero é extremamente desconfortável pra mim (até mais desconfortável que a do Hien, que é conhecido como lixa) e isso juntamente com o fato do Zero não ser compatível com 90% dos manguitos acaba te obrigando a lidar com a superfície dele ou a comprar um manguito específico pra ele (como o Type Zero da DoctorMouse). O segundo contra fica para a resistência à umidade do Zero, que não é nada demais, ou seja, tem dias que ele pode ficar mais lento ou mais rápido dependendo da umidade, e ele lida muito mal com sujeira (suja relativamente rápido e cria slow spots na superfície) e principalmente com pelos: se você tiver gato ou cachorro em casa, é complicado ter ele porque os pelos grudam dentro da trama do mousepad de um jeito tão preso que pra tirar só usando uma pinça.",
      en: {
        recommendedHardness: "Mid or Soft",
        intro: "The Zero is a very well-balanced cloth mousepad, Artisan's best-selling and most famous pad.",
        initialFrictionNotes: "The Zero's initial speed is very fast for a mousepad considered a control pad. It practically gives you no assistance on micro-adjustments and leaves your aim free, while also making it very easy to initiate a movement.",
        stoppingNotes: "The Zero has a considerably slower dynamic speed than its initial speed, and combined with its textured surface this helps a lot with stopping the mouse and gives plenty of control for a pad that at the same time feels quite fast (due to its initial speed).",
        baseStitching: "Artisan stitching: Flawless and sitting below the surface.\nBase: Japanese Poron (XSoft and Soft at 4mm thickness; Mid at 3mm thickness).",
        buyingRecommendation: "Soft (middle ground)\nMid (total focus on consistency)\nI do not recommend XSoft, it makes the Zero even more abrasive than it already is.\n\nSize: XL (42x49cm) and XXL (50x49cm)",
        conclusion: "The Artisan Zero is the wildcard of cloth mousepads: it works well in everything and rarely disappoints. Its strongest point is the contrast between dynamic speed and initial speed: while initial speed is quite fast (enough to give you full control over micro-adjustments), dynamic speed is more controlled, which together with the softness of the surface and base (Soft and XSoft) makes it super controllable for long flicks and situations demanding stopping power. That combination is wonderful and puts it right on the sweet spot of being fun to play on without being overly fast or uncontrollable; even so, I think its initial speed is fast enough that it may not satisfy someone looking for a true control pad (which, honestly, I do not think the Zero is; it sits more in the middle ground).\n\nCons: the surface, which even though it feels very cloth-like is surprisingly abrasive. That helps stopping power, but it can be a big annoyance, and for me it really is: I find the Zero's surface extremely uncomfortable (even more uncomfortable than the Hien, which is known for feeling like sandpaper). Combined with the fact that the Zero is incompatible with 90% of arm sleeves, it essentially forces you to put up with the surface or buy a sleeve specifically made for it (such as the Type Zero from DoctorMouse). The second downside is the Zero's humidity resistance, which is nothing special: on some days it can feel slower or faster depending on humidity, and it handles dirt very poorly (picking up grime relatively fast and developing slow spots on the surface), and especially pet hair: if you have a cat or dog at home it is tough to own, because hair gets stuck so tightly inside the weave that you need tweezers to pull it out."
      }
    },
    {
      tier: "S",
      name: "Artisan Raiden",
      image: "assets/mousepadtierlist/artisanraiden.webp",
      surface: "Pano",
      profile: "Speed",
      texture: "Lisa",
      consistency: "Meio-termo",
      recommendedHardness: "XSoft (se quiser stopping power)",
      initialSpeed: 8.5,
      dynamicSpeed: 8.5,
      stoppingPower: 1.5,
      stoppingMethod: "Nenhum",
      intro: "O Raiden é o mousepad mais rápido da Artisan. Ele tem uma superfície com sensação de seda de tão lisa que é. Ele não te ajuda em nada na hora de mirar, deixando tudo na sua mão, perfeito pra aimtrainers ou jogos mais rápidos.",
      initialFrictionNotes: "A velocidade inicial do Raiden é muito rápida, passando uma sensação completa de liberdade e velocidade na hora de mexer o mouse, juntamente com a sensação de mira \"flutuante\" (seria a sensação de que sua mira está sempre em movimento, semelhante aos discos de hockey de mesa, como exemplo, que praticamente flutuam).",
      stoppingNotes: "A velocidade dinâmica é igualmente rápida, ótima para trackings longos e contínuos; já o poder de parada é praticamente inexistente. Cabe a você parar o mouse com sua mão/braço.",
      baseStitching: "Costura Artisan: Impecável e abaixo da superfície.\nBase: Poron Japonês (XSoft e Soft com 4mm de espessura; Mid com 3mm de espessura).",
      buyingRecommendation: "XSoft (adiciona poder de parada, que para o Raiden cai muito bem, e deixa ele mais confortável ainda)\nSoft (meio-termo)\nMid (foco total em consistência)\n\nTamanho: XL (42x49cm) e XXL (50x49cm)",
      conclusion: "O Artisan Raiden é um ótimo mousepad, porém é de fato bem rápido e não traz formas alternativas de se obter stopping power (apenas se você tiver o modelo XSoft). Para jogos de tracking, jogar com ele é uma experiência absurda. Para FPS táticos, é possível desempenhar bem com ele, porém ele não vai te ajudar e você vai ter que compensar tendo uma ótima mira. Pra aimtrainers, é o melhor pad do mercado.",
      en: {
        recommendedHardness: "XSoft (if you want stopping power)",
        intro: "The Raiden is Artisan's fastest mousepad. Its surface feels as smooth as silk. It gives you zero aiming assistance and leaves everything in your hands, making it ideal for aim trainers or faster-paced games.",
        initialFrictionNotes: "The Raiden's initial speed is very fast, giving a complete sense of freedom and speed when moving the mouse, along with a \"floating\" aim feel (the sensation that your crosshair is always in motion, similar to an air hockey puck gliding effortlessly).",
        stoppingNotes: "Dynamic speed is equally fast, making it great for long continuous tracking, while stopping power is practically non-existent. It is up to you to stop the mouse with your hand and arm.",
        baseStitching: "Artisan stitching: Flawless and sitting below the surface.\nBase: Japanese Poron (XSoft and Soft at 4mm thickness; Mid at 3mm thickness).",
        buyingRecommendation: "XSoft (adds stopping power, which pairs very well with the Raiden and makes it even more comfortable)\nSoft (middle ground)\nMid (total focus on consistency)\n\nSize: XL (42x49cm) and XXL (50x49cm)",
        conclusion: "The Artisan Raiden is a great mousepad, though it really is very fast and offers no built-in way to get extra stopping power (unless you buy the XSoft version). For tracking games, playing on it feels incredible. In tactical FPS you can still perform well, but it will not help you stop and you will have to compensate with strong aim. For aim trainers, it is the best pad on the market."
      }
    },
    {
      tier: "A",
      name: "Artisan Hayate Otsu (v1)",
      image: "assets/mousepadtierlist/artisanhayateotsuv1v2.webp",
      surface: "Híbrido",
      profile: "Balance",
      texture: "Micro-texturizada",
      consistency: "Meio-termo",
      recommendedHardness: "XSoft",
      initialSpeed: 5.5,
      dynamicSpeed: 6.5,
      stoppingPower: 4.5,
      stoppingMethod: "Superfície",
      intro: "O Otsu v1 é o equilíbrio perfeito entre speed e control nos mousepads híbridos. Diferente do Hien, ele não puxa tanto pro lado speed e se mantém no meio.",
      initialFrictionNotes: "A superfície do Hayate Otsu passa uma sensação mais solta que a do Zero, por mais que muitos falem que o Zero seja mais rápido. Isso acontece porque o Zero é texturizado e acaba ajudando no poder de parada, enquanto o Otsu é mais liso e acaba não possuindo esse poder de parada adicional.",
      stoppingNotes: "O poder de parada do Otsu é bem mediano; ele não te ajuda realmente a parar o mouse e deixa aquela sensação de que o mouse está sempre em movimento. Isso é bom pra jogos rápidos e de tracking, mas pode ser estranho pra jogos mais lentos como CS e Valorant.",
      baseStitching: "Costura Artisan: Impecável e abaixo da superfície.\nBase: Poron Japonês (XSoft e Soft com 4mm de espessura; Mid com 3mm de espessura).",
      buyingRecommendation: "XSoft (adiciona poder de parada, e no caso do Otsu v1 ele também não tem muito então fica bom)\nSoft (meio-termo)\nMid (foco total em consistência)\n\nTamanho: XL (42x49cm) e XXL (50x49cm)",
      conclusion: "O Otsu é um bom pad, mas com bastante problemas. A Artisan anunciou ele como um Hien novo e melhorado, mas ele acabou sendo muito diferente do Hien e tendo muitos pontos negativos.\n\nContras: o primeiro de todos é o poder de parada; mesmo sendo mais lento que o Hien, muitas pessoas acabam achando que ele tem um poder de parada pior, porque o Otsu não é tão texturizado quanto o Hien. O outro problema é a durabilidade: novamente comparando com o Hien, o Otsu v1 é menos durável e menos resistente à umidade. Eu não recomendo pegar esse mousepad a não ser que esteja em uma boa promoção. Caso for pegar, recomendo fortemente o modelo XSoft, que é o único que retorna um poder de parada semelhante ao Hien.",
      en: {
        recommendedHardness: "XSoft",
        intro: "The Otsu v1 sits right in the balance between speed and control among hybrid mousepads. Unlike the Hien, it does not lean as far toward speed and stays right in the middle.",
        initialFrictionNotes: "The Hayate Otsu's surface feels looser than the Zero, even though many say the Zero is faster. That happens because the Zero is more textured and helps with stopping power, whereas the Otsu is smoother and lacks that extra stopping bite.",
        stoppingNotes: "The Otsu's stopping power is fairly average; it does not really help you brake the mouse and leaves a constant feeling of motion. That feels good for fast tracking games, though it can feel strange in slower titles like CS and Valorant.",
        baseStitching: "Artisan stitching: Flawless and sitting below the surface.\nBase: Japanese Poron (XSoft and Soft at 4mm thickness; Mid at 3mm thickness).",
        buyingRecommendation: "XSoft (adds stopping power, and in the Otsu v1's case it does not have much either so it works well)\nSoft (middle ground)\nMid (total focus on consistency)\n\nSize: XL (42x49cm) and XXL (50x49cm)",
        conclusion: "The Otsu v1 is a decent pad, but it comes with quite a few issues. Artisan marketed it as a new and improved Hien, yet it turned out very different and brought notable drawbacks.\n\nCons: first is stopping power; even though it is slower than the Hien, many players feel its stopping power is worse because the Otsu is not as textured. The second issue is durability: compared to the Hien, the Otsu v1 wears down faster and is less resistant to humidity. I would not recommend picking this one up unless it is on a steep discount. If you do get it, I strongly recommend the XSoft base, as it is the only version that brings back stopping power similar to the Hien."
      }
    },
    {
      tier: "A",
      name: "Lethal Gaming Gear Saturn Pro",
      image: "assets/mousepadtierlist/saturnpro.webp",
      surface: "Pano",
      profile: "Control",
      texture: "Micro-texturizada",
      consistency: "Lamacento",
      recommendedHardness: "",
      initialSpeed: 4.5,
      dynamicSpeed: 4,
      stoppingPower: 7,
      stoppingMethod: "Superfície",
      intro: "O Saturn Pro é um cloth control, sendo uma alternativa ao Artisan Zero.",
      initialFrictionNotes: "A velocidade inicial do Saturn é até que alta para um pad control, sendo relativamente fácil começar um movimento nele.",
      stoppingNotes: "A velocidade dinâmica do Saturn Pro é baixa, e é ela a responsável por dar o aspecto de control ao mousepad. Ela vem acompanhada de um ótimo poder de parada, perfeito pra flicks difíceis.",
      baseStitching: "Em qualidade esse mousepad é uns 85% de um Artisan. A costura não é tão boa, mas é abaixo da superfície, e a base gruda pior que um Artisan Soft/XSoft (se parece mais com um Poron Mid).",
      buyingRecommendation: "XSoft (poder de parada)\nSoft (meio-termo)\nMid (foco total em consistência)\n\nTamanho: XL (42x49cm) ou XLSQ (50x50cm)",
      conclusion: "O Saturn Pro é uma alternativa ao Artisan Zero, porém eles acabam jogando em times diferentes. Eu realmente acredito que o Artisan Zero é um mousepad balanceado (e não control), mas não dá pra dizer o mesmo do Saturn. A velocidade inicial dele é mais lenta que a do Zero, mas ainda herda aquela diferença da velocidade inicial ser mais rápida que a dinâmica; e falando da velocidade dinâmica, a do Saturn é bem mais baixa, começando a dar a sensação do mousepad estar segurando o seu mouse.\n\nContras: a baixa resistência à umidade e o formato da fibra fazem com que ele seja um mousepad lamacento, que quanto mais você vai usando, mais lento ainda ele vai ficando. Sendo assim, acho que é até mais viável comparar o Saturn Pro com o Type99 da Artisan (eles se parecem mais), mas caso insista em comparar com o Zero saiba que ele é bem mais lento, mas também é bem menos abrasivo pra pele.",
      en: {
        recommendedHardness: "",
        intro: "The Saturn Pro is a cloth control pad serving as an alternative to the Artisan Zero.",
        initialFrictionNotes: "The Saturn's initial speed is fairly high for a control pad, making it relatively easy to initiate a movement on it.",
        stoppingNotes: "The Saturn Pro's dynamic speed is low, and that is what gives the mousepad its control character. It comes paired with great stopping power, ideal for difficult flicks.",
        baseStitching: "In build quality this pad is roughly 85% of an Artisan. The stitching is not quite as good, though it sits below the surface, and the base sticks worse than an Artisan Soft/XSoft (closer to Poron Mid).",
        buyingRecommendation: "XSoft (stopping power)\nSoft (middle ground)\nMid (total focus on consistency)\n\nSize: XL (42x49cm) or XLSQ (50x50cm)",
        conclusion: "The Saturn Pro is an alternative to the Artisan Zero, though they end up playing in different leagues. I genuinely believe the Artisan Zero is a balanced mousepad (not a control pad), whereas the same cannot be said for the Saturn. Its initial speed is slower than the Zero, yet it still inherits that gap where initial speed is faster than dynamic speed; and speaking of dynamic speed, the Saturn's is noticeably lower, starting to give that feeling of the pad holding back your mouse.\n\nCons: low humidity resistance and the weave structure make it a muddy pad that keeps getting even slower the more you use it. Because of that, it makes more sense to compare the Saturn Pro to the Artisan Type99 (they are much closer), though if you still compare it against the Zero, know that it is much slower while also being far less abrasive against the skin."
      }
    },
    {
      tier: "A",
      name: "Lethal Gaming Gear Neptune Pro",
      image: "assets/mousepadtierlist/neptunepro.webp",
      surface: "Híbrido",
      profile: "Speed",
      texture: "Micro-texturizada",
      consistency: "Meio-termo",
      recommendedHardness: "",
      initialSpeed: 8,
      dynamicSpeed: 7.5,
      stoppingPower: 2.5,
      stoppingMethod: "Superfície",
      intro: "Mousepad Speed micro-texturizado da LGG.",
      initialFrictionNotes: "A velocidade inicial do Neptune é extremamente alta (rápida), dando uma boa sensação de liberdade e velocidade na hora de começar um movimento com o mouse.",
      stoppingNotes: "O Neptune tem uma velocidade dinâmica relativamente baixa para um mousepad speed, e isso deixa o poder de parada dele bem decente, sendo levemente mais controlado que o do Artisan Raiden.\n\nO Neptune tem uma superfície que eles chamam de \"micro-texturizada\", o que faz com que ele tenha na pele uma sensação completamente diferente do Raiden (que tem uma superfície tão lisa que parece seda). Imagine que o Hien se pareça com uma lixa grossa; o Neptune, por outro lado, parece uma lixa muito fina (lembra bastante o Kurosun Ninja v1) e, apesar de ter uma sensação completamente diferente na pele, ele ainda é muito confortável. A micro-textura adiciona um bom poder de parada e controle ao mousepad, e eu acho que esse é o ponto forte do Neptune: ele é um mousepad speed, mas a velocidade dele fica bem no limite; antes de chegar no ponto de ser tão rápido que a sua mira fique \"flutuante\" ou \"sabonete\", o Neptune para um pouquinho antes, e isso faz dele uma opção muito melhor pra diferentes cenários, deixando ele muito mais viável para Valorant/CS do que o Raiden.",
      baseStitching: "Em qualidade esse mousepad é uns 85% de um Artisan. A costura não é tão boa, mas é abaixo da superfície, e a base gruda pior que um Artisan Soft/XSoft (se parece mais com um Poron Mid). Se estiver tendo problemas com a base, é recomendável umedecer levemente a mesa ou a base antes de colocar o mousepad, desse jeito ele fica bem colado e só vai sair se você realmente quiser tirar.",
      buyingRecommendation: "",
      conclusion: "O Neptune é, pra mim, o único mousepad da LGG que eu acabei preferindo a um Artisan. Não foi por qualidade de construção, pois nesse quesito a Artisan ainda é muito superior, mas sim pela superfície. O Neptune tem uma superfície que eles chamam de \"micro-texturizada\" e de fato a sensação é bem essa: imagine que o Hien se pareça com uma lixa grossa; o Neptune, por outro lado, parece uma lixa muito fina e, sendo sincero, bem confortável mesmo, praticamente tanto quanto o Raiden, mas sem ter o problema de ser feito de pano e grudar muito na mão ou ficar lento muito rápido. Esse mousepad lembra bastante o Kurosun Ninja v1, mas sem aparentar que vai durar apenas alguns meses. Ele vai ótimo em aimtrainers, mas por ter um pouco a mais de poder de parada também vai melhor que o Raiden em outros jogos. Grande acerto da LGG nos pads Speed.",
      en: {
        recommendedHardness: "",
        intro: "LGG's micro-textured Speed mousepad.",
        initialFrictionNotes: "The Neptune's initial speed is extremely high (fast), giving a great sense of freedom and speed when initiating a mouse movement.",
        stoppingNotes: "The Neptune has relatively low dynamic speed for a speed mousepad, which gives it surprisingly decent stopping power, making it slightly more controlled than the Artisan Raiden.\n\nThe Neptune features what LGG calls a \"micro-textured\" surface, giving it a completely different feel on the skin compared to the Raiden (whose surface is so smooth it feels like silk). Imagine the Hien feeling like coarse sandpaper; the Neptune, by contrast, feels like ultra-fine sandpaper (very reminiscent of the Kurosun Ninja v1), and despite feeling completely different against the skin it is still very comfortable. The micro-texture adds solid stopping power and control, and I think that is the Neptune's biggest strength: it is a speed pad sitting right on the sweet spot before becoming so fast that your aim feels \"floating\" or \"soapy\", stopping just short of that line and making it far better across different scenarios and much more viable for Valorant/CS than the Raiden.",
        baseStitching: "In build quality this pad is roughly 85% of an Artisan. The stitching is not quite as good, though it sits below the surface, and the base sticks worse than an Artisan Soft/XSoft (closer to Poron Mid). If you have trouble getting the base to stick, lightly dampening the desk or the bottom of the pad before placing it keeps it firmly locked in place until you actually want to move it.",
        buyingRecommendation: "",
        conclusion: "The Neptune is, for me, the only LGG pad I ended up preferring over an Artisan. Not for build quality, where Artisan is still far ahead, but because of the surface. LGG calls it \"micro-textured\" and that describes it well: if the Hien feels like coarse sandpaper, the Neptune feels like ultra-fine sandpaper and is genuinely comfortable, almost as much as the Raiden, without cloth drawbacks like skin sticking or slowing down quickly. It reminds me a lot of the Kurosun Ninja v1, just without feeling like it will only last a few months. It is great in aim trainers, and thanks to that bit of extra stopping power it also beats the Raiden in regular games. A big win from LGG for speed pads."
      }
    },
    {
      tier: "A",
      name: "Musashi Gear Void V2",
      image: "assets/mousepadtierlist/musashigearvoidv2.webp",
      surface: "Pano",
      profile: "Control",
      texture: "Texturizada",
      consistency: "Alta",
      recommendedHardness: "",
      initialSpeed: 4.5,
      dynamicSpeed: 4,
      stoppingPower: 7.5,
      stoppingMethod: ["Superfície", "Textura Abrasiva"],
      intro: "O Void v2 é um mousepad control inspirado no Zowie GSR-SE, com a diferença de ter a base rígida Mid (com 3mm de espessura), ser bem maior com 50x50cm de tamanho e possuir uma artwork temática inspirada em Vagabond.",
      initialFrictionNotes: "A velocidade inicial do Void é lenta, porém levemente mais rápida que o comum dos mousepads control, te dando uma liberdade extra, mas não muita coisa: ainda dá pra sentir o mousepad te segurar nos micro-ajustes, mas ao menos pra começar o movimento ela é sim levemente mais rápida.",
      stoppingNotes: "A velocidade dinâmica do Void é o esperado de um mousepad control: ela dá uma boa segurada no mouse e pode começar a dificultar o tracking, porém ajuda bastante a parar o mouse e em flicks no geral; isso somado com a superfície levemente abrasiva faz com que ele mostre seu lado control.",
      baseStitching: "A costura é impecável e abaixo da superfície do pad. A base é de borracha, mas é uma borracha melhor que a normalmente usada em mousepads e gruda um pouco mais na mesa (é melhor, mas não chega aos pés do Poron).",
      buyingRecommendation: "Apenas disponível em 50x50cm e 3mm de espessura (Mid).",
      conclusion: "O Void v2 triunfa no quesito consistência, não só por ser de base rígida, e sim por ter uma superfície extremamente resistente à umidade. Nos meus usos eu não consegui criar nenhum slowspot nele (que no Zero é comum após alguns meses); isso combinado com a sua velocidade faz dele, pra mim, a escolha perfeita para jogos como CS/Valorant, já que ele fica bem no limite do controle sem passar pro lado de ser algo lamacento e que parece que você está brigando com o mousepad pra mexer o mouse.\n\nContras: a superfície dele é levemente abrasiva, eu diria que não tanto quanto o Artisan Zero, mas também não é o completo oposto; pode sim incomodar certas peles, e também faz dele um mousepad que não vai bem com qualquer manguito. Agora o ponto principal que quase mata esse mousepad completamente é o custo-benefício: ele custa o preço de um Artisan mas NÃO TEM base de Poron, e é comum na minha mesa ele não grudar e ficar andando durante o jogo. Pra mim, pelo preço, isso é inaceitável, mas caso você consiga um em promoção ou de segunda mão no precinho, com certeza vale a pena. Por mais que ele tenha esse ponto negativo gigantesco, eu ainda sou muito fã da superfície dele e pra mim fez com que todos os outros mousepads control ficassem lamacentos e inutilizáveis.",
      en: {
        recommendedHardness: "",
        intro: "The Void v2 is a control mousepad inspired by the Zowie GSR-SE, with the difference of having a firm Mid base (3mm thick), being much larger at 50x50cm, and featuring Vagabond-inspired themed artwork.",
        initialFrictionNotes: "The Void's initial speed is slow, though slightly faster than what is typical for control mousepads, giving you a touch of extra freedom. Not by much, as you can still feel the pad holding you back on micro-adjustments, but at least for initiating movement it is indeed slightly quicker.",
        stoppingNotes: "The Void's dynamic speed is what you would expect from a control mousepad: it holds the mouse back quite firmly and can start making tracking harder, yet it helps a lot with stopping the mouse and landing flicks in general; combined with its slightly abrasive surface, this really brings out its control nature.",
        baseStitching: "The stitching is flawless and sits below the pad's surface. The base is rubber, though a better rubber than what is usually used on mousepads and it grips the desk a bit better (it is an improvement, though nowhere near Poron).",
        buyingRecommendation: "Only available in 50x50cm and 3mm thickness (Mid).",
        conclusion: "The Void v2 excels in consistency, not just because of its firm base, but because of an extremely humidity-resistant surface. In my time with it I could not wear any slow spots into it (something common on the Zero after a few months); combined with its speed, that makes it, for me, the ideal choice for games like CS/Valorant, as it sits right on the edge of control without turning into a muddy swamp where you feel like you are fighting the mousepad just to move your mouse.\n\nCons: its surface is slightly abrasive, not quite as much as the Artisan Zero in my opinion, yet not the complete opposite either; it can still irritate sensitive skin and does not pair well with every arm sleeve. Now, the main issue that almost ruins this mousepad completely is value for money: it costs as much as an Artisan yet does NOT have a Poron base, and on my desk it commonly fails to stick and slides around mid-game. At this price point that is unacceptable to me, though if you can grab one on sale or secondhand at a good price, it is definitely worth it. Despite that huge drawback, I am still a big fan of its surface, and for me it made every other control mousepad feel muddy and unusable."
      }
    },
    {
      tier: "",
      name: "ATK Warhorse",
      image: "assets/mousepadtierlist/atkwarhorse.webp",
      surface: "Pano",
      profile: "Control",
      texture: "Lisa",
      consistency: "Lamacento",
      recommendedHardness: "",
      initialSpeed: 5.5,
      dynamicSpeed: 3.5,
      stoppingPower: 6.5,
      stoppingMethod: "Superfície",
      intro: "",
      initialFrictionNotes: "",
      stoppingNotes: "",
      baseStitching: "",
      buyingRecommendation: "",
      conclusion: ""
    },
    {
      tier: "S",
      name: "Artisan Type99",
      image: "assets/mousepadtierlist/artisantype99.webp",
      surface: "Pano",
      profile: "Control",
      texture: "Lisa",
      consistency: "Lamacento",
      recommendedHardness: "",
      initialSpeed: 3.5,
      dynamicSpeed: 2.5,
      stoppingPower: 8.5,
      stoppingMethod: "Superfície",
      intro: "O Type99 é o mousepad focado totalmente em controle da Artisan.",
      initialFrictionNotes: "A velocidade inicial do Type99 é levemente mais rápida que um mousepad control. Ele ainda segura bem sua mira, mas dá uma leve abertura para começar o movimento e para fazer micro-ajustes.",
      stoppingNotes: "A velocidade dinâmica do Type99 é bem lenta; isso faz dele ótimo para flicks difíceis e situações em que você precisa de precisão pura, porém também deixa ele péssimo para situações de tracking e já faz ele passar a sensação de você ter que brigar com o mousepad pra conseguir mexer o mouse.",
      baseStitching: "Costura Artisan: Impecável e abaixo da superfície.\nBase: Poron Japonês (XSoft e Soft com 4mm de espessura; Mid com 3mm de espessura).",
      buyingRecommendation: "XSoft (mais poder de parada e conforto)\nSoft (meio-termo)\nMid (foco total em consistência)\nNo Type99 todas as bases são boas.\n\nTamanho: XL (42x49cm) e XXL (50x49cm)",
      conclusion: "O Type99 é o mousepad control de verdade da Artisan. Ele é bem mais lento que o Artisan Zero e mais lento que outros mousepads control como o LGG Saturn Pro ou o Musashi Gear Void; não só isso, como também ele tem a característica de lamacento, ou seja, quanto mais você vai usando o Type99, cada vez mais lento ele vai ficando. Uma coisa interessante é que a superfície dele é muito lisa, porém não tem aquela sensação de seda do Artisan Raiden; pra mim é um dos mousepads mais confortáveis que eu já usei.\n\nContras: justamente essa sensação de lamacento; não é todo mundo que gosta ou se adapta, mas caso seja o que você busca, com certeza ele é uma opção melhor que o Zero. Ele também não lida tão bem com a umidade e sujeira.",
      en: {
        recommendedHardness: "",
        intro: "The Type99 is Artisan's mousepad focused completely on control.",
        initialFrictionNotes: "The Type99's initial speed is slightly faster than a typical control mousepad. It still holds your aim steadily, yet gives a slight opening to initiate movement and make micro-adjustments.",
        stoppingNotes: "The Type99's dynamic speed is very slow; that makes it great for difficult flicks and situations where you need pure precision, yet also makes it terrible for tracking scenarios and starts giving the feeling of having to fight the mousepad just to move your mouse.",
        baseStitching: "Artisan stitching: Flawless and sitting below the surface.\nBase: Japanese Poron (XSoft and Soft at 4mm thickness; Mid at 3mm thickness).",
        buyingRecommendation: "XSoft (more stopping power and comfort)\nSoft (middle ground)\nMid (total focus on consistency)\nOn the Type99 all bases are good.\n\nSize: XL (42x49cm) and XXL (50x49cm)",
        conclusion: "The Type99 is Artisan's true control mousepad. It is much slower than the Artisan Zero and slower than other control mousepads like the LGG Saturn Pro or the Musashi Gear Void; on top of that, it also has a muddy characteristic, meaning the more you use the Type99, the slower it keeps getting. Something interesting is that its surface is very smooth without having that silk-like feel of the Artisan Raiden; for me it is one of the most comfortable mousepads I have ever used.\n\nCons: precisely that muddy feel; not everyone likes it or adapts to it, though if that is what you are looking for, it is definitely a better choice than the Zero. It also does not handle humidity and dirt all that well."
      }
    },
    {
      tier: "A",
      name: "Artisan Key83",
      image: "assets/mousepadtierlist/artisankey83.webp",
      surface: "Híbrido",
      profile: "Balance",
      texture: "Micro-texturizada",
      consistency: "",
      recommendedHardness: "",
      initialSpeed: 5,
      dynamicSpeed: 5.5,
      stoppingPower: 3.5,
      stoppingMethod: "Superfície",
      intro: "O Key83 é o mousepad da Artisan focado em ter o deslize horizontal (x) e o vertical (y) idênticos, sendo uma alternativa aos mousepads de vidro.",
      initialFrictionNotes: "A velocidade inicial do Key83 é no geral bem balanceada, é um completo meio-termo: não é difícil começar o movimento, mas também não é fácil ao ponto do mouse começar a se mexer com um sopro (como nos glasspads).",
      stoppingNotes: "A velocidade dinâmica do Key83 é também um grande meio-termo. Ele segue a linha de raciocínio do Hayate Otsu, de ser um meio-termo que não tem tanto poder de parada.",
      baseStitching: "Costura Artisan: Impecável e abaixo da superfície.\nBase: Poron Japonês (XSoft e Soft com 4mm de espessura; Mid com 3mm de espessura).",
      buyingRecommendation: "",
      conclusion: "O Key83 é um mousepad feito pra competir com mousepads de vidro, e isso faz dele um mousepad bem estranho. Começando pela velocidade, que não é nem próxima de um mousepad de vidro: o Key83 com certeza é mais lento que 99% dos mousepads de vidro por aí. O que ele consegue copiar mesmo é a sensação de mira flutuante e a falta de poder de parada mesmo sem ser tão rápido, o que é interessante e único, mas não consigo dizer se é útil (talvez caso você queira voltar para mousepads de tecido após usar muito tempo o vidro faça sentido). É interessante pontuar também que a superfície dele é micro-texturizada, o que falando assim e comparando com outros mousepads da lista não é nada demais, mas comparando com um glasspad ele com certeza é muito mais abrasivo e mais desconfortável.\n\nContras: a Artisan, ao tentar resolver o problema do eixo X e Y, acabou fazendo uma espécie de trama \"invertida\"; o que eu quero dizer é que, ao invés dos eixos serem iguais igual a um glasspad, no Key83 movimentos verticais parecem ser mais rápidos que os horizontais, o que faz dele um mousepad muito estranho de se jogar e de se acostumar, já que 99% dos mousepads são ao contrário, fora que depois de se acostumar, voltar pra um mousepad comum pode ser desafiador e precisar de um tempo pra se acostumar novamente. Juntando todas essas coisas eu não sei se dá pra recomendar o Key83 tão facilmente: ele é uma escolha específica pra casos específicos, e pela diferença de eixos X e Y invertida eu não sei nem se pra esses casos específicos ele seria a escolha correta. Se você quer testar essa característica única dele eu recomendo que você compre o ATK X83, que é semelhante na sensação única de fibra invertida; já se você quer um Artisan, escolha o Hayate Otsu V2, que usa o mesmo tecido do Key83 porém de uma forma \"convencional\".",
      en: {
        recommendedHardness: "",
        intro: "The Key83 is Artisan's mousepad focused on having identical horizontal (X) and vertical (Y) glide, acting as an alternative to glass mousepads.",
        initialFrictionNotes: "The Key83's initial speed is generally well balanced, sitting right in the middle: it is not hard to start moving the mouse, yet not so effortless that the mouse moves from a breath of air (like on glass pads).",
        stoppingNotes: "The Key83's dynamic speed is also right in the middle. It follows the same design philosophy as the Hayate Otsu: a middle-ground pad without much stopping power.",
        baseStitching: "Artisan stitching: Flawless and sitting below the surface.\nBase: Japanese Poron (XSoft and Soft at 4mm thickness; Mid at 3mm thickness).",
        buyingRecommendation: "",
        conclusion: "The Key83 is a mousepad built to compete with glass pads, and that makes it a very strange mousepad. Starting with speed, which is nowhere near a glass pad: the Key83 is definitely slower than 99% of glass mousepads out there. What it actually manages to replicate is that floating-aim sensation and lack of stopping power even without being ultra-fast, which is interesting and unique, though I cannot say if it is practical (maybe if you are trying to transition back to cloth/hybrid pads after spending a long time on glass). It is also worth noting that its surface is micro-textured, which compared to other mousepads on this list is nothing crazy, though compared to a glass pad it is definitely far more abrasive and less comfortable.\n\nCons: while trying to solve the X/Y axis issue, Artisan ended up creating a sort of \"inverted\" weave: instead of having completely uniform axes like a glass pad, on the Key83 vertical movements feel faster than horizontal ones. That makes it a very strange mousepad to play on and adapt to since 99% of mousepads are the opposite, and once you do get used to it, going back to a regular mousepad can be tricky and require re-adapting. Putting all of this together, I do not think the Key83 is an easy recommendation: it is a niche pick for specific use cases, and because of that inverted X/Y difference I am not even sure it is the right pick for those specific cases. If you want to try out this unique trait I recommend picking up the ATK X83, which delivers a similar inverted-weave feel; if you want an Artisan instead, go for the Hayate Otsu V2, which uses the same Key83 fiber in a \"conventional\" way."
      }
    }
  ]
};
