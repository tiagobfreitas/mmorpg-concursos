# 🎨 GUIA DE EDIÇÃO COMPLETO

Como editar cada parte do jogo de forma fácil!

---

## 📚 1. EDITAR QUESTS (Missões)

### Localização
**Arquivo:** `/data/quests-educacionais.ts`

### Como Adicionar Nova Quest

```typescript
// EXEMPLO: Adicionar quest de História

// 1. Importe no topo se for nova matéria
export const questsHistoria: Quest[] = [
  {
    id: 'historia-brasil-colonial',
    name: 'Brasil Colonial',
    npcId: 'prof-historia',
    npcName: 'Prof. História',
    materia: 'História',
    dificuldade: 'Médio',
    description: 'Aprenda sobre o período colonial brasileiro!',
    objectives: [
      {
        id: 'questoes-colonial',
        description: 'Responder 10 questões sobre Brasil Colonial',
        type: 'answer',
        target: 10,
        current: 0
      }
    ],
    rewards: {
      xp: 600,
      coins: 300,
      items: ['livro-historia-brasil']
    },
    questions: [
      {
        id: 'hist-1',
        questao: 'Em que ano o Brasil foi descoberto?',
        opcoes: ['1492', '1500', '1530', '1550'],
        correta: 1,
        explicacao: 'O Brasil foi descoberto por Pedro Álvares Cabral em 1500.',
        dica: 'Pense nas grandes navegações!',
        materia: 'História',
        assunto: 'Brasil Colonial'
      },
      {
        id: 'hist-2',
        questao: 'Quem foi o primeiro governador-geral do Brasil?',
        opcoes: [
          'Pedro Álvares Cabral',
          'Tomé de Sousa',
          'Mem de Sá',
          'Duarte da Costa'
        ],
        correta: 1,
        explicacao: 'Tomé de Sousa foi o primeiro governador-geral, chegando em 1549.',
        materia: 'História',
        assunto: 'Brasil Colonial'
      }
      // Adicione mais 8 questões...
    ]
  }
];

// 2. Adicione ao array principal no final do arquivo
export const todasQuests: Quest[] = [
  ...questsPortugues,
  ...questsMatematica,
  ...questsInformatica,
  ...questsDireito,
  ...questsHistoria  // ← ADICIONE AQUI
];
```

### Editando Quest Existente

```typescript
// Encontre a quest em /data/quests-educacionais.ts
// Exemplo: Editar recompensas da quest de Crase

{
  id: 'portugues-crase-master',
  // ... resto da quest
  rewards: {
    xp: 800,        // ← MUDE DE 500 para 800
    coins: 400,     // ← MUDE DE 250 para 400
    items: ['livro-crase-sagrada', 'certificado-crase']  // ← ADICIONE MAIS ITENS
  }
}
```

---

## 🤖 2. EDITAR NPCs

### Localização
**Arquivo:** `/data/npcs-educacionais.ts`

### Como Adicionar Novo NPC

```typescript
// EXEMPLO: Adicionar Professor de Geografia

export const profGeografia: NPC = {
  id: 'prof-geografia',
  name: 'Prof. Mercator',
  title: 'Mestre da Geografia',
  sprite: 'npc-geografia',
  position: { x: 900, y: 500 },
  materia: 'Geografia',
  personalidade: 'Apaixonado por mapas e culturas. Sempre conta histórias de viagens.',
  dialogs: [
    {
      id: 'initial',
      trigger: 'initial',
      text: 'Olá, explorador! Sou o Prof. Mercator. Pronto para descobrir o mundo?',
      choices: [
        { text: 'Ensine-me Geografia!', action: 'continue', nextDialog: 'geografia' },
        { text: 'Até logo!', action: 'close' }
      ]
    },
    {
      id: 'geografia',
      trigger: 'quest',
      text: 'Vamos viajar pelo mundo sem sair do lugar! Aceita o desafio?',
      choices: [
        { text: 'Aceito!', action: 'accept-quest' },
        { text: 'Depois volto', action: 'close' }
      ]
    }
  ],
  quests: ['geografia-capitais', 'geografia-relevo'],
  dicas: [
    '🌍 Estude mapas regularmente!',
    '🌍 Relacione geografia com atualidades!',
    '🌍 Use mnemônicos para memorizar capitais!'
  ]
};

// Adicione ao array principal
export const todosNPCs: NPC[] = [
  draSofia,
  profPitagoras,
  einstein,
  senseiNinja,
  mercador,
  techGuru,
  juizSabio,
  profGeografia  // ← ADICIONE AQUI
];
```

### Editando Diálogos de NPC Existente

```typescript
// Em /data/npcs-educacionais.ts
// Encontre o NPC e edite os diálogos

export const draSofia: NPC = {
  // ...
  dialogs: [
    {
      id: 'initial',
      trigger: 'initial',
      text: 'Olá! Vamos estudar Português juntos?',  // ← EDITE O TEXTO AQUI
      choices: [
        { text: 'Sim!', action: 'continue' },
        { text: 'Agora não', action: 'close' }
      ]
    }
  ]
};
```

---

