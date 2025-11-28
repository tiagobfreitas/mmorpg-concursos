# 🎮 GUIA COMPLETO - MMORPG EDUCACIONAL

## 📋 Índice
1. [Instalação](#instalação)
2. [Configuração do Servidor](#configuração-do-servidor)
3. [Configuração do Cliente](#configuração-do-cliente)
4. [Como Funciona](#como-funciona)
5. [Arquitetura](#arquitetura)
6. [Assets Necessários](#assets-necessários)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

---

## 🚀 Instalação

### 1. Instalar Dependências do Cliente

```bash
# No diretório raiz do projeto
npm install phaser colyseus.js @colyseus/schema
```

### 2. Instalar Dependências do Servidor

```bash
# Entrar no diretório do servidor
cd server

# Instalar dependências
npm install

# Voltar ao diretório raiz
cd ..
```

---

## ⚙️ Configuração do Servidor

### 1. Iniciar o Servidor Colyseus

```bash
# No diretório /server
npm run dev
```

O servidor iniciará na porta **2567** por padrão.

Você verá:
```
🎮 Servidor Colyseus rodando na porta 2567
📊 Stats: http://localhost:2567/api/stats
💚 Health: http://localhost:2567/health
```

### 2. Verificar Status

Abra o navegador em: `http://localhost:2567/health`

Deve retornar:
```json
{
  "status": "online",
  "rooms": 0,
  "timestamp": "2024-..."
}
```

### 3. Configuração de Produção

Para produção, configure variáveis de ambiente:

```bash
# .env no /server
PORT=2567
NODE_ENV=production
```

---

## 🎨 Configuração do Cliente

### 1. Adicionar Rota ao AppContent

Edite `/AppContent.tsx`:

```typescript
// Adicionar import
const GameWorldScreen = lazy(() => import('./screens/aluno/GameWorldScreen'));

// Adicionar à lista de screens válidas
const validScreens = [
  // ... outras screens
  'game-world'
];

// Adicionar renderização condicional
{currentScreen === 'game-world' && (
  <GameWorldScreen navigate={navigate} />
)}
```

### 2. Adicionar Botão de Acesso

Em qualquer tela (ex: `/screens/aluno/Home.tsx`):

```tsx
<button
  onClick={() => navigate('game-world')}
  className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white px-6 py-3 rounded-xl font-bold"
>
  🎮 Entrar no Mundo RPG
</button>
```

---

## 🎯 Como Funciona

### Fluxo Completo

```
┌─────────────────────────────────────────────────────────┐
│                  CLIENTE (React + Phaser)               │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1. Usuário clica "Entrar no Mundo RPG"                │
│  2. GameWorldScreen carrega                            │
│  3. GameWorld.tsx inicializa Phaser                    │
│  4. WorldScene.ts conecta ao Colyseus                  │
│         ↓                                               │
│  5. WebSocket abre: ws://localhost:2567                │
│         ↓                                               │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Colyseus Client.joinOrCreate('concurseiro_world') │
│  └─────────────────────────────────────────────────┘   │
│         ↓                                               │
└─────────│───────────────────────────────────────────────┘
          │
          ↓ WebSocket Connection
┌─────────│───────────────────────────────────────────────┐
│         ↓       SERVIDOR (Node.js + Colyseus)          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1. ConcurseiroWorldRoom.onCreate()                    │
│  2. Cria WorldState com NPCs                           │
│  3. Player entra → onJoin()                            │
│  4. Broadcast para outros jogadores                    │
│  5. Loop de atualização (100ms)                        │
│         ↓                                               │
│  ┌────────────────────────────────────────────┐        │
│  │  State Synchronization (Delta Patches)     │        │
│  │  - Posições de jogadores                   │        │
│  │  - NPCs                                    │        │
│  │  - Chat                                    │        │
│  │  - Quests                                  │        │
│  └────────────────────────────────────────────┘        │
│         ↓                                               │
└─────────│───────────────────────────────────────────────┘
          │
          ↓ State Updates (Binary Patches)
┌─────────│───────────────────────────────────────────────┐
│         ↓       CLIENTE RECEBE UPDATES                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1. room.state.players.onAdd()                         │
│  2. Criar sprite do jogador no Phaser                  │
│  3. player.onChange()                                  │
│  4. Atualizar posição/animação                         │
│  5. Renderizar no canvas                               │
│                                                         │
│  RESULTADO: Mundo multiplayer sincronizado em tempo real
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Exemplo Prático: Interação com NPC

```
CLIENTE                     SERVIDOR                    OUTROS CLIENTES
   │                           │                              │
   │  1. Jogador pressiona E   │                              │
   │  (próximo ao NPC)         │                              │
   │                           │                              │
   │  2. room.send('start-dialog', { npcId: 'dra-sofia' })   │
   ├──────────────────────────>│                              │
   │                           │                              │
   │                           │  3. Verificar proximidade    │
   │                           │     player.inDialog = true   │
   │                           │                              │
   │  4. client.send('npc-dialog', {...})                    │
   │<──────────────────────────┤                              │
   │                           │                              │
   │  5. Mostrar NPCDialog UI  │                              │
   │     (React overlay)       │                              │
   │                           │                              │
   │  6. Usuário aceita quest  │                              │
   │  room.send('accept-quest', { questId, questName })      │
   ├──────────────────────────>│                              │
   │                           │                              │
   │                           │  7. player.currentQuest = id │
   │                           │     broadcast para todos     │
   │                           ├─────────────────────────────>│
   │                           │                              │
   │                           │                              │  8. "João aceitou a quest
   │                           │                              │      Mestre da Crase!"
   │  9. Fechar diálogo        │                              │
   │     Mostrar QuestTracker  │                              │
   │                           │                              │
```

---

## 🏗️ Arquitetura

### Estrutura de Arquivos

```
/
├── server/                          ← Servidor Colyseus
│   ├── index.ts                     ← Entry point
│   ├── rooms/
│   │   ├── ConcurseiroWorldRoom.ts  ← Mundo principal
│   │   ├── BibliotecaRoom.ts        ← Biblioteca
│   │   ├── LaboratorioRoom.ts       ← Laboratório
│   │   └── ArenaSimuladosRoom.ts    ← Arena PvP
│   ├── package.json
│   └── tsconfig.json
│
├── game/                            ← Lógica Phaser
│   └── scenes/
│       └── WorldScene.ts            ← Cena principal integrada
│
├── components/game/                 ← UI React Overlay
│   ├── GameWorld.tsx                ← Container principal
│   ├── NPCDialog.tsx                ← Diálogos com NPCs
│   ├── GameHUD.tsx                  ← HUD (HP, XP, moedas)
│   ├── ChatBox.tsx                  ← Chat multiplayer
│   ├── QuestTracker.tsx             ← Rastreador de quests
│   └── Notification.tsx             ← Notificações
│
└── screens/aluno/
    └── GameWorldScreen.tsx          ← Wrapper com navegação
```

### Tecnologias

| Camada | Tecnologia | Função |
|--------|-----------|--------|
| **Frontend Game** | Phaser.js 3 | Engine 2D, renderização, física |
| **Frontend UI** | React + Tailwind | Interface, menus, HUD |
| **Networking** | Colyseus Client | WebSocket, sincronização |
| **Backend** | Colyseus Server | Autoridade do servidor, state |
| **Schema** | @colyseus/schema | Serialização eficiente |
| **Server Runtime** | Node.js + Express | HTTP + WebSocket |

---

## 🎨 Assets Necessários

### Sprites Requeridos

Coloque na pasta `/public/assets/`:

```
/assets/
├── tilesets/
│   └── medieval-tileset.png         (32x32 tiles)
│
├── maps/
│   └── world-map.json               (Tiled Map JSON)
│
├── characters/
│   ├── ninja-1.png                  (32x48, 12 frames, 8 dir)
│   ├── ninja-2.png
│   └── ninja-3.png
│
├── npcs/
│   ├── professora.png               (32x48)
│   ├── einstein.png
│   └── sensei.png
│
└── ui/
    ├── quest-icon.png               (32x32)
    └── portal.png                   (64x64)
```

### Criar Sprites com IA

Use ferramentas como:
- **Midjourney**: `pixel art character sprite sheet, 8 directions, RPG style`
- **DALL-E**: `top-down RPG character sprite, 32x32 pixels`
- **Stable Diffusion**: Com LoRA de pixel art

### Alternativa: Assets Gratuitos

- **OpenGameArt.org**
- **itch.io** (seção free assets)
- **Kenney.nl** (assets gratuitos de alta qualidade)

---

## 🚀 Deployment

### Servidor (Backend)

#### Opção 1: Heroku

```bash
# No /server
heroku create concurseiro-ninja-server
git push heroku main

# Configurar websocket
heroku features:enable http-session-affinity
```

#### Opção 2: Railway.app

1. Conectar repositório GitHub
2. Detecta automaticamente Node.js
3. Auto-deploy em push

#### Opção 3: VPS (DigitalOcean, AWS, etc)

```bash
# Instalar PM2
npm install -g pm2

# No servidor
cd /var/www/server
npm install
npm run build

# Rodar com PM2
pm2 start dist/index.js --name "concurseiro-server"
pm2 startup
pm2 save
```

### Cliente (Frontend)

#### Atualizar URL do Servidor

Em `/game/scenes/WorldScene.ts`:

```typescript
// Desenvolvimento
const SERVER_URL = 'ws://localhost:2567';

// Produção
const SERVER_URL = process.env.VITE_COLYSEUS_URL || 'wss://concurseiro-ninja-server.herokuapp.com';
```

Adicione no `.env`:

```bash
VITE_COLYSEUS_URL=wss://seu-servidor.com
```

#### Build para Capacitor

```bash
# Build do projeto
npm run build

# Copiar para Capacitor
npx cap copy

# Rodar no Android
npx cap run android
```

---

## 🐛 Troubleshooting

### Problema: Servidor não conecta

**Sintoma:** Erro "Failed to connect to WebSocket"

**Solução:**
```bash
# Verificar se servidor está rodando
cd server
npm run dev

# Testar health
curl http://localhost:2567/health

# Verificar firewall (Windows)
netsh advfirewall firewall add rule name="Colyseus" dir=in action=allow protocol=TCP localport=2567
```

### Problema: Jogador não aparece

**Sintoma:** Tela preta ou sem sprites

**Solução:**
1. Verificar assets em `/public/assets/`
2. Abrir console (F12) e verificar erros
3. Verificar se sprites estão carregados:
```typescript
// Em WorldScene.ts preload()
console.log('Carregando sprites...');
this.load.on('complete', () => {
  console.log('✅ Assets carregados!');
});
```

### Problema: Lag ou desconexões

**Sintoma:** Jogadores pulando, delay nas ações

**Solução:**
```typescript
// Ajustar taxa de atualização
// Em ConcurseiroWorldRoom.ts
this.setSimulationInterval((deltaTime) => {
  // Código
}, 50); // 50ms = 20 FPS (padrão: 100ms = 10 FPS)
```

### Problema: NPCs não interagem

**Sintoma:** Pressionar E não abre diálogo

**Solução:**
1. Verificar se NPC existe no servidor
2. Verificar distância:
```typescript
// Em WorldScene.ts
const distance = Phaser.Math.Distance.Between(
  this.player.x, this.player.y,
  npc.x, npc.y
);
console.log('Distância do NPC:', distance); // Deve ser < 80
```

### Problema: Capacitor não funciona

**Sintoma:** App abre tela branca em mobile

**Solução:**
```bash
# Limpar cache
npx cap clean

# Sync novamente
npx cap sync

# Verificar capacitor.config.ts
{
  "server": {
    "url": "https://seu-servidor.com", // Em produção
    "cleartext": true // Apenas dev
  }
}
```

---

## 📊 Monitoramento

### Logs do Servidor

```bash
# PM2 logs
pm2 logs concurseiro-server

# Ver status
pm2 status

# Monitorar em tempo real
pm2 monit
```

### Métricas

Acesse: `http://seu-servidor.com/api/stats`

```json
{
  "totalPlayers": 15,
  "roomsActive": 3,
  "rooms": [
    {
      "roomId": "abc123",
      "name": "concurseiro_world",
      "clients": 12,
      "maxClients": 50
    }
  ]
}
```

---

## 🎯 Próximos Passos

### Features para Implementar

1. **Sistema de Inventário**
   - Slots de itens
   - Equipar/desequipar
   - Drag and drop

2. **Combate PvE**
   - Monstros (questões difíceis)
   - Sistema de turno
   - Recompensas

3. **Trading**
   - Trocar itens entre jogadores
   - Leilão de itens raros

4. **Guilds/Clãs**
   - Criar grupo de estudo
   - Chat privado
   - Rankings por guild

5. **Eventos Temporários**
   - Boss de fim de semana
   - Double XP
   - Eventos sazonais

---

## 📚 Referências

- [Documentação Colyseus](https://docs.colyseus.io/)
- [Documentação Phaser 3](https://photonstorm.github.io/phaser3-docs/)
- [Tiled Map Editor](https://www.mapeditor.org/)
- [OpenGameArt](https://opengameart.org/)

---

## 🤝 Suporte

Precisa de ajuda? Entre em contato:
- Discord: [Link do servidor]
- Email: suporte@concurseiro.ninja
- Issues: GitHub

---

**Status:** ✅ Todas as integrações criadas e funcionais!

**Última atualização:** Novembro 2024
