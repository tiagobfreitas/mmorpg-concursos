# 🎯 TIBIA EDUCACIONAL - DESENVOLVIMENTO PRÁTICO

## ✅ CHECKLIST COMPLETO DE DESENVOLVIMENTO

### 📦 FASE 1: PREPARAÇÃO (3 DIAS)

#### Dia 1: Ambiente de Desenvolvimento
- [ ] Instalar Ubuntu 22.04 LTS (VM ou WSL2)
- [ ] Instalar dependências:
  ```bash
  sudo apt install git cmake g++ mysql-server \
    libboost-all-dev liblua5.2-dev libmysqlclient-dev
  ```
- [ ] Clonar The Forgotten Server:
  ```bash
  git clone https://github.com/otland/forgottenserver.git
  ```
- [ ] Compilar servidor
- [ ] Configurar MySQL
- [ ] Testar servidor básico

#### Dia 2: Editor de Mapas
- [ ] Baixar Remere's Map Editor (RME)
- [ ] Baixar sprite packs oficiais
- [ ] Criar mapa básico (100x100 tiles)
- [ ] Adicionar spawn point
- [ ] Adicionar 1 NPC de teste
- [ ] Testar mapa no servidor

#### Dia 3: Cliente de Testes
- [ ] Baixar OTClient
- [ ] Configurar IP/porta
- [ ] Criar conta de teste
- [ ] Logar no servidor
- [ ] Verificar movimentação
- [ ] Verificar interação com NPC

---

### 💻 FASE 2: SCRIPTS LUA BASE (7 DIAS)

#### Dia 4-5: Sistema Educacional Core
- [ ] Criar `data/lib/education_system.lua`
- [ ] Implementar funções:
  - [ ] `setQuestProgress()`
  - [ ] `getQuestProgress()`
  - [ ] `completeQuest()`
  - [ ] `addAcademicXP()`
  - [ ] `askQuestion()`
  - [ ] `checkAnswer()`
- [ ] Testar cada função isoladamente
- [ ] Criar tabelas MySQL para progressão

#### Dia 6-7: Banco de Questões
- [ ] Criar `data/lib/questions_database.lua`
- [ ] Adicionar 20 questões de Português:
  - [ ] 10 de Crase
  - [ ] 10 de Concordância
- [ ] Adicionar 20 questões de Matemática:
  - [ ] 10 de Raciocínio Lógico
  - [ ] 10 de Porcentagem
- [ ] Testar função `getRandomQuestion()`
- [ ] Validar formato de todas questões

#### Dia 8-9: NPCs Professores
- [ ] Criar NPC Dra. Sofia (Português)
  - [ ] Diálogos básicos
  - [ ] Sistema de perguntas
  - [ ] Quest de Crase
- [ ] Criar NPC Prof. Pitágoras (Matemática)
  - [ ] Diálogos básicos
  - [ ] Sistema de perguntas
  - [ ] Quest de Raciocínio
- [ ] Testar interações
- [ ] Verificar recompensas

#### Dia 10: Integração e Testes
- [ ] Integrar todos os sistemas
- [ ] Testar fluxo completo:
  - [ ] Falar com NPC
  - [ ] Aceitar quest
  - [ ] Responder perguntas
  - [ ] Completar quest
  - [ ] Receber recompensa
- [ ] Corrigir bugs encontrados
- [ ] Documentar APIs Lua

---

### 🗺️ FASE 3: MUNDO E CONTEÚDO (10 DIAS)

#### Dia 11-12: Mapa Principal
- [ ] Criar Praça Central (spawn)
- [ ] Criar Biblioteca (Português)
- [ ] Criar Laboratório (Matemática)
- [ ] Criar Academia de Estudos
- [ ] Criar Arena PvP
- [ ] Adicionar decorações
- [ ] Adicionar música ambiente

#### Dia 13-14: NPCs e Shops
- [ ] Posicionar 7 NPCs no mapa:
  - [ ] Dra. Sofia (Biblioteca)
  - [ ] Prof. Pitágoras (Laboratório)
  - [ ] Sensei Ninja (Academia)
  - [ ] Tech Guru (Lab Informática)
  - [ ] Juiz Sábio (Tribunal)
  - [ ] Mercador (Praça)
  - [ ] Guia Tutorial (Spawn)
- [ ] Criar loja do Mercador
- [ ] Adicionar itens educacionais

#### Dia 15-16: Mais Conteúdo
- [ ] Criar 40 questões de Informática
- [ ] Criar 40 questões de Direito
- [ ] Criar 2 quests por matéria (8 total)
- [ ] Adicionar achievements
- [ ] Criar sistema de ranking

