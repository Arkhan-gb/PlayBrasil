/* PLAYHUB — dados do catálogo.
 * Você pode editar à mão ou usar o painel (admin.html), que reescreve estas listas sozinho.
 * Mantenha os marcadores de início e fim de cada lista exatamente como estão.
 *  - cover: caminho/URL da capa (opcional). Sem capa, uma arte é gerada automaticamente.
 *  - url:   endereço do jogo para o iframe. Deixe "" se não houver fonte legítima que permita incorporação.
 */
const CATEGORIES = /*CATEGORIES*/[
  {"name":"Aventura","icon":"🧭","colors":["#2dd4a7","#0e7c86"]},
  {"name":"Ação","icon":"⚡","colors":["#ff6a5c","#b3265a"]},
  {"name":"Corrida","icon":"🏁","colors":["#ffb23f","#d9531e"]},
  {"name":"Puzzle","icon":"🧩","colors":["#a78bff","#5b3fd1"]},
  {"name":"Plataforma","icon":"🕹️","colors":["#4cc9ff","#2a5bd7"]},
  {"name":"Estratégia","icon":"♟️","colors":["#7bd88f","#2f8f5b"]},
  {"name":"Simulação","icon":"🛠️","colors":["#f5a3d0","#a1479c"]},
  {"name":"Multiplayer","icon":"👥","colors":["#6f8cff","#8265ff"]},
  {"name":"Mundo Aberto","icon":"","colors":["#1d4700","#102700"]}
]/*END*/;

