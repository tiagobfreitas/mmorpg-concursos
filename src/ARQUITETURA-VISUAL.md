# 🏗️ ARQUITETURA VISUAL DO SISTEMA

## 📊 Visão Geral em Camadas

```
┌─────────────────────────────────────────────────────────────────┐
│                        CAMADA DE APRESENTAÇÃO                   │
│                         (React + Tailwind)                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐  │
│  │   NPCDialog    │  │    GameHUD     │  │   ChatBox      │  │
│  │   (React)      │  │   (React)      │  │   (React)      │  │
│  └────────────────┘  └────────────────┘  └────────────────┘  │
│                                                                 │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐  │
│  │ QuestTracker   │  │ Notification   │  │ Inventário     │  │
│  │   (React)      │  │   (React)      │  │   (React)      │  │
│  └────────────────┘  └────────────────┘  └────────────────┘  │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                        CAMADA DE JOGO                           │
│                         (Phaser.js)                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    WorldScene                            │  │
│  │                                                          │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │  │
│  │  │  Player  │ │  NPCs    │ │  Others  │ │  Map     │  │  │
│  │  │  Sprite  │ │  Sprites │ │  Players │ │  Tiles   │  │  │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │  │
│  │                                                          │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐               │  │
│  │  │ Physics  │ │Animations│ │  Camera  │               │  │
│  │  │  Engine  │ │  Manager │ │  Follow  │               │  │
│  │  └──────────┘ └──────────┘ └──────────┘               │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                        CAMADA DE REDE                           │
│                    (Colyseus Client)                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │               WebSocket Connection                       │  │
│  │              (Binary Protocol)                           │  │
│  │                                                          │  │
│  │  ┌────────────────────┐  ┌────────────────────┐        │  │
│  │  │  State Updates     │  │  Messages          │        │  │
│  │  │  (Delta Patches)   │  │  (Events)          │        │  │
│  │  └────────────────────┘  └────────────────────┘        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                              ↕️
                       WebSocket (ws://)
                              ↕️
┌─────────────────────────────────────────────────────────────────┐
│                      SERVIDOR COLYSEUS                          │
│                      (Node.js + Express)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                 Room Manager                             │  │
│  │                                                          │  │
│  │  ┌────────────────┐  ┌────────────────┐               │  │
│  │  │ Concurseiro    │  │  Biblioteca    │               │  │
│  │  │  WorldRoom     │  │    Room        │               │  │
│  │  │  (50 players)  │  │  (20 players)  │               │  │
│  │  └────────────────┘  └────────────────┘               │  │
│  │                                                          │  │
│  │  ┌────────────────┐  ┌────────────────┐               │  │
│  │  │ Laboratório    │  │  Arena         │               │  │
│  │  │    Room        │  │  Simulados     │               │  │
│  │  │  (20 players)  │  │  (2 players)   │               │  │
│  │  └────────────────┘  └────────────────┘               │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                  State Manager                           │  │
│  │                                                          │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐       │  │
│  │  │  Players   │  │   NPCs     │  │   Chat     │       │  │
│  │  │   State    │  │   State    │  │  Messages  │       │  │
│  │  └────────────┘  └────────────┘  └────────────┘       │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                              ↕️
                     Database (Optional)
                              ↕️
┌─────────────────────────────────────────────────────────────────┐
│                       PERSISTÊNCIA                              │
│                   (Supabase / PostgreSQL)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐  │
│  │    Players     │  │    Quests      │  │    Items       │  │
│  │    Table       │  │    Table       │  │    Table       │  │
│  └────────────────┘  └────────────────┘  └────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Fluxo de Dados - Movimento do Jogador

```
                    CLIENTE                                SERVER

1. Usuário pressiona ⬆️
         │
         ↓
2. Phaser detecta input
   (WorldScene.update)
         │
         ↓
3. Atualiza sprite local
   player.setVelocityY(-160)
         │
         ↓
4. Envia para servidor ─────────→  5. Recebe movimento
   room.send('move', {x, y})           onMessage('move')
                                              │
                                              ↓
                                       6. Valida posição
                                          (anti-cheat)
                                              │
                                              ↓
                                       7. Atualiza state
                                          player.x = x
                                          player.y = y
                                              │
                                              ↓
                         8. Broadcast    ←──── Delta Patch
                            (Binary)           enviado para
                                              TODOS os clientes
         ↓
9. Outros clientes recebem
   room.state.players.onChange()
         │
         ↓
10. Atualizam sprites
    otherPlayer.setPosition(x, y)
         │
         ↓
11. Renderizam frame
    (60 FPS)
```

---

## 🎭 Fluxo de Interação com NPC

```
CLIENTE                         SERVER                    OUTROS CLIENTES

1. Player próximo NPC (< 80px)
         │
         ↓
2. Mostrar prompt "[E] Falar"
         │
         ↓
3. Pressiona E
         │
         ↓
