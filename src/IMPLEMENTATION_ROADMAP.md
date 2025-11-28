# 🏰 Concurseiro Ninja - Roadmap de Implementação

## ✅ FASE 1: ONBOARDING MÁGICO (COMPLETO)

### Componentes Criados:
- ✅ **CastleEntrance.tsx** - Tela do castelo com animação completa
- ✅ **AvatarWithBackpack.tsx** - Avatar customizado (menino/menina) com mochila
- ✅ **Login.tsx (atualizado)** - Seleção de gênero no cadastro

### Features:
- ✅ Animação de entrada no castelo (7.5s de duração)
- ✅ Avatar anda até a porta
- ✅ Bate 3x na porta (TOC! TOC! TOC!)
- ✅ Porta abre com luz dourada + 30 partículas mágicas
- ✅ Avatar entra (zoom in + fade)
- ✅ Transição para Home
- ✅ Seleção de gênero no cadastro (🧑 Menino / 👧 Menina)
- ✅ Background: Castelo mágico com estrelas piscantes

### Detalhes Técnicos:
- Motion/React para animações fluidas
- SVG customizado para avatares
- Unsplash para imagem do castelo
- Responsive (mobile 390px → desktop 1440px+)

---

## ✅ FASE 2: HALL PRINCIPAL (COMPLETO)

### Componentes Criados:
- ✅ **HallPrincipal.tsx** - Tela principal do hall
- ✅ **DoorPortal.tsx** - Portas interativas com hover effects
- ✅ **NPCCharacter.tsx** - NPCs (Sensei Ninja + NinjaCat)
- ✅ **OnlineAvatar.tsx** - Avatares de outros alunos online

### Features:
- ✅ **5 Portas Interativas:**
  - 📚 Biblioteca (Editais & Matérias)
  - 🎮 Sala de Jogos (Avatar & Loja)
  - 💬 Sala Social (Chat & Ranking)
  - 🏆 Hall da Fama (TOP 100)
  - 🏠 Minha Casa (🔒 Bloqueado)
  
- ✅ **2 NPCs:**
  - 🥋 Sensei Ninja (dá dicas e missões)
  - 😺 NinjaCat (missões diárias)
  
- ✅ **5 Alunos Online:**
  - Avatares mini flutuando
  - Nome + Level ao passar o mouse
  - Clique para ver perfil
  
- ✅ **Mini Mapa:**
  - Mostra todas as salas disponíveis
  - Indicador de bloqueio
  
- ✅ **Contador de Online:**
  - Mostra quantos alunos estão na academia
  
- ✅ **Integração na Home:**
  - Card "🏰 Hall da Academia Ninja" (com badge "NOVO!")
  - Animação shimmer
  - Contador de alunos online

### Detalhes Técnicos:
- Background: Gradient roxo escuro + estrelas
- Piso com textura
- Animações: portas brilhando, NPCs flutuando, avatares pulando
- Hover cards informativos
- Badges de notificação

---

## 📋 FASE 3: SALAS DE ESTUDO EM GRUPO (PRÓXIMA)

### Componentes Planejados:
- [ ] **StudyRoom.tsx** - Sala de estudos colaborativa
- [ ] **StudyRoomCard.tsx** - Card de sala disponível
- [ ] **VideoCall.tsx** - Integração de vídeo/áudio
- [ ] **SharedQuestion.tsx** - Questão compartilhada
- [ ] **GroupChat.tsx** - Chat da sala

### Features Planejadas:
- [ ] Criar sala de estudo (nome, concurso, máx 5 pessoas)
- [ ] Listar salas abertas
- [ ] Entrar em sala
- [ ] Mesa redonda com 5 cadeiras
- [ ] Avatares dos participantes sentados
- [ ] Call de vídeo (integração Discord ou WebRTC)
- [ ] Chat em tempo real (Socket.io)
- [ ] Questões síncronas (todos veem a mesma)
- [ ] Discussão pós-resposta
- [ ] Bônus de XP/moedas (+50% em grupo)
- [ ] Timer compartilhado
- [ ] Sistema de "levantar a mão" para falar

### Integrações:
- [ ] Discord Bot para canais temporários
- [ ] Supabase Realtime para sincronização
- [ ] WebRTC ou Agora.io para chamadas

---

## 🏠 FASE 4: SISTEMA DE CASAS (FUTURO)

### Componentes Planejados:
- [ ] **MyHouse.tsx** - Tela da casa do usuário
- [ ] **HouseEditor.tsx** - Editor drag-and-drop
- [ ] **FurnitureShop.tsx** - Loja de móveis/decoração
- [ ] **HouseVisit.tsx** - Visitar casa de outros
- [ ] **ConstructionProgress.tsx** - Progresso de construção

### Features Planejadas:
- [ ] **Sistema de Materiais:**
  - 🪵 Madeira = 10h estudo
  - 🧱 Tijolos = 50h estudo
  - 🏛️ Colunas = 100h estudo
  - 🏰 Torres = 500h estudo
  