#### Dia 17-18: Portais e Áreas Especiais
- [ ] Criar teleports entre áreas
- [ ] Criar Biblioteca Secreta (level 20+)
- [ ] Criar Arena Boss (desafios difíceis)
- [ ] Criar Sala VIP (premium)
- [ ] Adicionar easter eggs

#### Dia 19-20: Polish e Balanceamento
- [ ] Balancear XP de quests
- [ ] Balancear dificuldade
- [ ] Testar progressão level 1→50
- [ ] Adicionar cutscenes
- [ ] Adicionar efeitos visuais

---

### 📱 FASE 4: APLICATIVO MOBILE (15 DIAS)

#### Dia 21-23: Setup React Native
- [ ] Criar projeto:
  ```bash
  npx react-native init ConcurseiroTibia
  ```
- [ ] Instalar dependências:
  - [ ] `@react-three/fiber`
  - [ ] `react-native-websocket`
  - [ ] `zustand` (state)
  - [ ] `react-native-game-engine`
- [ ] Configurar navegação
- [ ] Criar telas base

#### Dia 24-26: Proxy WebSocket
- [ ] Criar servidor Node.js proxy
- [ ] Implementar WebSocket → TCP bridge
- [ ] Testar conexão mobile → proxy → OTServ
- [ ] Implementar autenticação
- [ ] Adicionar SSL/TLS

#### Dia 27-29: Renderização do Jogo
- [ ] Criar componente GameCanvas
- [ ] Implementar renderização de tiles
- [ ] Implementar renderização de sprites
- [ ] Implementar animações
- [ ] Otimizar performance (60 FPS)

#### Dia 30-32: Controles Mobile
- [ ] Criar Virtual Joystick
- [ ] Implementar movimento touch
- [ ] Implementar zoom/pan
- [ ] Criar botões de ação
- [ ] Implementar chat mobile

#### Dia 33-35: UI Mobile
- [ ] Criar HUD mobile
- [ ] Criar janela de NPCs
- [ ] Criar sistema de quests mobile
- [ ] Criar inventário mobile
- [ ] Testar em dispositivo real

---

### 🚀 FASE 5: DEPLOY E LANÇAMENTO (10 DIAS)

#### Dia 36-37: Servidor de Produção
- [ ] Contratar VPS (DigitalOcean/AWS)
- [ ] Configurar Ubuntu Server
- [ ] Instalar OTServ em produção
- [ ] Configurar MySQL remoto
- [ ] Configurar firewall
- [ ] Configurar SSL

#### Dia 38-39: Domínio e DNS
- [ ] Registrar domínio
- [ ] Configurar DNS
- [ ] Configurar subdomínios:
  - game.concurseiro.ninja
  - api.concurseiro.ninja
  - assets.concurseiro.ninja
- [ ] Testar acesso

#### Dia 40-41: Deploy Mobile
- [ ] Build APK Android
- [ ] Testar em múltiplos devices
- [ ] Criar página na Play Store
- [ ] Submeter para review
- [ ] Build iOS (TestFlight)

#### Dia 42-43: Testes de Carga
- [ ] Testar 10 players simultâneos
- [ ] Testar 50 players simultâneos
- [ ] Testar 100 players simultâneos
- [ ] Otimizar gargalos
- [ ] Configurar auto-scaling

#### Dia 44-45: Documentação e Suporte
- [ ] Criar guia do jogador
- [ ] Criar FAQ
- [ ] Criar sistema de tickets
- [ ] Treinar moderadores
- [ ] Preparar materiais de marketing

#### Dia 46: LANÇAMENTO! 🎉
- [ ] Fazer backup completo
- [ ] Monitorar servidor
- [ ] Anunciar nas redes sociais
- [ ] Suporte 24/7 no primeiro dia
- [ ] Coletar feedback

---

## 📁 ESTRUTURA DE ARQUIVOS COMPLETA