4. room.send('start-dialog', 
   { npcId: 'dra-sofia' })
         │
         └───────────────────────→ 5. onMessage('start-dialog')
                                         │
                                         ↓
                                   6. Verifica proximidade
                                      (anti-cheat)
                                         │
                                         ↓
                                   7. player.inDialog = true
                                         │
                                         ↓
                                   8. client.send('npc-dialog',
                                      { npc data... })
         ↓
9. Recebe dados do NPC
   onMessage('npc-dialog')
         │
         ↓
10. Phaser emite evento
    scene.events.emit('open-npc-dialog')
         │
         ↓
11. React escuta evento
         │
         ↓
12. Abre <NPCDialog />
         │
         ↓
13. Usuário lê diálogos
         │
         ↓
14. Clica "Ver Missão"
         │
         ↓
15. Mostra detalhes da quest
         │
         ↓
16. Clica "Aceitar"
         │
         ↓
17. room.send('accept-quest',
    { questId, questName })
         │
         └───────────────────────→ 18. onMessage('accept-quest')
                                          │
                                          ↓
                                    19. player.currentQuest = id
                                          │
                                          ↓
                                    20. broadcast('player-accepted-quest')
                                          │
                                          └──────────────────→ 21. Notificação
                                                                  "João aceitou
                                                                   quest!"
         ↓
22. Fecha diálogo
         │
         ↓
23. Mostra <QuestTracker />
```

---

## 💬 Fluxo de Chat

```
CLIENTE A                       SERVER                    CLIENTE B

1. Pressiona ENTER
         │
         ↓
2. Abre <ChatBox />
         │
         ↓
3. Digita "Olá pessoal!"
         │
         ↓
4. Pressiona ENTER
         │
         ↓
5. room.send('chat',
   { message: 'Olá pessoal!' })
         │
         └───────────────────────→ 6. onMessage('chat')
                                         │
                                         ↓
                                   7. Valida mensagem
                                      - length <= 200
                                      - não vazia
                                      - anti-spam
                                         │
                                         ↓
                                   8. Cria ChatMessage
                                      - playerId
                                      - playerName
                                      - message
                                      - timestamp
                                         │
                                         ↓
                                   9. state.chatMessages.push()
                                         │
                                         ↓
                                   10. broadcast('new-chat-message')
                                         │
         ↓                               ↓                    ↓
11. Recebe broadcast          12. Recebe broadcast
    onMessage()                   onMessage()
         │                               │
         ↓                               ↓
13. Adiciona à lista          14. Adiciona à lista
    de mensagens                  de mensagens
         │                               │
         ↓                               ↓
15. Renderiza:                16. Renderiza:
    "Você: Olá pessoal!"          "João: Olá pessoal!"
```

---

## 🎯 Fluxo de Quest Completa

```
1. Aceitar Quest
   ├─ room.send('accept-quest')
   ├─ player.currentQuest = id
   └─ Mostrar QuestTracker

2. Jogar Minigame
   ├─ Responder questões
   ├─ Atualizar progresso local
   └─ progress: 0% → 100%

3. Completar Quest
   ├─ room.send('complete-quest', {
   │    questId,
   │    xpReward: 500,
   │    coinReward: 250
   │  })
   └─ player.currentQuest = ""

4. Servidor Processa
   ├─ player.xp += 500
   ├─ player.coins += 250
   ├─ Verificar level up
   │  └─ Se xp >= level * 1000:
   │     ├─ player.level++
   │     └─ broadcast('level-up')
   └─ Salvar no banco (opcional)

5. Cliente Recebe Confirmação
   ├─ onMessage('quest-completed')
   ├─ Fechar QuestTracker
   ├─ Mostrar Notification
   │  └─ "+500 XP, +250 moedas"
   └─ Se level up:
      └─ Mostrar animação especial
```

---

## 🗺️ Fluxo de Múltiplas Salas

```
                    MUNDO PRINCIPAL
                 (concurseiro_world)
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ↓                ↓                ↓
   ┌──────────┐    ┌──────────┐    ┌──────────┐
   │BIBLIOTECA│    │   LAB    │    │  ARENA   │
   │  (Room)  │    │  (Room)  │    │  (Room)  │
   └──────────┘    └──────────┘    └──────────┘
         ↑                ↑                ↑
         │                │                │
         │   Portal       │   Portal       │   Portal
         │    🚪          │    🚪          │    🚪
         │                │                │
         └────────────────┴────────────────┘
                          │
                     JOGADOR
                   (pode transitar)