## 🎨 3. EDITAR VISUAL (UI)

### 3.1 Editar HUD

**Arquivo:** `/components/game/GameHUD.tsx`

```typescript
// Mudar cores da barra de HP
<div className="h-2 bg-gray-700 rounded-full overflow-hidden">
  <div 
    className="h-full bg-gradient-to-r from-green-600 to-green-500"  // ← MUDE AS CORES
    style={{ width: '100%' }}
  />
</div>

// Mudar cores da barra de XP
<div 
  className="h-full bg-gradient-to-r from-purple-600 to-purple-500"  // ← MUDE AQUI
  style={{ width: `${xpPercent}%` }}
/>
```

### 3.2 Editar Diálogo de NPC

**Arquivo:** `/components/game/NPCDialog.tsx`

```typescript
// Mudar cor do diálogo
<div className="bg-gradient-to-br from-blue-800 to-blue-900">  // ← CORES DO FUNDO

// Mudar borda
<div className="border-4 border-blue-600">  // ← COR DA BORDA

// Mudar tamanho
<div className="max-w-3xl">  // ← TAMANHO (2xl, 3xl, 4xl, 5xl)
```

### 3.3 Editar Chat

**Arquivo:** `/components/game/ChatBox.tsx`

```typescript
// Mudar cor do chat
<div className="bg-black/90 backdrop-blur-sm border-2 border-yellow-600/50">

// Mudar altura
<div className="h-80">  // ← ALTURA (h-60, h-80, h-96)

// Mudar largura
<div className="w-96">  // ← LARGURA (w-80, w-96, w-[500px])
```

---

## ⚙️ 4. EDITAR REGRAS DO JOGO

### 4.1 Recompensas e XP

**Arquivo:** `/server/rooms/ConcurseiroWorldRoom.ts`

```typescript
// Linha ~120 - Ajustar XP por level
const xpNeeded = player.level * 1000;  // ← MULTIPLIQUE POR OUTRO NÚMERO
// Exemplo: player.level * 500 (mais fácil subir de nível)
// Exemplo: player.level * 2000 (mais difícil)

// Ajustar moedas ganhas
player.coins += data.coinReward || 0;  // ← ADICIONE MULTIPLICADOR
// Exemplo: player.coins += (data.coinReward || 0) * 2; (dobro de moedas)
```

### 4.2 Velocidade do Jogador

**Arquivo:** `/game/scenes/WorldScene.ts`

```typescript
// Linha ~350 - Velocidade de movimento
const speed = 160;  // ← MUDE A VELOCIDADE
// Exemplo: 200 (mais rápido)
// Exemplo: 120 (mais lento)
```

### 4.3 Distância de Interação com NPC

**Arquivo:** `/game/scenes/WorldScene.ts`

```typescript
// Linha ~250 - Distância para interagir
if (distance < 80 && distance < closestDistance) {  // ← MUDE 80
// Exemplo: 120 (pode interagir de mais longe)
// Exemplo: 50 (precisa chegar mais perto)
```

### 4.4 Máximo de Jogadores por Sala

**Arquivo:** `/server/rooms/ConcurseiroWorldRoom.ts`

```typescript
// Linha ~40
maxClients = 50;  // ← MUDE O NÚMERO
// Exemplo: 100 (mais jogadores)
// Exemplo: 20 (menos jogadores, melhor performance)
```

---

## 🗺️ 5. EDITAR MAPA DO MUNDO

### 5.1 Criar Mapa no Tiled

1. **Baixe Tiled:** https://www.mapeditor.org/
2. **Crie novo mapa:**
   - Tamanho: 50x40 tiles
   - Tile size: 32x32 pixels
   - Tipo: Orthogonal

3. **Adicione layers:**
   - Ground (camada do chão)
   - Decoration (decoração)
   - Collision (colisões)

4. **Exporte como JSON:**
   - File → Export As → JSON
   - Salve em `/public/assets/maps/world-map.json`

### 5.2 Carregar Mapa Customizado

**Arquivo:** `/game/scenes/WorldScene.ts`

```typescript
// Linha ~80 - Carregar seu mapa
this.load.tilemapTiledJSON('world-map', '/assets/maps/seu-mapa.json');  // ← SEU ARQUIVO

// Linha ~150 - Ajustar bounds do mapa
this.physics.world.setBounds(0, 0, 1600, 1280);  // ← WIDTH, HEIGHT do seu mapa
```

---

## 🎵 6. ADICIONAR SONS E MÚSICA

### 6.1 Adicionar Música de Fundo

**Arquivo:** `/game/scenes/WorldScene.ts`

```typescript
// No método preload()
preload() {
  // ... outros loads
  
  // Carregar música
  this.load.audio('bgm-world', '/assets/sounds/musica-fundo.mp3');
  this.load.audio('sfx-step', '/assets/sounds/passo.mp3');
  this.load.audio('sfx-interact', '/assets/sounds/interacao.mp3');
}

// No método create()
create() {
  // ... resto do código
  
  // Tocar música de fundo
  this.bgm = this.sound.add('bgm-world', { 
    loop: true, 
    volume: 0.3 
  });
  this.bgm.play();
}

// No método update() - som de passos
update() {
  if (moving) {
    if (!this.stepSound?.isPlaying) {
      this.stepSound = this.sound.add('sfx-step', { volume: 0.1 });
      this.stepSound.play();
    }
  }
}
```