const GAMES = /*GAMES*/[
  {
    "id": "gta-vice-city",
    "name": "GTA Vice City",
    "category": "Mundo Aberto",
    "popularity": 90,
    "added": "2026-12-06",
    "emoji": "",
    "colors": [
      "#feac60",
      "#e3878b"
    ],
    "desc": "Explore uma cidade vibrante inspirada nos anos 80, complete missões, dirija por ruas movimentadas e viva aventuras em um mundo aberto cheio de possibilidades.",
    "cover": "img/gta-vice-city.jpg?v=1796566400708",
    "url": "https://ext.minijuegosgratis.com/gta-vicecity-webport/index.html?mp_assets=https%3A%2F%2Fs2.minijuegosgratis.com%2F&mp_embed=0&mp_game_id=258520&mp_game_uid=gta-vice-city&mp_game_url=https%3A%2F%2Fwww.miniplay.com%2Fgame%2Fgta-vice-city&mp_int=1&mp_locale=en_US&mp_player_type=IFRAME&mp_site_https_url=https%3A%2F%2Fwww.miniplay.com%2F&mp_site_name=miniplay.com&mp_site_url=https%3A%2F%2Fwww.miniplay.com%2F&mp_timezone=Asia%2FShanghai&mp_view_type=",
    "allow": "accelerometer ; autoplay ; camera ; clipboard-read ; clipboard-write ; encrypted-media ; fullscreen ; geolocation ; gyroscope ; local-network-access ; magnetometer ; microphone ; midi ; payment ; picture-in-picture ; screen-wake-lock ; sync-xhr ; usb ; web-share",
    "featured": true
  },
  {
    "id": "drift-hunters",
    "name": "Drift Hunters",
    "category": "Corrida",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "🏁",
    "colors": [
      "#ffffff",
      "#5b5a61"
    ],
    "desc": "Acelere pelas ruas, domine curvas fechadas e mostre suas habilidades em derrapagens radicais. Personalize seu carro e torne-se o rei do drift!",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fget.cobra-games.com%2Fdrift-hunters.png&f=1&nofb=1&ipt=09b66f744f0d07f86db068c246e3817e19c901PbWWqgKDBDorh525uecKaGZD21FGSoCeR&ipo=images",
    "url": "https://1games.io/game/drift-hunters/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope; display-capture"
  },
  {
    "id": "gta-5",
    "name": "GTA 5",
    "category": "Mundo Aberto",
    "popularity": 90,
    "added": "2026-12-06",
    "emoji": "",
    "colors": [
      "#107e1b",
      "#acc09a"
    ],
    "desc": "Explore uma cidade enorme e cheia de possibilidades, realize missões, dirija diversos veículos e viva aventuras em um mundo aberto repleto de ação e liberdade.",
    "cover": "img/gta-5.jpg?v=1796567658836",
    "url": "https://playgta5.com/",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; cross-origin-isolated"
  },
  {
    "id": "balatro",
    "name": "Balatro",
    "category": "Puzzle",
    "popularity": 80,
    "added": "2026-12-06",
    "emoji": "🧩",
    "colors": [
      "#ff0000",
      "#470f00"
    ],
    "desc": "Rogue like de cartas, monte uma combinação e tente conseguir o máximo de fichar",
    "cover": "img/balatro.jpg?v=1796573725639",
    "url": "https://telatro.tomcat.sh/game/"
  },
  {
    "id": "cuphead",
    "name": "Cuphead",
    "category": "Ação",
    "popularity": 85,
    "added": "2026-12-06",
    "emoji": "⚡",
    "colors": [
      "#ffd119",
      "#ffffff"
    ],
    "desc": "Enfrente desafios intensos em um mundo inspirado nos desenhos animados clássicos, derrote chefes criativos e teste suas habilidades em uma aventura cheia de ação e diversão.",
    "cover": "img/cuphead.jpg?v=1796578092173",
    "url": "https://gnhustgames.org/cuphead-source/",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "super-mario-bros",
    "name": "Super Mario Bros.",
    "category": "Plataforma",
    "popularity": 85,
    "added": "2026-12-06",
    "emoji": "🕹️",
    "colors": [
      "#c94a14",
      "#5d93fd"
    ],
    "desc": "Aventure-se por mundos coloridos, enfrente inimigos, supere obstáculos e descubra segredos em uma jornada clássica cheia de diversão e desafios.",
    "cover": "img/super-mario-bros.jpg?v=1796578330923",
    "url": "https://23azostore.github.io/s9/super-mario-bros/",
    "ratio": "4/3",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "deltarune",
    "name": "Deltarune",
    "category": "Puzzle",
    "popularity": 80,
    "added": "2026-12-06",
    "emoji": "🧩",
    "colors": [
      "#08efff",
      "#014fde"
    ],
    "desc": "Explore um mundo misterioso repleto de personagens únicos, batalhas por turnos, humor e escolhas. Embarque em uma aventura cheia de surpresas, segredos e descobertas.",
    "cover": "img/deltarune.jpg?v=1796578530220",
    "url": "https://mollomm1.github.io/test/",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "undertale",
    "name": "Undertale",
    "category": "Puzzle",
    "popularity": 85,
    "added": "2026-12-06",
    "emoji": "🧩",
    "colors": [
      "#444041",
      "#231f20"
    ],
    "desc": "Explore um mundo subterrâneo cheio de personagens memoráveis, mistérios e desafios. Faça escolhas que podem mudar sua jornada em uma aventura única repleta de humor e emoção.",
    "cover": "img/undertale.jpg?v=1796578651679",
    "url": "https://jcw87.github.io/c2-sans-fight/",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "granny",
    "name": "Granny",
    "category": "Estratégia",
    "popularity": 85,
    "added": "2026-12-06",
    "emoji": "♟️",
    "colors": [
      "#5b5f6d",
      "#4f3f30"
    ],
    "desc": "Escape de uma casa assustadora enquanto resolve enigmas, encontra itens e evita uma presença perigosa que está sempre à sua procura. Trabalhe em silêncio e encontre uma saída antes",
    "cover": "img/granny.jpg?v=1796578823183",
    "url": "https://db.duckmath.org/html/granny/index.html",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "geometry-dash",
    "name": "Geometry Dash",
    "category": "Estratégia",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "♟️",
    "colors": [
      "#012c5e",
      "#044ea8"
    ],
    "desc": "Supere obstáculos, desvie de armadilhas e acompanhe o ritmo de músicas eletrizantes em fases desafiadoras que exigem precisão, reflexos e muita habilidade.",
    "cover": "img/geometry-dash.jpg?v=1796578921656",
    "url": "https://gamingshitposting.github.io/ext-bin-1/geometrylite.io/game/geometry-dash-full-version/index.html",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "tomb-of-the-mask",
    "name": "Tomb of the Mask",
    "category": "Ação",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "⚡",
    "colors": [
      "#f8f408",
      "#d600fe"
    ],
    "desc": "Explore labirintos cheios de armadilhas, desvie de obstáculos e avance por corredores desafiadores em uma aventura arcade rápida que exige reflexos e precisão.",
    "cover": "img/tomb-of-the-mask.jpg?v=1796579061865",
    "url": "https://cbgamesdev.github.io/chilibowlflash/totm/index.html",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "pac-man",
    "name": "Pac-Man",
    "category": "Puzzle",
    "popularity": 82,
    "added": "2026-12-06",
    "emoji": "🧩",
    "colors": [
      "#ffff01",
      "#f58730"
    ],
    "desc": "Percorra labirintos, devore pontos, fuja dos fantasmas e colete itens especiais. Teste seus reflexos em um clássico arcade cheio de desafios!",
    "cover": "img/pac-man.jpg?v=1796579170779",
    "url": "https://smashkartsonlinegames.github.io/v88/pac-man/",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "google-snake-game",
    "name": "Google Snake Game",
    "category": "Puzzle",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "🧩",
    "colors": [
      "#5077fa",
      "#a8d949"
    ],
    "desc": "Controle a cobrinha, colete frutas e cresça cada vez mais sem bater nas paredes ou no próprio corpo. Um clássico simples e viciante que desafia seus reflexos!",
    "cover": "img/google-snake-game.jpg?v=1796579303772",
    "url": "https://freeonlinegames.github.io/google-snake.html",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "minecraft",
    "name": "Minecraft",
    "category": "Aventura",
    "popularity": 80,
    "added": "2026-12-06",
    "emoji": "🧭",
    "colors": [
      "#7ea033",
      "#2e1d17"
    ],
    "desc": "Explore, construa e sobreviva em um mundo de blocos onde sua criatividade não tem limites!",
    "cover": "img/minecraft.jpg?v=1796579443222",
    "url": "https://gnhustgames.org/eaglercraft-source/",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "ultrakill",
    "name": "UltraKill",
    "category": "Ação",
    "popularity": 80,
    "added": "2026-12-06",
    "emoji": "⚡",
    "colors": [
      "#bf0401",
      "#3d3a71"
    ],
    "desc": "Enfrente hordas de inimigos em combates frenéticos, combine armas e movimentos em alta velocidade e domine batalhas intensas em um mundo caótico!",
    "cover": "img/ultrakill.jpg?v=1796579571470",
    "url": "https://html5.gdata1.com/ULTRAKILL%20Prelude/?v=20250827221755",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "doom",
    "name": "Doom",
    "category": "Ação",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "⚡",
    "colors": [
      "#f1cc4e",
      "#e4212e"
    ],
    "desc": "Enfrente criaturas demoníacas, explore instalações infestadas e sobreviva a combates intensos em uma experiência de ação acelerada!",
    "cover": "img/doom.jpg?v=1796579764334",
    "url": "https://dosdeck.com/game/doom",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "hotline-miami",
    "name": "Hotline Miami",
    "category": "Ação",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "⚡",
    "colors": [
      "#d7bf8b",
      "#b42d49"
    ],
    "desc": "Entre em um mundo neon dos anos 80, enfrente desafios intensos e descubra uma história misteriosa em uma experiência frenética e cheia de ação!",
    "cover": "img/hotline-miami.jpg?v=1796579877335",
    "url": "https://gnhustgames.org/class-72/hotline-miami/",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "jogo-do-dinossauro",
    "name": "Jogo do Dinossauro",
    "category": "Plataforma",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "🕹️",
    "colors": [
      "#ffffff",
      "#000000"
    ],
    "desc": "Corra pelo deserto, pule obstáculos e desvie de cactos e dinossauros voadores em um jogo simples que desafia seus reflexos!",
    "cover": "img/jogo-do-dinossauro.jpg?v=1796579994851",
    "url": "https://wayou.github.io/t-rex-runner/",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "subway-surfers",
    "name": "Subway Surfers",
    "category": "Plataforma",
    "popularity": 89,
    "added": "2026-12-06",
    "emoji": "🕹️",
    "colors": [
      "#3e94cf",
      "#d4401c"
    ],
    "desc": "Corra pelos trilhos, desvie de obstáculos, colete moedas e fuja do inspetor em uma aventura cheia de velocidade e diversão!",
    "cover": "img/subway-surfers.jpg?v=1796580100452",
    "url": "https://szhong.4399.com/4399swf//upload_swf/ftp36/liuxinyu/20210810/jjjj5/index.html",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "flappy-bird",
    "name": "Flappy Bird",
    "category": "Plataforma",
    "popularity": 82,
    "added": "2026-12-06",
    "emoji": "🕹️",
    "colors": [
      "#4ec0cb",
      "#60e375"
    ],
    "desc": "Controle um pequeno pássaro, desvie dos canos e tente alcançar a maior pontuação possível sem cair!",
    "cover": "img/flappy-bird.jpg?v=1796580178482",
    "url": "https://flappybird.gg/game",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "crossy-road",
    "name": "Crossy Road",
    "category": "Plataforma",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "🕹️",
    "colors": [
      "#4cc9ff",
      "#f5e3ed"
    ],
    "desc": "Atravesse ruas, rios e trilhos desviando de obstáculos e veículos. Vá o mais longe possível sem ser atingido!",
    "cover": "img/crossy-road.jpg?v=1796580263816",
    "url": "https://tataedu23.github.io/g20/class-402/",
    "credit": "poki",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "fire-boy-and-water-girl",
    "name": "Fire Boy and Water Girl",
    "category": "Plataforma",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "🕹️",
    "colors": [
      "#f53b00",
      "#33c2f4"
    ],
    "desc": "Controle dois personagens com habilidades diferentes, resolva puzzles e trabalhe em equipe para superar obstáculos, escapar de armadilhas e encontrar a saída de cada fase!",
    "cover": "img/fire-boy-and-water-girl.jpg?v=1796580604347",
    "url": "https://fireboy-and-watergirl.gitlab.io/file/",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "skate-3",
    "name": "Skate 3",
    "category": "Ação",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "⚡",
    "colors": [
      "#dae8e7",
      "#ef6622"
    ],
    "desc": "Explore a cidade sobre seu skate, faça manobras radicais, complete desafios e domine as ruas com estilo e criatividade!",
    "cover": "img/skate-3.jpg?v=1796581262760",
    "url": "https://skate.aaddpp.lol/",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "plants-vs-zombies",
    "name": "Plants vs. Zombies",
    "category": "Estratégia",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "♟️",
    "colors": [
      "#8c8a71",
      "#89623f"
    ],
    "desc": "Defenda seu jardim contra hordas de zumbis usando plantas com habilidades únicas. Monte estratégias e proteja sua casa nessa divertida batalha!",
    "cover": "img/plants-vs-zombies.jpg?v=1796581358888",
    "url": "https://emupedia.net/emupedia-game-pvz/",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "happy-wheels",
    "name": "Happy Wheels",
    "category": "Estratégia",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "♟️",
    "colors": [
      "#65cafe",
      "#f98385"
    ],
    "desc": "Supere pistas cheias de obstáculos, armadilhas e desafios malucos usando diferentes personagens e veículos em fases imprevisíveis!",
    "cover": "img/happy-wheels.jpg?v=1796581448021",
    "url": "https://happy-wheels.unblockedgameswtf.workers.dev/",
    "credit": "nite",
    "allow": "autoplay; fullscreen; microphone; gamepad; pointer-lock; accelerometer; gyroscope"
  },
  {
    "id": "football-legends",
    "name": "Football Legends",
    "category": "Multiplayer",
    "popularity": 65,
    "added": "2026-12-06",
    "emoji": "👥",
    "colors": [
      "#1056be",
      "#b5de1e"
    ],
    "desc": "Entre em campo com grandes craques, faça dribles, marque gols e dispute partidas emocionantes em um jogo de futebol rápido e divertido!",
    "cover": "img/football-legends.jpg?v=1796581782719",
    "url": "https://footballlegends-online.github.io/file/",
    "credit": "football-online",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "basketball-stars",
    "name": "Basketball Stars",
    "category": "Multiplayer",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "👥",
    "colors": [
      "#0f0a1f",
      "#d69454"
    ],
    "desc": "Entre em quadra, drible seus adversários, faça enterradas incríveis e marque cestas para vencer partidas eletrizantes de basquete!",
    "cover": "img/basketball-stars.jpg?v=1796581861258",
    "url": "https://htmlxm.github.io/h/basketball-stars/",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "cookie-clicker",
    "name": "Cookie Clicker",
    "category": "Simulação",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "🛠️",
    "colors": [
      "#38779b",
      "#99713d"
    ],
    "desc": "Clique em cookies para ganhar pontos, compre melhorias e desbloqueie novas formas de produzir cada vez mais cookies automaticamente.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fbdjogos.com.br%2Fcapas%2F31005-cookie-clicker-capa-1.webp&f=1&nofb=1&ipt=d788ef320c1ac1e50a7076e26b6fd98d7d01PbWWqgKDBDorh525uecKaGZD21FGSoCeR&ipo=images",
    "url": "https://cookieclickers.io/the-game/",
    "credit": "nite",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "worlds-hardest-game",
    "name": "Worlds Hardest Game",
    "category": "Simulação",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "🛠️",
    "colors": [
      "#b6feb4",
      "#fc0102"
    ],
    "desc": "Controle um pequeno quadrado por labirintos cheios de obstáculos, desvie dos perigos e alcance o final de cada fase. O desafio exige precisão, paciência e reflexos rápidos.",
    "cover": "img/worlds-hardest-game.jpg?v=1796584288633",
    "url": "https://iclouds.space/FLASH/swf.php?filename=the_worlds_hardest_game_ad.swf",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "escaping-the-prison",
    "name": "Escaping the Prison",
    "category": "Simulação",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "🛠️",
    "colors": [
      "#fa8334",
      "#6f6f6f"
    ],
    "desc": "Escolha como escapar da prisão e descubra diferentes finais e situações engraçadas.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.igdb.com%2Figdb%2Fimage%2Fupload%2Ft_cover_big_2x%2Fco847x.jpg&f=1&nofb=1&ipt=5853c9059172b41bf3b05663386318724420a980355912584502f9068c43ff1a&ipo=images",
    "url": "https://ubg89.github.io/EscapingThePrison/",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "breaking-the-bank",
    "name": "Breaking the Bank",
    "category": "Simulação",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "🛠️",
    "colors": [
      "#c1bdbc",
      "#fccc84"
    ],
    "desc": "Encontre uma maneira de invadir um banco, com escolhas engraçadas e vários finais possíveis.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.igdb.com%2Figdb%2Fimage%2Fupload%2Ft_cover_big%2Fco847v.jpg&f=1&nofb=1&ipt=4e9872f6c88fb7847badd65aa1ecf37e9b4dc0f71e7fb8d869d6ff64fb807191&ipo=images",
    "url": "https://ubg89.github.io/BreakingTheBank/",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "bob-the-robber",
    "name": "Bob the Robber",
    "category": "Simulação",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "🛠️",
    "colors": [
      "#66b830",
      "#2f302b"
    ],
    "desc": "Invada locais, roube tesouros e evite guardas usando furtividade e estratégia.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn.now.gg%2Fapps-content%2Fcom.nowgg.h5.pub483.app51110%2Fgame-tiles%2Fbob-the-robber.jpg&f=1&nofb=1&ipt=d16cad5a899f8833301b021a18e88f2bea03c8ba7d1eb5f6c019485ee954e84c&ipo=images",
    "url": "https://23azostore.github.io/s7/bob-the-robber-4/",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "stickman-hook",
    "name": "Stickman Hook",
    "category": "Plataforma",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "🕹️",
    "colors": [
      "#4cc9ff",
      "#2a5bd7"
    ],
    "desc": "Balance-se com cordas, atravesse obstáculos e alcance o final de cada fase.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fsnookagames.github.io%2Fassets%2Fimages%2Fstickman_hook.jpg&f=1&nofb=1&ipt=e022eb3069b3401d36be8aa63dc9fea12553974e1a53bca38079e674635a3ae2&ipo=images",
    "url": "https://jasongamesdev.github.io/stickman-hook/",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "friday-night-funkin",
    "name": "Friday Night Funkin",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "🧩",
    "colors": [
      "#00ffff",
      "#ff001f"
    ],
    "desc": "Acerte as notas no ritmo da música e vença batalhas musicais em desafios de ritmo.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.poki-cdn.com%2Fcdn-cgi%2Fimage%2Fq%3D78%2Cscq%3D50%2Cwidth%3D1200%2Cheight%3D1200%2Cfit%3Dcover%2Cf%3Dpng%2F0cd0c8bc4dc15c069dba7ccfb6809f6d%2Ffriday-night-funkin.png&f=1&nofb=1&ipt=79df6b597a2687d9a578441a169c6b8e1152810b115ceae3d6ed9eca2c0b7a83&ipo=images",
    "url": "https://fridaynight-funkin.github.io/f88/friday-night-funkin/",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "moto-x3m",
    "name": "Moto X3M",
    "category": "Corrida",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "🏁",
    "colors": [
      "#faba50",
      "#f99344"
    ],
    "desc": "Pilote sua moto por pistas cheias de obstáculos, acrobacias e desafios.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.igdb.com%2Figdb%2Fimage%2Fupload%2Ft_cover_big_2x%2Fco6ec7.jpg&f=1&nofb=1&ipt=9417c0e2bde0084fdaec02aa1c9c06dfeb7fad42136f0ad36f07f57755dfc571&ipo=images",
    "url": "https://unblockeds-games.com/games/moto-x3m/index.html",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "five-nights-at-freddy-s",
    "name": "Five Nights at Freddy's",
    "category": "Estratégia",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "♟️",
    "colors": [
      "#5c2c0f",
      "#d88a44"
    ],
    "desc": "Sobreviva a noites assustadoras em uma pizzaria, monitorando câmeras e evitando os animatrônicos.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwallpaperaccess.com%2Ffull%2F4534206.jpg&f=1&nofb=1&ipt=328e1efcf5db318d176b0c56f9fc9b0472ab0587b0146ad8c63edc5ebba484ed&ipo=images",
    "url": "https://run3.io/popgame/fnaf/fnaf1/",
    "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "simpsons-hit-and-run",
    "name": "Simpsons hit and run",
    "category": "Mundo Aberto",
    "popularity": 75,
    "added": "2026-12-06",
    "emoji": "",
    "colors": [
      "#feb602",
      "#62acdf"
    ],
    "desc": "Explore a cidade dos Simpsons, dirija veículos, complete missões e cause confusões pelo caminho.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages-wixmp-ed30a86b8c4ca887773594c2.wixmp.com%2Fi%2Fdd4647f0-ec5f-4005-9f53-c33b388d014a%2Fdjbxgad-cb14c39b-c735-4e3c-bf32-d67d63ba630b.png&f=1&nofb=1&ipt=10aad31d678272ca484d2986dd34f0a8105b6a5245d947e27e802618e0507eaf&ipo=images",
    "url": "https://simpsons.run/"
  },
  {
    "id": "cod-black-ops-zombie",
    "name": "COD Ops Zombie",
    "category": "Estratégia",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "♟️",
    "colors": [
      "#08080c",
      "#976944"
    ],
    "desc": "Sobreviva a ondas de zumbis, consiga armas e tente resistir o máximo possível.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.JorR4XrcqJS5RECyrhemywHaEo%3Fr%3D0%26pid%3DApi&f=1&ipt=8be9189f12b6967a4593EME9M9cSy9FvfHvcx2gMPkp1H5Dj4YaKufPRsAyon8Tf&ipo=images",
    "url": "https://vel.gg/bsz"
  },
  {
    "id": "need-for-speed-most-wanted",
    "name": "Need for Speed Most Wanted",
    "category": "Estratégia",
    "popularity": 70,
    "added": "2026-12-06",
    "emoji": "♟️",
    "colors": [
      "#95ba71",
      "#7c854e"
    ],
    "desc": "Participe de corridas ilegais, fuja da polícia e dispute o topo da lista dos pilotos mais procurados.",
    "cover": "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.redd.it%2Fjcd0799d5vd21.jpg&f=1&nofb=1&ipt=79e33db5a15ef3e51813891dd2e324066fb4729b54a5405ea68ea799712fc7c3&ipo=images",
    "url": "https://web.nfsmwo.com/"
  },
  {
    "id": "quake",
    "name": "Quake",
    "category": "Mundo Aberto",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "",
    "colors": [
      "#1d4700",
      "#102700"
    ],
    "desc": "Explore cenários em 3D, enfrente criaturas e descubra segredos enquanto avança por fases cheias de ação.",
    "cover": "img/quake.jpg?v=1796676747489",
    "url": "https://www.netquake.io/quake"
  },
  {
    "id": "drive",
    "name": "Drive Mad",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "Controle um carro instável por pistas cheias de obstáculos, tentando chegar ao final sem capotar.",
    "cover": "img/drive.jpg?v=1796678161418",
    "url": "https://play.fancade.com/5F084A0BCE06B710?max_w=999999&max_h=9999999&istart=1",
    "allow": "autoplay; fullscreen; microphone; gamepad; pointer-lock; accelerometer; gyroscope"
  },
  {
    "id": "fnaf-2",
    "name": "Five Night at Freddy's 2",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "Sobreviva à segunda noite na pizzaria, usando câmeras, máscara e outros recursos para evitar os animatrônicos.",
    "cover": "img/fnaf-2.jpg?v=1796678414080",
    "url": "https://en.gameslol.net/data/fnaf/fnaf2.html",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "power-pamplona",
    "name": "Power Pamplona",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "Controle um personagem em uma aventura cheia de ação, explore cenários e enfrente desafios usando habilidades especiais.",
    "cover": "img/power-pamplona.jpg?v=1796678518466",
    "url": "https://www.getgames.io/games/ruffle/?swf=power-pamplona/2/game.swf&name=Power%20Pamplona",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "hollow-knight",
    "name": "Hollow Knight",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "Explore um reino subterrâneo misterioso, enfrente criaturas e descubra segredos em uma aventura de exploração e combate.",
    "cover": "img/hollow-knight.jpg?v=1796678746245",
    "url": "https://browsergames.ported2browser.app/games/hollow-knight/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "murder",
    "name": "Murder",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "Tente assassinar o rei sem ser descoberto e, depois de assumir o trono, fique atento aos próximos assassinos.",
    "cover": "img/murder.jpg?v=1796678978320",
    "url": "https://htmlxm.github.io/h5/murder/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "bartender-the-right-mix",
    "name": "Bartender the Right mix",
    "category": "Simulação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "🛠️",
    "colors": [
      "#f5a3d0",
      "#a1479c"
    ],
    "desc": "Prepare drinks misturando ingredientes, descubra combinações e tente satisfazer os pedidos dos clientes.",
    "cover": "img/bartender-the-right-mix.jpg?v=1796679067421",
    "url": "https://storage.y8.com/y8-studio/html5/akeemywka/bartender_make_right_mix_v6/?ratio_tolerant=true",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "short-life",
    "name": "Short Life",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "Atravesse fases cheias de armadilhas e obstáculos, tentando chegar ao final sem sofrer acidentes.",
    "cover": "img/short-life.jpg?v=1796679239839",
    "url": "https://html5.gamedistribution.com/030eb2f7b22246b3bbffd69b918e2a11/?gd_sdk_referrer_url=https://www.blipzi.com/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "stardew-valley",
    "name": "Stardew Valley",
    "category": "Simulação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "🛠️",
    "colors": [
      "#f5a3d0",
      "#a1479c"
    ],
    "desc": "Construa sua fazenda, plante, pesque, explore cavernas e faça amizades em uma vida tranquila no campo.",
    "cover": "img/stardew-valley.jpg?v=1796679380089",
    "url": "https://ext.minijuegosgratis.com/stardew/index.html?key=y8&ratio_tolerant=true&value=default,%20https://store.steampowered.com/app/413150/Stardew_Valley/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "level-devil",
    "name": "Level Devil",
    "category": "Plataforma",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "🕹️",
    "colors": [
      "#4cc9ff",
      "#2a5bd7"
    ],
    "desc": "Supere fases de plataforma extremamente difíceis, desviando de armadilhas e obstáculos com precisão e reflexos rápidos.",
    "cover": "img/level-devil.jpg?v=1796679476148",
    "url": "https://ext.minijuegosgratis.com/level-devil/game.html",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "penguen-diner",
    "name": "Penguen Diner",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "Atenda clientes em uma lanchonete, prepare pedidos rapidamente e ganhe gorjetas para melhorar seu restaurante.",
    "cover": "img/penguen-diner.jpg?v=1796679590440",
    "url": "https://html5.gamedistribution.com/dd1081PbWWqgKDBDorh525uecKaGZD21FGSoCeR/?gd_sdk_referrer_url=https://www.blipzi.com/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "we-become-what-we-behold",
    "name": "We Become What We Behold",
    "category": "Simulação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "🛠️",
    "colors": [
      "#f5a3d0",
      "#a1479c"
    ],
    "desc": "Fotografe situações do cotidiano e influencie a opinião pública, mostrando como a mídia pode moldar a sociedade.",
    "cover": "img/we-become-what-we-behold.jpg?v=1796679760959",
    "url": "https://htmlxm.github.io/h3/we-become-what-we-behold/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "bad-ice-cream",
    "name": "Bad Ice Cream",
    "category": "Simulação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "🛠️",
    "colors": [
      "#f5a3d0",
      "#a1479c"
    ],
    "desc": "Congele inimigos, abra caminhos e colete frutas em fases cheias de desafios e quebra-cabeças.",
    "cover": "img/bad-ice-cream.jpg?v=1796679911971",
    "url": "https://iclouds.space/HTML5GAMES/bad-ice-cream/1/index.html",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "dan-the-man",
    "name": "Dan the Man",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "Enfrente inimigos, execute combos e atravesse fases cheias de ação em uma aventura de luta e plataforma.",
    "cover": "img/dan-the-man.jpg?v=1796680176121",
    "url": "https://html5.gamedistribution.com/3d11dfed72a04e00ae9a43ab3fd49bd6/?gd_sdk_referrer_url=https://www.blipzi.com/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "bounce-masters",
    "name": "Bounce Masters",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "Arremesse um pinguim o mais longe possível, usando impulsos e melhorias para alcançar distâncias cada vez maiores.",
    "cover": "img/bounce-masters.jpg?v=1796680287562",
    "url": "https://games.cdn.famobi.com/html5games/b/bouncemasters/v030/?fg_domain=play.famobi.com&fg_aid=A-J2ATG&fg_uid=c7c98861-36f5-432e-873a-6060954c1f1d&fg_pid=de4cd357-0788-4e6d-9132-47cff107380a&fg_beat=636&original_ref=",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "solar-smash",
    "name": "Solar smash",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "Destrua planetas e estrelas usando diferentes armas e fenômenos espaciais em um simulador de destruição cósmica.",
    "cover": "img/solar-smash.jpg?v=1796680447899",
    "url": "https://solarsmashonline.com/play/solar-smash/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "temple-run-2",
    "name": "Temple Run 2",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "Corra por templos e ruínas, desvie de obstáculos, colete moedas e fuja de uma criatura que está perseguindo você.",
    "cover": "img/temple-run-2.jpg?v=1796680576256",
    "url": "https://htmlxm.github.io/h8/temple-run-2/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "tank-stars",
    "name": "Tank Stars",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "Controle tanques em batalhas por turnos, ajuste a mira e use diferentes armas para derrotar seus adversários.",
    "cover": "img/tank-stars.jpg?v=1796680751352",
    "url": "https://games.arcadrome.com/tank-duel/2/index.html",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope; microphone"
  },
  {
    "id": "duck-life",
    "name": "Duck Life",
    "category": "Simulação",
    "popularity": 70,
    "added": "2026-12-07",
    "emoji": "🛠️",
    "colors": [
      "#f5a3d0",
      "#a1479c"
    ],
    "desc": "Treine seu pato em diferentes habilidades, participe de corridas e competições e evolua para se tornar um campeão.",
    "cover": "img/duck-life.jpg?v=1796680962873",
    "url": "https://gswitch3.github.io/g/duck-life/",
    "allow": "autoplay; fullscreen; camera; focus-without-user-activation ; monetization; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "five-nights-at-freddy-s-3",
    "name": "Five Nights at Freddy's 3",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "",
    "cover": "img/five-nights-at-freddy-s-3.jpg?v=1796932209146",
    "url": "https://en.gameslol.net/data/fnaf/fnaf3.html",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "five-nights-at-freddy-s-4",
    "name": "Five Nights at Freddy's 4",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "",
    "cover": "img/five-nights-at-freddy-s-4.jpg?v=1796932271272",
    "url": "https://en.gameslol.net/data/fnaf/fnaf4.html",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "five-nights-at-freddy-s-sl",
    "name": "Five Nights at Freddy's: SL",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "",
    "cover": "img/five-nights-at-freddy-s-sl.jpg?v=1796932348099",
    "url": "https://en.gameslol.net/data/fnaf/fnafsl.html",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "la-madriguera",
    "name": "La Madriguera",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "",
    "cover": "img/la-madriguera.jpg?v=1796932403375",
    "url": "https://ext.minijuegosgratis.com/la-madriguera/index.html",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "capybara-go",
    "name": "Capybara Go",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "",
    "cover": "img/capybara-go.jpg?v=1796932476534",
    "url": "https://html5.gamedistribution.com/63e8c2d0709e452f842f261a7c9f43f9/?gd_sdk_referrer_url=https://www.blipzi.com/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "wolfenstein",
    "name": "Wolfenstein",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/wolfenstein.jpg?v=1796932708671",
    "url": "https://dosdeck.com/game/wolfenstein-3d",
    "allow": "fullscreen; autoplay; gamepad; clipboard-write; accelerometer; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "rogue",
    "name": "Rogue",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/rogue.jpg?v=1796932771270",
    "url": "https://dosdeck.com/game/rogue",
    "allow": "fullscreen; autoplay; gamepad; clipboard-write; accelerometer; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "prince-of-persia",
    "name": "Prince of Persia",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/prince-of-persia.jpg?v=1796932851137",
    "url": "https://dosdeck.com/game/prince-of-persia",
    "allow": "fullscreen; autoplay; gamepad; clipboard-write; accelerometer; encrypted-media; gyroscope; picture-in-picture"
  },
  {
    "id": "adem-ve-havva",
    "name": "Adem ve Havva",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/adem-ve-havva.jpg?v=1796932923091",
    "url": "https://html5.gamedistribution.com/14be1af7c626473893e1f79a40ad85c6/?gd_sdk_referrer_url=https://www.blipzi.com/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "trollface-quest-video-games",
    "name": "Trollface Quest: Video Games",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/trollface-quest-video-games.jpg?v=1796932960947",
    "url": "https://html5.gamedistribution.com/911d7c59270d4437b7312019ed84539b/?gd_sdk_referrer_url=https://www.blipzi.com/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "talking-tom-gold-run",
    "name": "Talking Tom Gold Run",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/talking-tom-gold-run.jpg?v=1796933013350",
    "url": "https://arcadrome.com/embed/talking-tom-gold-run",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "brotato",
    "name": "Brotato",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/brotato.jpg?v=1796933081042",
    "url": "https://pizzaedition.io/brotato.embed",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "mr-bullet",
    "name": "Mr Bullet",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/mr-bullet.jpg?v=1796933130349",
    "url": "https://pkgames.org/mr-bullet/index.html",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "bowmasters",
    "name": "Bowmasters",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/bowmasters.jpg?v=1796933183784",
    "url": "https://www.madkidgames.com/full/bowmasters-archery-shooting",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "vector",
    "name": "Vector",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/vector.jpg?v=1796933251212",
    "url": "https://vector.game/game/index.html?lang=tr#DOWNTOWN_STORY_01",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "shadow-fight-2",
    "name": "Shadow Fight 2",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/shadow-fight-2.jpg?v=1796933330361",
    "url": "https://shadowfight2.com/play/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "ragdoll-hit",
    "name": "Ragdoll Hit",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/ragdoll-hit.jpg?v=1796933371479",
    "url": "https://freetoplayz.github.io/ragdoll-hit/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "rowdy-wrestling",
    "name": "Rowdy Wrestling",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/rowdy-wrestling.jpg?v=1796933419832",
    "url": "https://games.playtropolis.com/rowdy-wrestling/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "thumb-fighter",
    "name": "Thumb Fighter",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/thumb-fighter.jpg?v=1796933464056",
    "url": "https://77pen.github.io/p3/thumb-fighter/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "sandbox-city",
    "name": "Sandbox City",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/sandbox-city.jpg?v=1796933596750",
    "url": "https://arcadrome.com/embed/sandbox-city",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "monkey-mart",
    "name": "Monkey Mart",
    "category": "Ação",
    "popularity": 70,
    "added": "2026-12-10",
    "emoji": "⚡",
    "colors": [
      "#ff6a5c",
      "#b3265a"
    ],
    "desc": "",
    "cover": "img/monkey-mart.jpg?v=1796933763599",
    "url": "https://unblockedgamewtf.gitlab.io/monkey-mart/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "there-is-no-game-wd",
    "name": "There Is No Game: WD",
    "category": "Aventura",
    "popularity": 70,
    "added": "2026-12-11",
    "emoji": "🧭",
    "colors": [
      "#2dd4a7",
      "#0e7c86"
    ],
    "desc": "",
    "cover": "img/there-is-no-game-wd.jpg?v=1796952587460",
    "url": "https://kdata1.com/2015/6/there-is-no-game/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "cat-bird",
    "name": "Cat Bird",
    "category": "Aventura",
    "popularity": 70,
    "added": "2026-12-11",
    "emoji": "🧭",
    "colors": [
      "#2dd4a7",
      "#0e7c86"
    ],
    "desc": "",
    "cover": "img/cat-bird.jpg?v=1796952634688",
    "url": "https://arcadrome.com/embed/cat-bird-adventure",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "poor-bunny",
    "name": "Poor Bunny",
    "category": "Aventura",
    "popularity": 70,
    "added": "2026-12-11",
    "emoji": "🧭",
    "colors": [
      "#2dd4a7",
      "#0e7c86"
    ],
    "desc": "",
    "cover": "img/poor-bunny.jpg?v=1796952715538",
    "url": "https://games.playtropolis.com/poor-bunny/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "shady-bears",
    "name": "Shady Bears",
    "category": "Aventura",
    "popularity": 70,
    "added": "2026-12-11",
    "emoji": "🧭",
    "colors": [
      "#2dd4a7",
      "#0e7c86"
    ],
    "desc": "",
    "cover": "img/shady-bears.jpg?v=1796952749466",
    "url": "https://freetoplayz.github.io/shady-bears/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "rooftop-snipers",
    "name": "Rooftop Snipers",
    "category": "Aventura",
    "popularity": 70,
    "added": "2026-12-11",
    "emoji": "🧭",
    "colors": [
      "#2dd4a7",
      "#0e7c86"
    ],
    "desc": "",
    "cover": "img/rooftop-snipers.jpg?v=1796952823771",
    "url": "https://games.playtropolis.com/rooftop-snipers/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "geometry-arrow",
    "name": "Geometry Arrow",
    "category": "Aventura",
    "popularity": 70,
    "added": "2026-12-11",
    "emoji": "🧭",
    "colors": [
      "#2dd4a7",
      "#0e7c86"
    ],
    "desc": "",
    "cover": "img/geometry-arrow.jpg?v=1796952922201",
    "url": "https://html5.gamedistribution.com/9ee26ba4405c456094c70af7dc31a524/?gd_sdk_referrer_url=https://www.blipzi.com/",
    "allow": "autoplay; fullscreen; gamepad; keyboard-map ; xr-spatial-tracking; clipboard-write; accelerometer; magnetometer; gyroscope"
  },
  {
    "id": "sonic-the-hedgehog-2",
    "name": "Sonic the Hedgehog 2",
    "category": "Aventura",
    "popularity": 70,
    "added": "2026-12-11",
    "emoji": "🧭",
    "colors": [
      "#2dd4a7",
      "#0e7c86"
    ],
    "desc": "",
    "cover": "img/sonic-the-hedgehog-2.jpg?v=1797032692271",
    "url": "https://old-school-games.win/original-games/free-game-frame.html?src=%2Foriginal-games%2Fgenesis%2Findex.html%3From%3Dsonic-2",
    "allow": "fullscreen; autoplay; clipboard-read; clipboard-write; pointer-lock"
  },
  {
    "id": "gta-iii",
    "name": "GTA III",
    "category": "Mundo Aberto",
    "popularity": 70,
    "added": "2026-12-11",
    "emoji": "",
    "colors": [
      "#1d4700",
      "#102700"
    ],
    "desc": "",
    "cover": "img/gta-iii.jpg?v=1797032767846",
    "url": "https://wasm.rip/files/gta3/index.html",
    "allow": "fullscreen; gamepad; autoplay; keyboard-map; clipboard-write; screen-wake-lock"
  },
  {
    "id": "gta-san-andreas",
    "name": "GTA San Andreas",
    "category": "Mundo Aberto",
    "popularity": 70,
    "added": "2026-12-12",
    "emoji": "",
    "colors": [
      "#1d4700",
      "#102700"
    ],
    "desc": "",
    "cover": "img/gta-san-andreas.jpg?v=1797033874632",
    "url": "https://san.quenq.com",
    "allow": "accelerometer; autoplay; bluetooth; camera; clipboard-read; clipboard-write; cross-origin-isolated; display-capture; encrypted-media; fullscreen; gamepad; geolocation; gyroscope; hid; identity-credentials-get; idle-detection; local-fonts; magnetometer; microphone; midi; payment; picture-in-picture; publickey-credentials-get; screen-wake-lock; serial; usb; web-share; window-management; xr-spatial-tracking; keyboard-map"
  },
  {
    "id": "hill-climb-racing",
    "name": "Hill Climb Racing",
    "category": "Mundo Aberto",
    "popularity": 70,
    "added": "2026-12-12",
    "emoji": "",
    "colors": [
      "#1d4700",
      "#102700"
    ],
    "desc": "",
    "cover": "img/hill-climb-racing.jpg?v=1797033917481",
    "url": "https://static.quenq.com/apps/hill-climb-racing/app.html",
    "allow": "accelerometer; autoplay; encrypted-media; fullscreen; gamepad; screen-wake-lock"
  },
  {
    "id": "mario-63",
    "name": "Mario 63",
    "category": "Mundo Aberto",
    "popularity": 70,
    "added": "2026-12-12",
    "emoji": "",
    "colors": [
      "#1d4700",
      "#102700"
    ],
    "desc": "",
    "cover": "img/mario-63.jpg?v=1797034201033",
    "url": "https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0FJRs-GB0tEzpXDHNcHws4DnxfBCEW/?__gn_view=1"
  },
  {
    "id": "fez",
    "name": "FEZ",
    "category": "Mundo Aberto",
    "popularity": 70,
    "added": "2026-12-12",
    "emoji": "",
    "colors": [
      "#1d4700",
      "#102700"
    ],
    "desc": "",
    "cover": "img/fez.jpg?v=1797034425885",
    "url": "https://wasm.rip/files/FEZ/fez.html",
    "allow": "fullscreen; gamepad; autoplay; keyboard-map; clipboard-write; screen-wake-lock"
  },
  {
    "id": "granny-3",
    "name": "Granny 3",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-12",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "",
    "cover": "img/granny-3.jpg?v=1797034669598",
    "url": "https://wasm.rip/files/granny/granny3.html"
  },
  {
    "id": "plauge",
    "name": "Plauge",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-12",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "",
    "cover": "img/plauge.jpg?v=1797034722981",
    "url": "https://wasm.rip/files/plauge/index.html"
  },
  {
    "id": "crashout-crew",
    "name": "Crashout Crew",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-12",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "",
    "cover": "img/crashout-crew.jpg?v=1797034763615",
    "url": "https://wasm.rip/files/cc/index.html"
  },
  {
    "id": "the-binding-of-isaac-repentance",
    "name": "The Binding of Isaac: Repentance+",
    "category": "Puzzle",
    "popularity": 70,
    "added": "2026-12-12",
    "emoji": "🧩",
    "colors": [
      "#a78bff",
      "#5b3fd1"
    ],
    "desc": "",
    "cover": "img/the-binding-of-isaac-repentance.jpg?v=1797034951805",
    "url": "https://tboi.online/",
    "allow": "fullscreen; gamepad; autoplay; keyboard-map; clipboard-write; screen-wake-lock"
  }
]/*END*/;