- [ ] **Editor de Casa:**
  - Grid isométrico (tiles)
  - Drag and drop móveis
  - 6 tipos de cômodos: sala, quarto, cozinha, biblioteca, game room, jardim
  
- [ ] **Loja de Móveis:**
  - 100+ itens (sofás, mesas, estantes, camas, PCs, TVs)
  - Compra com moedas
  - Itens raros (conquistas)
  
- [ ] **Sistema de Visitas:**
  - Listar casas de amigos
  - Avatar anda pela casa visitada
  - Deixar mensagem/curtir
  - Sistema de "Likes" (❤️)
  
- [ ] **Rankings:**
  - Casa mais visitada
  - Casa mais bonita (likes)
  - Maior casa (área)

### Inspiração:
- The Sims (construção)
- Animal Crossing (decoração)
- Habbo Hotel (social)

---

## 🌍 FASE 5: MUNDO ABERTO (VISÃO FUTURA)

### Componentes Planejados:
- [ ] **WorldMap.tsx** - Mapa navegável
- [ ] **PlayerMovement.tsx** - Sistema de movimento
- [ ] **VillaHouses.tsx** - Vila com casas dos alunos
- [ ] **SecretAreas.tsx** - Áreas secretas/easter eggs
- [ ] **QuestMarkers.tsx** - Marcadores de missões

### Features Planejadas:
- [ ] **Mapa Navegável:**
  ```
          [Floresta dos Desafios] 🌲
                    |
      [Biblioteca] --- [Hall] --- [Arena PvP]
                    |
              [Vila das Casas] 🏘️
                    |
              [Porto] --- [Ilhas Especiais]
  ```
  
- [ ] **Movimento Livre:**
  - WASD ou clique para mover
  - Avatar anda pelo mapa
  - Colisão com obstáculos
  
- [ ] **Áreas Especiais:**
  - 🌲 Floresta dos Desafios (boss fights de questões)
  - ⚔️ Arena PvP (duelos de questões 1v1)
  - 🏝️ Ilhas Especiais (eventos temporários)
  - 🎪 Feira de Eventos (concursos simulados)
  
- [ ] **NPCs pelo Mundo:**
  - Mercadores
  - Quest givers
  - Easter eggs
  
- [ ] **Multiplayer Real-Time:**
  - Ver outros jogadores andando
  - Chat global
  - Trade de itens
  - Grupos/Parties

### Tecnologias:
- [ ] Phaser.js ou Three.js (engine de jogo)
- [ ] Socket.io (multiplayer)
- [ ] Supabase Realtime (posições dos jogadores)

---

## 🎮 RECURSOS ADICIONAIS (BACKLOG)

### Sistema de Missões Diárias:
- [ ] **Daily Quests:**
  - ✅ Responda 20 questões (🪙 100 moedas)
  - ⏳ Estude 1h em grupo (🪵 Madeira)
  - ⏳ Visite 3 casas (🎨 Decoração rara)
  - ⏳ Acerte 10 questões seguidas (🏆 Troféu)

### Sistema de Eventos:
- [ ] **Eventos Semanais:**
  - 🔥 SÁBADO: Maratona de Estudos (2x moedas)
  - 🏆 DOMINGO: Torneio PvP (duelo de questões)
  - 🎃 HALLOWEEN: Decorações temáticas
  - 🎄 NATAL: Casa com neve e luzes
  - 🎆 ANO NOVO: Fogos de artifício

### Sistema de Clãs/Guildas:
- [ ] **Criar Clã:** "Guerreiros da PM-ERJ" (até 50 membros)
- [ ] Casa do clã (construção conjunta)
- [ ] Ranking de clãs
- [ ] Missões de clã
- [ ] Torneios entre clãs
- [ ] Chat privado do clã
- [ ] Emblemas personalizados

### Economia Complexa:
- [ ] **Moedas (🪙)** = Responder questões
- [ ] **Diamantes (💎)** = Horas de estudo (premium currency)
- [ ] **Materiais (🪵🧱)** = Tempo na plataforma
- [ ] **Itens raros (⭐)** = Conquistas especiais
- [ ] **Trade System** = Trocar itens entre jogadores
- [ ] **Auction House** = Leilão de itens raros

### Pet System:
- [ ] **NinjaCat** = Seu pet inicial
- [ ] Evolui conforme você estuda:
  - NinjaCat bebê (0-100h)
  - NinjaCat adolescente (100-500h)
  - NinjaCat adulto (500-1000h)
  - NinjaCat lendário (1000h+)
- [ ] Pode passear com você pela academia
- [ ] Outros alunos veem seu pet
- [ ] Pet battles (mini-game)
- [ ] 20+ pets para desbloquear

### Sistema de Sons:
- [ ] Trilha sonora épica (orquestral ninja)
- [ ] Sons de efeito:
  - 🚪 Porta batendo (TOC TOC)
  - ✨ Porta abrindo (WHOOSH)
  - ✅ Acerto (PLIM PLIM PLIM + 🎵)
  - ❌ Erro (PAM!)
  - 💰 Moedas (CHING CHING)
  - 🎆 Level up (fanfarra)
  - 💬 Mensagem (notificação)
  - 👞 Passos do avatar (tap tap)