---

## 🏪 7. EDITAR LOJA DO MERCADOR

**Arquivo:** `/data/npcs-educacionais.ts`

```typescript
// Encontre o mercador e edite a loja
loja: [
  {
    id: 'super-boost',
    name: 'Super Boost de XP',
    description: '+200% XP por 2 horas',  // ← EDITE AQUI
    price: 1000,  // ← MUDE O PREÇO
    type: 'consumivel',
    effect: 'xp_boost_200_2h'  // ← EFEITO
  },
  // ADICIONE NOVO ITEM
  {
    id: 'avatar-especial',
    name: 'Avatar Lendário',
    description: 'Avatar exclusivo e raro',
    price: 5000,
    type: 'cosmetic',
    effect: 'avatar_legendary'
  }
]
```

---

## 🎯 8. CONFIGURAÇÕES GERAIS

### 8.1 Arquivo .env

**Arquivo:** `/.env`

```bash
# SERVIDOR
PORT=2567  # ← Porta do servidor

# CLIENTE
VITE_COLYSEUS_URL=ws://localhost:2567  # ← URL do servidor

# FEATURES
VITE_ENABLE_PVP=true  # ← Ativar/desativar PvP
VITE_ENABLE_CHAT=true  # ← Ativar/desativar chat
VITE_ENABLE_GUILDS=false  # ← Guilds (futuro)

# GAME BALANCE
MAX_PLAYERS_PER_ROOM=50  # ← Máximo de jogadores
XP_MULTIPLIER=1.0  # ← Multiplicador de XP (1.5 = 50% mais XP)
COINS_MULTIPLIER=1.0  # ← Multiplicador de moedas
```

---

## 🚀 9. TESTAR SUAS MUDANÇAS

### Após Editar Servidor
```bash
# Ctrl+C no terminal do servidor
# Depois:
npm run dev
```

### Após Editar Cliente
```bash
# Não precisa reiniciar! 
# Vite faz hot reload automaticamente
# Apenas salve o arquivo
```

### Após Editar Quests/NPCs
```bash
# Hot reload automático
# Apenas salve o arquivo
```

---

## ✅ CHECKLIST DE EDIÇÃO

### Conteúdo
- [ ] Adicionei novas quests
- [ ] Adicionei mais questões
- [ ] Editei diálogos de NPCs
- [ ] Adicionei novos NPCs
- [ ] Ajustei recompensas

### Visual
- [ ] Mudei cores do HUD
- [ ] Customizei diálogos
- [ ] Ajustei tamanhos
- [ ] Adicionei sons

### Gameplay
- [ ] Ajustei velocidade
- [ ] Balanceei XP
- [ ] Configurei dificuldade
- [ ] Testei multiplayer

### Mapa
- [ ] Criei mapa no Tiled
- [ ] Adicionei colisões
- [ ] Testei navegação

---

## 🐛 DEBUGGING

### Ver Logs do Servidor
```bash
# No terminal do servidor
# Você verá:
✅ João entrou no mundo!
🎮 João moveu para: 450, 320
💬 Nova mensagem: João: Olá!
```

### Ver Logs do Cliente
```bash
# Abra o navegador
# Pressione F12
# Aba Console
# Você verá:
✅ Conectado ao servidor! abc123
🎮 Jogador carregado
```

### Adicionar Logs Customizados

**Servidor:**
```typescript
console.log('🔍 DEBUG:', player.name, 'completou quest', questId);
```

**Cliente:**
```typescript
console.log('🔍 DEBUG: Quest aceita:', questId);
```

---

## 💡 DICAS RÁPIDAS

### 1. Mudanças Rápidas sem Reiniciar
- Editar quests/NPCs → Hot reload ✅
- Editar componentes React → Hot reload ✅
- Editar servidor → Reiniciar ❌

### 2. Testar Multiplayer Solo
Abra 2 abas do navegador:
- Aba 1: Login como "João"
- Aba 2: Login como "Maria"

### 3. Balancear Dificuldade
```typescript
// Fácil: 70% para passar
const passed = score >= 70;

// Médio: 80% para passar
const passed = score >= 80;

// Difícil: 90% para passar
const passed = score >= 90;
```

### 4. Adicionar Emojis aos Diálogos
```typescript
text: '🎉 Parabéns! Você completou a missão! 🏆'
```

---

## 📞 PRECISA DE AJUDA?

### Erro Comum 1: Servidor não conecta
```bash
# Solução:
cd server
rm -rf node_modules
npm install
npm run dev
```

### Erro Comum 2: Imports não encontrados
```bash
# Solução:
npm install
# Ou
npm install phaser colyseus.js
```

### Erro Comum 3: Port já em uso
```bash
# Mude a porta no .env
PORT=2568
```

---

**🎮 Bom desenvolvimento! Divirta-se editando seu MMORPG!**