```
tibia-educacional/
├── server/                                 # Servidor OTServ
│   ├── config.lua                         # Configurações principais
│   ├── forgottenserver                    # Executável
│   ├── data/
│   │   ├── lib/                          # Bibliotecas Lua
│   │   │   ├── education_system.lua      # Sistema educacional core
│   │   │   ├── questions_database.lua    # Banco de questões
│   │   │   ├── quest_system.lua          # Sistema de quests
│   │   │   ├── ranking_system.lua        # Sistema de ranking
│   │   │   └── achievement_system.lua    # Conquistas
│   │   ├── npc/                          # NPCs
│   │   │   ├── scripts/
│   │   │   │   ├── dra_sofia.lua
│   │   │   │   ├── prof_pitagoras.lua
│   │   │   │   ├── einstein.lua
│   │   │   │   ├── sensei_ninja.lua
│   │   │   │   ├── tech_guru.lua
│   │   │   │   ├── juiz_sabio.lua
│   │   │   │   ├── mercador.lua
│   │   │   │   └── guia_tutorial.lua
│   │   │   └── lib/
│   │   │       └── npc_lib.lua
│   │   ├── quests/                       # Scripts de quests
│   │   │   ├── portugues/
│   │   │   │   ├── quest_crase.lua
│   │   │   │   ├── quest_concordancia.lua
│   │   │   │   ├── quest_ortografia.lua
│   │   │   │   └── quest_interpretacao.lua
│   │   │   ├── matematica/
│   │   │   │   ├── quest_raciocinio.lua
│   │   │   │   ├── quest_porcentagem.lua
│   │   │   │   ├── quest_equacoes.lua
│   │   │   │   └── quest_geometria.lua
│   │   │   ├── informatica/
│   │   │   │   ├── quest_windows.lua
│   │   │   │   ├── quest_excel.lua
│   │   │   │   └── quest_redes.lua
│   │   │   └── direito/
│   │   │       ├── quest_constituicao.lua
│   │   │       ├── quest_administrativo.lua
│   │   │       └── quest_penal.lua
│   │   ├── talkactions/                  # Comandos de chat
│   │   │   ├── scripts/
│   │   │   │   ├── cmd_progress.lua      # /progress
│   │   │   │   ├── cmd_ranking.lua       # /ranking
│   │   │   │   ├── cmd_help.lua          # /help
│   │   │   │   └── cmd_study.lua         # /study
│   │   │   └── talkactions.xml
│   │   ├── movements/                    # Teleports, tiles especiais
│   │   │   ├── scripts/
│   │   │   │   ├── portal_biblioteca.lua
│   │   │   │   ├── portal_laboratorio.lua
│   │   │   │   └── portal_arena.lua
│   │   │   └── movements.xml
│   │   ├── creaturescripts/              # Eventos de criaturas
│   │   │   ├── scripts/
│   │   │   │   ├── login.lua
│   │   │   │   ├── question_callback.lua
│   │   │   │   └── levelup.lua
│   │   │   └── creaturescripts.xml
│   │   └── XML/
│   │       ├── monsters.xml
│   │       ├── items.xml
│   │       ├── npcs.xml
│   │       └── vocations.xml
│   ├── world/                            # Mapas
│   │   ├── world.otbm                    # Mapa principal
│   │   └── houses.xml
│   └── database/                         # SQL
│       ├── schema.sql
│       ├── migrations/
│       └── seeds/
│
├── mobile-app/                           # App React Native
│   ├── src/
│   │   ├── screens/
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── GameScreen.tsx
│   │   │   ├── QuestScreen.tsx
│   │   │   ├── RankingScreen.tsx
│   │   │   └── ProfileScreen.tsx
│   │   ├── components/
│   │   │   ├── GameCanvas.tsx
│   │   │   ├── VirtualJoystick.tsx
│   │   │   ├── GameHUD.tsx
│   │   │   ├── NPCDialog.tsx
│   │   │   └── QuestTracker.tsx
│   │   ├── services/
│   │   │   ├── otserv-connection.ts
│   │   │   ├── game-engine.ts
│   │   │   └── protocol-parser.ts
│   │   ├── store/
│   │   │   ├── gameStore.ts
│   │   │   ├── playerStore.ts
│   │   │   └── questStore.ts
│   │   └── utils/
│   │       ├── sprite-loader.ts
│   │       └── map-renderer.ts
│   ├── android/
│   ├── ios/
│   └── package.json
│
├── proxy-server/                         # WebSocket Proxy
│   ├── src/
│   │   ├── proxy.js
│   │   ├── auth.js
│   │   └── logger.js
│   ├── package.json
│   └── Dockerfile
│
├── web-dashboard/                        # Dashboard administrativo
│   ├── src/
│   │   ├── pages/
│   │   │   ├── PlayersPage.tsx
│   │   │   ├── QuestsPage.tsx
│   │   │   └── StatsPage.tsx
│   │   └── components/
│   └── package.json
│
├── docs/                                 # Documentação
│   ├── LUA-API.md
│   ├── QUEST-CREATION.md
│   ├── NPC-SCRIPTING.md
│   ├── MOBILE-DEVELOPMENT.md
│   └── DEPLOYMENT.md
│
└── scripts/                              # Scripts utilitários
    ├── backup.sh
    ├── deploy.sh
    ├── import-questions.js
    └── generate-quest.js
```

---

