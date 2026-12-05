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
  {"name":"Multiplayer","icon":"👥","colors":["#6f8cff","#8265ff"]}
]/*END*/;

const GAMES = /*GAMES*/[
  {
    "id": "geometry-dash",
    "name": "Geometry Dash",
    "category": "Plataforma",
    "popularity": 98,
    "added": "2026-11-30",
    "emoji": "🔷",
    "colors": [
      "#7b4dff",
      "#1b2a8f"
    ],
    "featured": true,
    "desc": "Pule, voe e desvie de espinhos em fases que seguem o ritmo da música.",
    "cover": "",
    "url": ""
  },
  {
    "id": "slope",
    "name": "Slope",
    "category": "Corrida",
    "popularity": 94,
    "added": "2026-11-12",
    "emoji": "🟢",
    "colors": [
      "#16d6a0",
      "#0b3d63"
    ],
    "desc": "Role uma bola em alta velocidade por uma rampa infinita cheia de obstáculos.",
    "cover": "",
    "url": ""
  },
  {
    "id": "2048",
    "name": "2048",
    "category": "Puzzle",
    "popularity": 90,
    "added": "2026-10-21",
    "emoji": "🔢",
    "colors": [
      "#ffb03b",
      "#c4501f"
    ],
    "desc": "Deslize e combine blocos iguais até chegar ao número 2048.",
    "cover": "img/2048.jpg?v=1796510346055",
    "url": ""
  },
  {
    "id": "plants-vs-zombies",
    "name": "Plants vs. Zombies",
    "category": "Estratégia",
    "popularity": 92,
    "added": "2026-11-05",
    "emoji": "🌻",
    "colors": [
      "#6fd35b",
      "#1f6b3a"
    ],
    "desc": "Plante defensores no jardim e segure a invasão de zumbis até o amanhecer.",
    "cover": "",
    "url": ""
  },
  {
    "id": "fireboy-and-watergirl",
    "name": "Fireboy and Watergirl",
    "category": "Aventura",
    "popularity": 88,
    "added": "2026-09-18",
    "emoji": "🔥",
    "colors": [
      "#ff6a3d",
      "#1d7cf2"
    ],
    "desc": "Dupla cooperativa: cada personagem tem seus perigos e só juntos chegam à saída.",
    "cover": "",
    "url": ""
  },
  {
    "id": "worlds-hardest-game",
    "name": "World's Hardest Game",
    "category": "Ação",
    "popularity": 80,
    "added": "2026-08-30",
    "emoji": "🟥",
    "colors": [
      "#ff5d6c",
      "#472b7a"
    ],
    "desc": "Leve o quadrado vermelho até a zona verde sem tocar nos círculos azuis.",
    "cover": "",
    "url": ""
  },
  {
    "id": "cookie-clicker",
    "name": "Cookie Clicker",
    "category": "Simulação",
    "popularity": 91,
    "added": "2026-10-02",
    "emoji": "🍪",
    "colors": [
      "#d9955a",
      "#6b3a22"
    ],
    "desc": "Clique, compre melhorias e construa um império de biscoitos.",
    "cover": "",
    "url": ""
  },
  {
    "id": "retro-bowl",
    "name": "Retro Bowl",
    "category": "Simulação",
    "popularity": 85,
    "added": "2026-11-22",
    "emoji": "🏈",
    "colors": [
      "#4fb3ff",
      "#1d3d9e"
    ],
    "desc": "Comande um time de futebol americano em estilo retrô: jogadas, contratações e temporadas.",
    "cover": "",
    "url": ""
  },
  {
    "id": "moto-x3m",
    "name": "Moto X3M",
    "category": "Corrida",
    "popularity": 89,
    "added": "2026-09-25",
    "emoji": "🏍️",
    "colors": [
      "#ffcf3f",
      "#d2461e"
    ],
    "desc": "Manobras e saltos em pistas cheias de armadilhas, de olho no cronômetro.",
    "cover": "",
    "url": ""
  },
  {
    "id": "basketball-stars",
    "name": "Basketball Stars",
    "category": "Multiplayer",
    "popularity": 83,
    "added": "2026-11-18",
    "emoji": "🏀",
    "colors": [
      "#ff8a3d",
      "#6a2ec7"
    ],
    "desc": "Partidas rápidas de basquete 1 contra 1, contra o computador ou um amigo.",
    "cover": "",
    "url": ""
  },
  {
    "id": "tetris",
    "name": "Tetris",
    "category": "Puzzle",
    "popularity": 93,
    "added": "2026-12-02",
    "emoji": "🟪",
    "colors": [
      "#9a6bff",
      "#2e3fb8"
    ],
    "desc": "Encaixe as peças que caem, complete linhas e aguente o ritmo que acelera.",
    "cover": "",
    "url": ""
  },
  {
    "id": "super-mario-63",
    "name": "Super Mario 63",
    "category": "Plataforma",
    "popularity": 86,
    "added": "2026-10-14",
    "emoji": "⭐",
    "colors": [
      "#ff5252",
      "#2b4fd6"
    ],
    "desc": "Fã-game de plataforma com dezenas de fases, poderes e chefes para explorar.",
    "cover": "",
    "url": ""
  }
]/*END*/;
