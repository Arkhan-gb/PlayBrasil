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
    "id": "gta-v",
    "name": "gta V",
    "category": "Aventura",
    "popularity": 99,
    "added": "2026-12-06",
    "emoji": "🧭",
    "colors": [
      "#2dd4a7",
      "#0e7c86"
    ],
    "desc": "Um jogo de mapa aberto, onde tudo é liberado",
    "cover": "",
    "url": ""
  }
]/*END*/;