TELEPORTE:
1. Player colide com portal
2. room.leave()  // Sai da sala atual
3. client.joinOrCreate('biblioteca')  // Entra na nova
4. Reconfigura listeners
5. Carrega nova cena Phaser
```

---

## 📡 Protocolo de Comunicação

### Mensagens Cliente → Servidor

| Evento | Dados | Descrição |
|--------|-------|-----------|
| `move` | `{x, y, direction, moving}` | Movimento do jogador |
| `chat` | `{message}` | Mensagem de chat |
| `start-dialog` | `{npcId}` | Iniciar conversa com NPC |
| `close-dialog` | - | Fechar diálogo |
| `accept-quest` | `{questId, questName}` | Aceitar missão |
| `complete-quest` | `{questId, xpReward, coinReward}` | Completar missão |
| `emote` | `{emote}` | Fazer emote |

### Mensagens Servidor → Cliente

| Evento | Dados | Descrição |
|--------|-------|-----------|
| `npc-dialog` | `{npcId, npcName, questId, hasQuest}` | Dados do diálogo |
| `player-joined` | `{playerId, playerName, level}` | Jogador entrou |
| `player-left` | `{playerId, playerName}` | Jogador saiu |
| `new-chat-message` | `{playerName, message}` | Nova mensagem |
| `player-level-up` | `{playerId, playerName, newLevel}` | Level up |
| `quest-completed` | `{xpGained, coinsGained}` | Quest completa |

### State Synchronization (Automático)

```typescript
// Colyseus sincroniza automaticamente via @colyseus/schema
room.state.players.onChange((player, sessionId) => {
  // Atualiza sprite automaticamente
  updatePlayerSprite(player);
});
```

---

## 🔒 Segurança e Anti-Cheat

```
┌─────────────────────────────────────┐
│         VALIDAÇÕES SERVIDOR         │
├─────────────────────────────────────┤
│                                     │
│  ✅ Validar Posição                │
│     - Dentro dos bounds do mapa     │
│     - Velocidade máxima             │
│     - Não atravessar paredes        │
│                                     │
│  ✅ Validar Proximidade             │
│     - NPC a menos de 80px           │
│     - Portal a menos de 50px        │
│                                     │
│  ✅ Validar Quest                   │
│     - Player tem a quest?           │
│     - Quest não completada antes?   │
│     - Requisitos atendidos?         │
│                                     │
│  ✅ Validar Chat                    │
│     - Máximo 200 caracteres         │
│     - Não vazio                     │
│     - Rate limiting (anti-spam)     │
│                                     │
│  ✅ Validar Recompensas             │
│     - Valores dentro dos limites    │
│     - Não duplicar recompensas      │
│                                     │
└─────────────────────────────────────┘
```

---

## 📊 Performance e Otimização

### Taxa de Atualização

```
┌────────────────────────────────────────┐
│  CLIENTE (Phaser)                      │
│  - Renderização: 60 FPS                │
│  - Update loop: 60 Hz                  │
│  - Envio de posição: 20 Hz (throttle) │
└────────────────────────────────────────┘
              ↕️ WebSocket
┌────────────────────────────────────────┐
│  SERVIDOR (Colyseus)                   │
│  - Simulation loop: 10 Hz (100ms)      │
│  - Broadcast: Delta patches            │
│  - Binary protocol: @colyseus/schema   │
└────────────────────────────────────────┘
```

### Otimizações Implementadas

1. **Delta Patches**: Apenas mudanças são enviadas
2. **Binary Protocol**: Mais eficiente que JSON
3. **Throttling**: Limitar envio de dados
4. **Object Pooling**: Reusar sprites
5. **Lazy Loading**: Componentes sob demanda
6. **Spritesheet**: Menos HTTP requests

---

## 🎮 Escalabilidade

```
                  Load Balancer
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ↓              ↓              ↓
   Server 1       Server 2       Server 3
   (2567)         (2568)         (2569)
        │              │              │
   50 players     50 players     50 players
   por sala       por sala       por sala
        │              │              │
   Várias         Várias         Várias
   salas          salas          salas
   ativas         ativas         ativas
```

**Capacidade por servidor:**
- 1 servidor = ~200-500 jogadores simultâneos
- Depende de: CPU, RAM, rede

**Horizontal Scaling:**
- Adicione mais servidores conforme necessário
- Use Redis para state compartilhado (opcional)
- Load balancer distribui conexões

---

## 💾 Estrutura de Dados

### Player Schema

```typescript
class Player extends Schema {
  @type("string") id: string;
  @type("string") sessionId: string;
  @type("string") name: string;
  @type("number") x: number;
  @type("number") y: number;
  @type("string") avatar: string;
  @type("string") direction: string;
  @type("boolean") moving: boolean;
  @type("number") level: number;
  @type("number") xp: number;
  @type("number") coins: number;
  @type("string") currentQuest: string;
  @type("number") questProgress: number;
  @type("boolean") inDialog: boolean;
}
```

### NPC Schema

```typescript
class NPC extends Schema {
  @type("string") id: string;
  @type("string") name: string;
  @type("number") x: number;
  @type("number") y: number;
  @type("string") sprite: string;
  @type("string") questId: string;
  @type("boolean") hasQuest: boolean;
  @type("number") nearbyPlayersCount: number;
}
```

---

Essa é a arquitetura completa do sistema MMORPG educacional! 🎮✨