## 💾 BANCO DE DADOS

### Tabelas Adicionais

```sql
-- Progressão acadêmica
CREATE TABLE academic_progress (
    player_id INT NOT NULL,
    subject_id INT NOT NULL,
    xp INT DEFAULT 0,
    level INT DEFAULT 0,
    last_study TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (player_id, subject_id),
    FOREIGN KEY (player_id) REFERENCES players(id)
);

-- Histórico de questões
CREATE TABLE question_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    player_id INT NOT NULL,
    question_id INT NOT NULL,
    is_correct BOOLEAN NOT NULL,
    answer_time INT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (player_id) REFERENCES players(id)
);

-- Quests completas
CREATE TABLE player_quests (
    player_id INT NOT NULL,
    quest_id INT NOT NULL,
    progress INT DEFAULT 0,
    completed BOOLEAN DEFAULT FALSE,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    PRIMARY KEY (player_id, quest_id),
    FOREIGN KEY (player_id) REFERENCES players(id)
);

-- Ranking global
CREATE TABLE player_ranking (
    player_id INT NOT NULL PRIMARY KEY,
    total_xp BIGINT DEFAULT 0,
    total_questions INT DEFAULT 0,
    correct_answers INT DEFAULT 0,
    rank_position INT,
    last_update TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (player_id) REFERENCES players(id)
);

-- Achievements
CREATE TABLE player_achievements (
    player_id INT NOT NULL,
    achievement_id INT NOT NULL,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (player_id, achievement_id),
    FOREIGN KEY (player_id) REFERENCES players(id)
);
```

---

## 🎨 ASSETS NECESSÁRIOS

### Sprites
- [ ] Tiles de chão (grama, pedra, madeira)
- [ ] Paredes (biblioteca, escola, laboratório)
- [ ] Decorações (mesas, cadeiras, livros)
- [ ] Personagens (8 direções, 3 frames de animação)
- [ ] NPCs (7 professores + mercador)
- [ ] Itens educacionais (livros, certificados, etc)
- [ ] Efeitos visuais (level up, quest complete)

### Sons
- [ ] Música de fundo (3-4 tracks)
- [ ] Efeitos de passos
- [ ] Som de interação com NPC
- [ ] Som de acerto/erro
- [ ] Som de level up
- [ ] Som ambiente (biblioteca, etc)

### UI
- [ ] Janela de diálogo NPC
- [ ] Janela de quest
- [ ] Janela de perguntas
- [ ] HUD customizado
- [ ] Ícones de habilidades

---

## 📊 MÉTRICAS DE SUCESSO

### Técnicas
- ✅ Uptime > 99.5%
- ✅ Latência < 100ms
- ✅ FPS > 30 (mobile)
- ✅ Suporta 100+ jogadores simultâneos

### Educacionais
- ✅ 500+ questões em 4 matérias
- ✅ 20+ quests disponíveis
- ✅ Taxa de acerto média > 60%
- ✅ Tempo médio de estudo: 30+ min/dia

### Negócio
- ✅ 1000+ usuários no primeiro mês
- ✅ 40%+ taxa de retenção (D7)
- ✅ 15+ minutos de sessão média
- ✅ NPS > 8/10

---

## 🚀 COMANDOS RÁPIDOS

### Desenvolvimento

```bash
# Compilar servidor
cd server
mkdir build && cd build
cmake .. && make -j$(nproc)

# Rodar servidor
cd ..
./forgottenserver

# Rodar proxy mobile
cd proxy-server
npm install
npm run dev

# Rodar app mobile
cd mobile-app
npm install
npx react-native run-android  # ou run-ios
```

### Deploy

```bash
# Deploy servidor
./scripts/deploy.sh production

# Build mobile
cd mobile-app
npm run build:android
npm run build:ios

# Backup
./scripts/backup.sh
```

---

## 🎯 PRÓXIMOS PASSOS IMEDIATOS

1. ✅ **AGORA:** Leia `TIBIA-EDUCACIONAL-COMPLETO.md`
2. ✅ **HOJE:** Configure ambiente de desenvolvimento
3. ✅ **AMANHÃ:** Compile e rode o servidor básico
4. ✅ **SEMANA 1:** Implemente sistema educacional Lua
5. ✅ **SEMANA 2:** Crie NPCs e quests
6. ✅ **SEMANA 3-4:** Desenvolva app mobile
7. ✅ **SEMANA 5:** Deploy e testes
8. ✅ **SEMANA 6:** LANÇAMENTO!

---

**🎮 Você está criando o PRIMEIRO Tibia Educacional do Brasil!**

**Boa sorte e mãos à obra!** 💪🇧🇷