- [ ] Volume control
- [ ] Mute individual

---

## 🛠️ MELHORIAS TÉCNICAS (INFRAESTRUTURA)

### Supabase Integration:
- [ ] Autenticação real (email/senha)
- [ ] Tabelas:
  - users (nome, email, gênero, avatar, moedas, xp)
  - study_sessions (tempo de estudo, data)
  - houses (layout, móveis, decorações)
  - furniture_owned (itens desbloqueados)
  - friends (sistema de amizade)
  - messages (chat privado)
  - study_rooms (salas ativas)
  - quests (missões diárias)
  - events (eventos temporários)
  
### Performance:
- [ ] Lazy loading de componentes
- [ ] Image optimization
- [ ] Code splitting
- [ ] Service Worker (PWA)
- [ ] Redis cache (rankings)

### Analytics:
- [ ] Track tempo de estudo
- [ ] Track taxa de acerto
- [ ] Track engajamento social
- [ ] Heatmaps de interação
- [ ] A/B testing

---

## 📊 MÉTRICAS DE SUCESSO

### KPIs:
- [ ] **Retenção D1:** > 60% (dia 1)
- [ ] **Retenção D7:** > 30% (dia 7)
- [ ] **Retenção D30:** > 15% (dia 30)
- [ ] **Tempo médio de sessão:** > 30 min
- [ ] **Frequência semanal:** 4+ sessões
- [ ] **Taxa de conclusão de quests:** > 70%
- [ ] **Interação social:** 50% dos usuários usam chat/grupos

### Gamificação:
- [ ] **90%** dos usuários customizam avatar
- [ ] **70%** dos usuários entram no Hall
- [ ] **50%** dos usuários participam de estudo em grupo
- [ ] **30%** dos usuários constroem casa
- [ ] **20%** dos usuários visitam casas de outros

---

## 🎯 TIMELINE ESTIMADO

### Q1 2025:
- ✅ FASE 1: Onboarding Mágico (COMPLETO)
- ✅ FASE 2: Hall Principal (COMPLETO)
- [ ] FASE 3: Salas de Estudo em Grupo (4 semanas)

### Q2 2025:
- [ ] FASE 4: Sistema de Casas (8 semanas)
- [ ] Sistema de Missões Diárias (2 semanas)
- [ ] Sistema de Eventos (2 semanas)

### Q3 2025:
- [ ] FASE 5: Mundo Aberto (12 semanas)
- [ ] Sistema de Clãs (4 semanas)
- [ ] Pet System (4 semanas)

### Q4 2025:
- [ ] Mobile App (React Native) (8 semanas)
- [ ] Expansão de conteúdo (novos concursos)
- [ ] Marketing e crescimento

---

## 💡 IDEIAS FUTURAS (BRAINSTORM)

### Funcionalidades Inovadoras:
- [ ] **IA Tutor:** NPC que responde dúvidas (ChatGPT integration)
- [ ] **Speech-to-Text:** Responder questões por voz
- [ ] **AR Mode:** Casa em Realidade Aumentada
- [ ] **VR Mode:** Academia em VR (Meta Quest)
- [ ] **Blockchain:** NFTs de itens raros
- [ ] **Streaming:** Live de estudos (Twitch integration)
- [ ] **Torneios Presenciais:** Eventos físicos

### Parcerias:
- [ ] Editoras de concursos (Qconcursos, Gran Cursos)
- [ ] Órgãos públicos (PM-RJ, CBM-RJ)
- [ ] Influencers de concursos
- [ ] Discord (parceria oficial)
- [ ] Twitch (categoria "Estudos")

---

## 📝 NOTAS DE DESENVOLVIMENTO

### Arquitetura Atual:
```
/apps
  - AlunoApp.tsx (router)
  - ProfessorApp.tsx
  - AdminApp.tsx

/screens/aluno
  - Onboarding.tsx
  - Login.tsx
  - Home.tsx
  - HallPrincipal.tsx ← NOVO!
  - [outras telas...]

/components
  - CastleEntrance.tsx ← NOVO!
  - AvatarWithBackpack.tsx ← NOVO!
  - DoorPortal.tsx ← NOVO!
  - NPCCharacter.tsx ← NOVO!
  - OnlineAvatar.tsx ← NOVO!
  - [outros componentes...]

/hooks
  - useSounds.ts ← NOVO!

/context
  - AppContext.tsx (estado global)
```

### Convenções:
- **Motion/React** para animações
- **Tailwind CSS** para estilos
- **Lucide Icons** para ícones
- **Shadcn/UI** para componentes base
- **TypeScript** para tipagem

### Git Workflow:
```bash
# Feature branches
git checkout -b feature/study-rooms
git checkout -b feature/house-system
git checkout -b feature/world-map

# Commits semânticos
feat: add study room creation
fix: avatar animation glitch
style: update door hover effects
docs: update roadmap
```

---

**🎉 Status Atual: FASE 2 COMPLETA | Próxima: FASE 3 (Salas de Estudo)**

**📅 Última Atualização: 23/11/2024**
