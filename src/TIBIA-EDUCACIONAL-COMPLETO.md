# 🎮 TIBIA EDUCACIONAL - GUIA COMPLETO DE DESENVOLVIMENTO

## 📊 VISÃO GERAL DO PROJETO

### O Que Vamos Construir
Um servidor Open Tibia Server (OTServ) completo customizado para educação, com:
- ✅ Servidor OTServ 100% funcional
- ✅ Scripts Lua para quests educacionais
- ✅ NPCs professores interativos
- ✅ Sistema de perguntas e respostas
- ✅ Biblioteca de conteúdo educacional
- ✅ Cliente desktop (Windows/Linux/Mac)
- ✅ Cliente mobile (Android/iOS via WebView)
- ✅ Sistema de progressão acadêmica

### Stack Tecnológica
- **Servidor:** OTServ (C++) + Lua Scripts
- **Database:** MySQL/SQLite
- **Cliente Desktop:** OTC (Open Tibia Client)
- **Cliente Mobile:** React Native + WebGL/Canvas
- **Backend API:** Node.js (integração)

### Tempo Estimado
- **Setup Básico:** 3-5 dias
- **Scripts Lua:** 7-10 dias
- **Conteúdo Educacional:** 10-15 dias
- **Cliente Mobile:** 10-15 dias
- **Testes e Polish:** 5-7 dias
- **TOTAL:** 35-52 dias (1-2 meses)

---

## 🎯 FASE 1: ARQUITETURA (DIA 1-2)

### 1.1 Estrutura de Diretórios

```
tibia-educacional/
├── server/                      # Servidor OTServ
│   ├── config.lua              # Configurações
│   ├── data/
│   │   ├── actions/            # Scripts de ações
│   │   ├── talkactions/        # Comandos de chat
│   │   ├── npc/                # NPCs professores
│   │   │   ├── scripts/
│   │   │   │   ├── dra_sofia.lua
│   │   │   │   ├── prof_pitagoras.lua
│   │   │   │   └── ...
│   │   │   └── lib/
│   │   │       └── npc_lib.lua
│   │   ├── movements/          # Teleports, portas
│   │   ├── spells/             # "Magias" = Habilidades de estudo
│   │   ├── quests/             # Quests educacionais
│   │   │   ├── portugues/
│   │   │   │   ├── quest_crase.lua
│   │   │   │   └── quest_concordancia.lua
│   │   │   ├── matematica/
│   │   │   │   ├── quest_raciocinio.lua
│   │   │   │   └── quest_porcentagem.lua
│   │   │   └── lib/
│   │   │       └── quest_system.lua
│   │   ├── lib/                # Bibliotecas compartilhadas
│   │   │   ├── education_system.lua
│   │   │   ├── questions_database.lua
│   │   │   └── progress_tracker.lua
│   │   └── XML/
│   │       ├── monsters.xml
│   │       ├── items.xml
│   │       ├── npcs.xml
│   │       └── quests.xml
│   ├── world/                  # Mapas (OTBM)
│   │   ├── world.otbm
│   │   └── houses.xml
│   └── forgottenserver        # Executável
│
├── client/                     # Cliente Desktop (OTC)
│   ├── modules/
│   │   ├── game_education/     # Módulo educacional
│   │   │   ├── education.lua
│   │   │   ├── education.otui
│   │   │   └── quest_window.lua
│   │   └── ...
│   └── otclient               # Executável
│
├── mobile-app/                 # App React Native
│   ├── src/
│   │   ├── components/
│   │   ├── screens/
│   │   │   ├── GameScreen.tsx
│   │   │   └── QuestScreen.tsx
│   │   └── services/
│   │       └── otserv-api.ts
│   └── package.json
│
├── api/                        # API Node.js (opcional)
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── services/
│   └── package.json
│
└── docs/                       # Documentação
    ├── lua-scripts-guide.md
    ├── quest-creation.md
    └── deployment.md
```

### 1.2 Fluxo de Dados

```
┌─────────────────┐
│  Cliente (PC)   │ ←──→ [TCP/IP 7171] ←──→ ┌──────────────┐
└─────────────────┘                          │              │
                                             │  OTServ      │
┌─────────────────┐                          │  (C++ + Lua) │
│ Mobile (React)  │ ←──→ [WebSocket/HTTP] ←→ │              │
└─────────────────┘                          └──────────────┘
                                                    ↓
                                             ┌──────────────┐
                                             │   MySQL DB   │
                                             │              │
                                             │ • players    │
                                             │ • progress   │
                                             │ • quests     │
                                             └──────────────┘
```

---

## 🔧 FASE 2: SETUP DO SERVIDOR OTSERV (DIA 3-5)

### 2.1 Escolher Distribuição OTServ

**Recomendado:** The Forgotten Server (TFS 1.4+)
- ✅ Mais moderno e mantido
- ✅ Suporte a Lua 5.2+
- ✅ Performance excelente
- ✅ Documentação boa

### 2.2 Instalação no Linux (Ubuntu)

```bash
# 1. Instalar dependências
sudo apt update
sudo apt install -y git cmake build-essential \
  libmysqlclient-dev libboost-all-dev \
  libgmp3-dev liblua5.2-dev libpugixml-dev \
  libcrypto++-dev libfmt-dev

# 2. Clonar The Forgotten Server
cd ~
git clone --recursive https://github.com/otland/forgottenserver.git tfs
cd tfs

# 3. Compilar
mkdir build && cd build
cmake ..
make -j$(nproc)

# 4. Instalar MySQL
sudo apt install -y mysql-server
sudo mysql_secure_installation

# 5. Criar banco de dados
sudo mysql -u root -p
```

```sql
CREATE DATABASE otserv_educacional CHARACTER SET utf8mb4;
CREATE USER 'otserv'@'localhost' IDENTIFIED BY 'senha_forte_aqui';
GRANT ALL PRIVILEGES ON otserv_educacional.* TO 'otserv'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

```bash
# 6. Importar schema
mysql -u otserv -p otserv_educacional < forgottenserver.sql

# 7. Configurar config.lua
cp config.lua.dist config.lua
nano config.lua
```

### 2.3 Configuração Básica (config.lua)

```lua
-- config.lua (principais configurações)

-- DATABASE
mysqlHost = "localhost"
mysqlUser = "otserv"
mysqlPass = "senha_forte_aqui"
mysqlDatabase = "otserv_educacional"
mysqlPort = 3306

-- SERVER
serverName = "Concurseiro Ninja - Tibia Educacional"
ip = "127.0.0.1"
loginPort = 7171
gamePort = 7172

-- GAME
worldType = "pvp-enforced"  -- ou "no-pvp" para foco em educação
experienceStages = true
rateExperience = 10  -- XP mais rápido para testes
rateSkill = 5
rateLoot = 2
rateMagic = 5
rateSpawn = 1

-- EDUCATION SYSTEM (custom)
educationEnabled = true
questRewardsMultiplier = 1.5
studySessionDuration = 25 * 60  -- 25 minutos (Pomodoro)

-- FEATURES
allowChangeOutfit = true
freeQuests = true
freePremium = true  -- Todos podem jogar completo
```

### 2.4 Iniciar Servidor

```bash
cd ~/tfs
./tfs

# Deve ver:
# >> The Forgotten Server - Version 1.4
# >> Server online!
# >> Waiting for connections...
```

---

## 💻 FASE 3: SCRIPTS LUA EDUCACIONAIS (DIA 6-15)

### 3.1 Biblioteca Base de Educação

**Arquivo:** `data/lib/education_system.lua`

```lua
--[[
    Sistema Educacional Base
    Funções compartilhadas para quests e NPCs
]]--

EducationSystem = {
    -- Categorias de matérias
    SUBJECTS = {
        PORTUGUES = 1,
        MATEMATICA = 2,
        INFORMATICA = 3,
        DIREITO = 4,
        HISTORIA = 5,
        GEOGRAFIA = 6
    },
    
    -- Dificuldades
    DIFFICULTY = {
        EASY = 1,
        MEDIUM = 2,
        HARD = 3,
        EXPERT = 4
    },
    
    -- Storage IDs base (usar 10000+)
    STORAGE = {
        QUEST_BASE = 10000,
        PROGRESS_BASE = 20000,
        SCORE_BASE = 30000,
        LEVEL_BASE = 40000
    }
}

-- Registrar progresso de quest
function EducationSystem.setQuestProgress(player, questId, progress)
    local storageId = EducationSystem.STORAGE.QUEST_BASE + questId
    player:setStorageValue(storageId, progress)
    
    -- Salvar no banco
    db.query(string.format(
        "INSERT INTO player_quests (player_id, quest_id, progress, timestamp) " ..
        "VALUES (%d, %d, %d, NOW()) " ..
        "ON DUPLICATE KEY UPDATE progress = %d, timestamp = NOW()",
        player:getGuid(), questId, progress, progress
    ))
end

-- Obter progresso de quest
function EducationSystem.getQuestProgress(player, questId)
    local storageId = EducationSystem.STORAGE.QUEST_BASE + questId
    return player:getStorageValue(storageId) or 0
end

-- Completar quest
function EducationSystem.completeQuest(player, questId, questData)
    -- Marcar como completa
    EducationSystem.setQuestProgress(player, questId, 100)
    
    -- Dar recompensas
    if questData.rewardExp then
        player:addExperience(questData.rewardExp, true)
    end
    
    if questData.rewardItems then
        for itemId, count in pairs(questData.rewardItems) do
            player:addItem(itemId, count)
        end
    end
    
    -- Efeito visual
    player:getPosition():sendMagicEffect(CONST_ME_FIREWORK_BLUE)
    player:say("QUEST COMPLETA!", TALKTYPE_MONSTER_SAY)
    
    -- Notificação
    player:sendTextMessage(MESSAGE_EVENT_ADVANCE,
        string.format("Você completou a quest: %s! +%d EXP",
            questData.name, questData.rewardExp or 0))
    
    return true
end

-- Adicionar XP acadêmico (separado do XP de level)
function EducationSystem.addAcademicXP(player, subject, amount)
    local storageId = EducationSystem.STORAGE.SCORE_BASE + subject
    local currentXP = player:getStorageValue(storageId) or 0
    local newXP = currentXP + amount
    
    player:setStorageValue(storageId, newXP)
    
    -- Verificar level up acadêmico
    local academicLevel = math.floor(newXP / 1000)
    local levelStorageId = EducationSystem.STORAGE.LEVEL_BASE + subject
    local currentLevel = player:getStorageValue(levelStorageId) or 0
    
    if academicLevel > currentLevel then
        player:setStorageValue(levelStorageId, academicLevel)
        player:sendTextMessage(MESSAGE_EVENT_ADVANCE,
            string.format("Você alcançou nível %d em %s!",
                academicLevel, EducationSystem.getSubjectName(subject)))
        player:getPosition():sendMagicEffect(CONST_ME_STUN)
    end
    
    return newXP
end

-- Nome da matéria
function EducationSystem.getSubjectName(subject)
    local names = {
        [EducationSystem.SUBJECTS.PORTUGUES] = "Português",
        [EducationSystem.SUBJECTS.MATEMATICA] = "Matemática",
        [EducationSystem.SUBJECTS.INFORMATICA] = "Informática",
        [EducationSystem.SUBJECTS.DIREITO] = "Direito",
        [EducationSystem.SUBJECTS.HISTORIA] = "História",
        [EducationSystem.SUBJECTS.GEOGRAFIA] = "Geografia"
    }
    return names[subject] or "Desconhecido"
end

-- Sistema de perguntas
function EducationSystem.askQuestion(player, questionData)
    -- Armazenar pergunta ativa
    player.activeQuestion = questionData
    
    -- Mostrar pergunta em janela popup
    local modalWindow = ModalWindow(
        questionData.id,
        questionData.question,
        questionData.explanation or ""
    )
    
    -- Adicionar opções
    for i, option in ipairs(questionData.options) do
        modalWindow:addChoice(i, option)
    end
    
    -- Botões
    modalWindow:addButton(1, "Confirmar")
    modalWindow:addButton(2, "Pular")
    
    modalWindow:setDefaultEnterButton(1)
    modalWindow:setDefaultEscapeButton(2)
    
    -- Callback será tratado em creaturescripts
    modalWindow:sendToPlayer(player)
end

-- Verificar resposta
function EducationSystem.checkAnswer(player, questionId, selectedOption)
    local question = player.activeQuestion
    if not question or question.id ~= questionId then
        return false
    end
    
    local isCorrect = (selectedOption == question.correctAnswer)
    
    if isCorrect then
        -- Resposta correta
        player:sendTextMessage(MESSAGE_EVENT_ADVANCE, "✅ CORRETO!")
        player:getPosition():sendMagicEffect(CONST_ME_FIREWORK_GREEN)
        
        -- Dar XP
        local xpReward = question.xpReward or 100
        EducationSystem.addAcademicXP(player, question.subject, xpReward)
        player:addExperience(xpReward / 2, true)
        
        -- Mostrar explicação
        player:showTextDialog(question.textId or 1950, question.explanation)
        
    else
        -- Resposta incorreta
        player:sendTextMessage(MESSAGE_STATUS_SMALL, "❌ Incorreto. A resposta certa era: " .. question.options[question.correctAnswer])
        player:getPosition():sendMagicEffect(CONST_ME_POFF)
        
        -- Ainda mostrar explicação
        player:showTextDialog(question.textId or 1950, question.explanation)
    end
    
    -- Limpar pergunta ativa
    player.activeQuestion = nil
    
    return isCorrect
end

print(">> Education System loaded successfully!")
```

### 3.2 Banco de Questões

**Arquivo:** `data/lib/questions_database.lua`

```lua
--[[
    Banco de Questões Educacionais
    Todas as perguntas do sistema
]]--

QuestionsDB = {
    -- PORTUGUÊS
    portugues = {
        crase = {
            {
                id = 1001,
                question = "Em qual frase o uso da crase está CORRETO?",
                options = {
                    "Vou à casa de Maria.",
                    "Vou à pé para o trabalho.",
                    "Refiro-me à você.",
                    "Cheguei à duas horas."
                },
                correctAnswer = 1,
                explanation = "Antes de 'casa' (no sentido de lar) usa-se crase. 'À pé' está errado (correto: a pé). 'À você' está errado (pronome não aceita artigo). 'À duas horas' deveria ser 'às duas horas'.",
                subject = EducationSystem.SUBJECTS.PORTUGUES,
                difficulty = EducationSystem.DIFFICULTY.MEDIUM,
                xpReward = 150,
                textId = 1950
            },
            {
                id = 1002,
                question = "Complete: Fui ___ escola e depois ___ casa.",
                options = {
                    "a - a",
                    "à - à",
                    "à - a",
                    "a - à"
                },
                correctAnswer = 2,
                explanation = "Ambos os casos exigem crase: 'à escola' (lugar específico) e 'à casa' (residência).",
                subject = EducationSystem.SUBJECTS.PORTUGUES,
                difficulty = EducationSystem.DIFFICULTY.EASY,
                xpReward = 100
            },
            -- Adicione mais 10+ questões de crase...
        },
        
        concordancia = {
            {
                id = 1101,
                question = "Qual frase está CORRETA?",
                options = {
                    "Fazem dois anos que não o vejo.",
                    "Faz dois anos que não o vejo.",
                    "Fazem dois ano que não o vejo.",
                    "Faz dois ano que não o vejo."
                },
                correctAnswer = 2,
                explanation = "Verbo 'fazer' indicando tempo é IMPESSOAL, fica no singular: 'Faz dois anos'.",
                subject = EducationSystem.SUBJECTS.PORTUGUES,
                difficulty = EducationSystem.DIFFICULTY.MEDIUM,
                xpReward = 150
            },
            -- Mais questões...
        }
    },
    
    -- MATEMÁTICA
    matematica = {
        raciocinio = {
            {
                id = 2001,
                question = "Se A > B e B > C, então:",
                options = {
                    "A < C",
                    "A = C",
                    "A > C",
                    "Não é possível determinar"
                },
                correctAnswer = 3,
                explanation = "Propriedade transitiva: se A é maior que B, e B é maior que C, então A é necessariamente maior que C.",
                subject = EducationSystem.SUBJECTS.MATEMATICA,
                difficulty = EducationSystem.DIFFICULTY.EASY,
                xpReward = 100
            },
            -- Mais questões...
        },
        
        porcentagem = {
            {
                id = 2101,
                question = "20% de 500 é:",
                options = {"50", "100", "150", "200"},
                correctAnswer = 2,
                explanation = "20% de 500 = 0,20 × 500 = 100",
                subject = EducationSystem.SUBJECTS.MATEMATICA,
                difficulty = EducationSystem.DIFFICULTY.EASY,
                xpReward = 100
            },
            -- Mais questões...
        }
    }
}

-- Função para obter questão aleatória de um tópico
function QuestionsDB.getRandomQuestion(subject, topic, difficulty)
    local questions = QuestionsDB[subject][topic]
    if not questions then
        return nil
    end
    
    -- Filtrar por dificuldade se especificada
    if difficulty then
        local filtered = {}
        for _, q in ipairs(questions) do
            if q.difficulty == difficulty then
                table.insert(filtered, q)
            end
        end
        questions = filtered
    end
    
    if #questions == 0 then
        return nil
    end
    
    return questions[math.random(#questions)]
end

print(">> Questions Database loaded: " .. 
      "Português (crase: " .. #QuestionsDB.portugues.crase .. ", " ..
      "concordância: " .. #QuestionsDB.portugues.concordancia .. "), " ..
      "Matemática (raciocínio: " .. #QuestionsDB.matematica.raciocinio .. ", " ..
      "porcentagem: " .. #QuestionsDB.matematica.porcentagem .. ")")
```

### 3.3 NPC Professor - Dra. Sofia (Português)

**Arquivo:** `data/npc/scripts/dra_sofia.lua`

```lua
local keywordHandler = KeywordHandler:new()
local npcHandler = NpcHandler:new(keywordHandler)
NpcSystem.parseParameters(npcHandler)

function onCreatureAppear(cid)              npcHandler:onCreatureAppear(cid)            end
function onCreatureDisappear(cid)           npcHandler:onCreatureDisappear(cid)         end
function onCreatureSay(cid, type, msg)      npcHandler:onCreatureSay(cid, type, msg)    end
function onThink()                          npcHandler:onThink()                        end

-- Configuração do NPC
local npcName = "Dra. Sofia"
local subject = EducationSystem.SUBJECTS.PORTUGUES

-- Saudação
function greetCallback(cid)
    local player = Player(cid)
    local academicLevel = player:getStorageValue(
        EducationSystem.STORAGE.LEVEL_BASE + subject
    ) or 0
    
    if academicLevel == 0 then
        npcHandler:setMessage(MESSAGE_GREET,
            "Olá, jovem concurseiro! Sou a Dra. Sofia, professora de {Português}. " ..
            "'A língua é a pátria da alma' - Fernando Pessoa. " ..
            "Está pronto para {estudar}?")
    else
        npcHandler:setMessage(MESSAGE_GREET,
            string.format("Bem-vindo de volta! Vejo que você está no nível %d em Português. " ..
                         "Pronto para mais {desafios}?", academicLevel))
    end
    return true
end

npcHandler:setCallback(CALLBACK_GREET, greetCallback)

-- Keyword: estudar
local studyNode = keywordHandler:addKeyword({'estudar', 'study'}, StdModule.say, {
    npcHandler = npcHandler,
    text = "Excelente escolha! Posso te ensinar sobre {crase}, {concordância verbal}, " ..
           "{regência} ou {ortografia}. Qual te interessa?"
})

-- Keyword: crase
keywordHandler:addKeyword({'crase'}, function(player, message, keywords, parameters, node)
    npcHandler:say("A crase é a união da preposição 'a' com o artigo 'a'. " ..
                   "Vamos praticar? Aceita o {desafio da crase}?", player)
    npcHandler.topic[player:getId()] = 1
end)

-- Keyword: desafio da crase
keywordHandler:addKeyword({'desafio da crase', 'aceito', 'sim'}, function(player, message, keywords, parameters, node)
    if npcHandler.topic[player:getId()] == 1 then
        -- Iniciar quiz de crase
        local question = QuestionsDB.getRandomQuestion("portugues", "crase")
        
        if question then
            EducationSystem.askQuestion(player, question)
            npcHandler:say("Aqui está sua pergunta! Boa sorte!", player)
        else
            npcHandler:say("Desculpe, não tenho questões disponíveis no momento.", player)
        end
        
        npcHandler.topic[player:getId()] = 0
    end
end)

-- Keyword: quest
keywordHandler:addKeyword({'quest', 'missão', 'mission'}, function(player, message, keywords, parameters, node)
    npcHandler:say("Tenho várias missões para você:\n" ..
                   "{Quest da Crase} - Nível Médio\n" ..
                   "{Quest da Concordância} - Nível Difícil\n" ..
                   "Qual deseja aceitar?", player)
end)

-- Quest da Crase
keywordHandler:addKeyword({'quest da crase', 'crase quest'}, function(player, message, keywords, parameters, node)
    local questId = 1  -- ID da quest de crase
    local progress = EducationSystem.getQuestProgress(player, questId)
    
    if progress >= 100 then
        npcHandler:say("Você já completou esta quest! Parabéns!", player)
    elseif progress > 0 then
        npcHandler:say(string.format("Você já iniciou esta quest. Progresso: %d%%", progress), player)
    else
        npcHandler:say("Aceita o desafio? Você precisará acertar 10 questões sobre crase! {Aceitar quest}?", player)
        npcHandler.topic[player:getId()] = 10
    end
end)

keywordHandler:addKeyword({'aceitar quest', 'aceitar'}, function(player, message, keywords, parameters, node)
    if npcHandler.topic[player:getId()] == 10 then
        EducationSystem.setQuestProgress(player, 1, 1)
        npcHandler:say("Quest aceita! Fale comigo sempre que quiser uma {pergunta}.", player)
        npcHandler.topic[player:getId()] = 0
    end
end)

-- Pergunta (durante quest)
keywordHandler:addKeyword({'pergunta', 'questão', 'question'}, function(player, message, keywords, parameters, node)
    local questId = 1
    local progress = EducationSystem.getQuestProgress(player, questId)
    
    if progress > 0 and progress < 100 then
        local question = QuestionsDB.getRandomQuestion("portugues", "crase")
        if question then
            EducationSystem.askQuestion(player, question)
            npcHandler:say("Aqui está!", player)
        end
    else
        npcHandler:say("Você precisa aceitar uma quest primeiro!", player)
    end
end)

-- Despedida
npcHandler:setMessage(MESSAGE_FAREWELL, "Até logo! Continue estudando!")

npcHandler:addModule(FocusModule:new())
```

### 3.4 Quest Script - Mestre da Crase

**Arquivo:** `data/quests/portugues/quest_crase.lua`

```lua
--[[
    Quest: Mestre da Crase
    Objetivo: Responder 10 questões sobre crase
    Recompensa: 5000 EXP, Livro da Crase Sagrada
]]--

local QUEST_ID = 1
local QUEST_NAME = "Mestre da Crase"
local QUESTIONS_REQUIRED = 10
local REWARD_EXP = 5000
local REWARD_ITEM = 2345  -- ID do item "Livro da Crase Sagrada"

-- Storage para contagem de acertos
local STORAGE_CORRECT_ANSWERS = EducationSystem.STORAGE.QUEST_BASE + 1000

-- Função chamada quando jogador responde corretamente
function onQuestionAnswered(player, questionId, isCorrect)
    local progress = EducationSystem.getQuestProgress(player, QUEST_ID)
    
    if progress <= 0 or progress >= 100 then
        return false
    end
    
    if isCorrect then
        local correctAnswers = player:getStorageValue(STORAGE_CORRECT_ANSWERS) or 0
        correctAnswers = correctAnswers + 1
        player:setStorageValue(STORAGE_CORRECT_ANSWERS, correctAnswers)
        
        -- Atualizar progresso
        local newProgress = math.floor((correctAnswers / QUESTIONS_REQUIRED) * 100)
        EducationSystem.setQuestProgress(player, QUEST_ID, newProgress)
        
        player:sendTextMessage(MESSAGE_EVENT_ADVANCE,
            string.format("Progresso: %d/%d questões corretas", correctAnswers, QUESTIONS_REQUIRED))
        
        -- Verificar conclusão
        if correctAnswers >= QUESTIONS_REQUIRED then
            completeQuest(player)
        end
    end
    
    return true
end

function completeQuest(player)
    -- Dar recompensas
    player:addExperience(REWARD_EXP, true)
    player:addItem(REWARD_ITEM, 1)
    
    -- Marcar como completa
    EducationSystem.setQuestProgress(player, QUEST_ID, 100)
    
    -- Efeitos
    player:getPosition():sendMagicEffect(CONST_ME_FIREWORK_BLUE)
    player:say("QUEST COMPLETA: " .. QUEST_NAME, TALKTYPE_MONSTER_SAY)
    
    player:sendTextMessage(MESSAGE_EVENT_ADVANCE,
        string.format("Parabéns! Você completou: %s! +%d EXP", QUEST_NAME, REWARD_EXP))
    
    -- Título especial
    player:addAchievement("Mestre da Crase")
end

-- Registrar quest
QuestSystem.register(QUEST_ID, {
    name = QUEST_NAME,
    onQuestionAnswered = onQuestionAnswered
})
```

---

## 🎨 FASE 4: NPCS E MUNDO (DIA 16-20)

### 4.1 Mapa Educacional

**Ferramentas:**
- **Remere's Map Editor** (RME) - Editor de mapas
- Download: https://github.com/hjnilsson/rme/releases

**Estrutura do Mundo:**

```
MAPA EDUCACIONAL
┌─────────────────────────────────────┐
│                                     │
│   ┌─────────┐        ┌──────────┐  │
│   │ PRAÇA   │        │BIBLIOTECA│  │
│   │ CENTRAL │────────│PORTUGUÊS │  │
│   │         │        │          │  │
│   └─────────┘        └──────────┘  │
│       │                    │        │
│       │              ┌─────┴─────┐ │
│       │              │LABORATÓRIO│ │
│       │              │MATEMÁTICA │ │
│       │              └───────────┘ │
│       │                             │
│   ┌───┴────┐        ┌──────────┐  │
│   │ACADEMIA│        │  ARENA   │  │
│   │ESTUDO  │────────│  PVP     │  │
│   │        │        │  QUIZ    │  │
│   └────────┘        └──────────┘  │
│                                     │
└─────────────────────────────────────┘
```

### 4.2 NPCs XML

**Arquivo:** `data/XML/npcs.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<npcs>
    <!-- Dra. Sofia - Professora de Português -->
    <npc name="Dra. Sofia" script="dra_sofia.lua" walkinterval="2000" floorchange="0">
        <health now="100" max="100"/>
        <look type="140" head="114" body="119" legs="114" feet="114" addons="3"/>
        <parameters>
            <parameter key="message_greet" value="Olá!"/>
            <parameter key="message_farewell" value="Até logo!"/>
        </parameters>
    </npc>
    
    <!-- Prof. Pitágoras - Matemática -->
    <npc name="Prof. Pitágoras" script="prof_pitagoras.lua" walkinterval="2000" floorchange="0">
        <health now="100" max="100"/>
        <look type="128" head="20" body="30" legs="40" feet="50" addons="3"/>
    </npc>
    
    <!-- Sensei Ninja - Técnicas de Estudo -->
    <npc name="Sensei Ninja" script="sensei_ninja.lua" walkinterval="2000" floorchange="0">
        <health now="100" max="100"/>
        <look type="131" head="0" body="0" legs="0" feet="0" addons="3"/>
    </npc>
    
    <!-- Mercador Educacional -->
    <npc name="Mercador" script="mercador.lua" walkinterval="2000" floorchange="0">
        <health now="100" max="100"/>
        <look type="129" head="20" body="50" legs="40" feet="60" addons="1"/>
    </npc>
</npcs>
```

### 4.3 Posicionar NPCs no Mapa

No RME:
1. Abra o mapa (`world.otbm`)
2. Menu → NPCs → Add NPC
3. Selecione o NPC
4. Clique no mapa para posicionar
5. Salve

---

## 📱 FASE 5: CLIENTE MOBILE (DIA 21-35)

### 5.1 Arquitetura Mobile

Como Tibia é baseado em TCP, vamos criar um WRAPPER:

```
[App React Native] ←→ [WebSocket Proxy] ←→ [OTServ TCP]
```

### 5.2 Proxy WebSocket → TCP

**Arquivo:** `mobile-proxy/server.js`

```javascript
const WebSocket = require('ws');
const net = require('net');

const WS_PORT = 8080;
const OTSERV_HOST = 'localhost';
const OTSERV_PORT = 7172;

const wss = new WebSocket.Server({ port: WS_PORT });

wss.on('connection', (ws) => {
    console.log('Cliente mobile conectado');
    
    // Conectar ao OTServ
    const tcpClient = net.createConnection({
        host: OTSERV_HOST,
        port: OTSERV_PORT
    });
    
    tcpClient.on('connect', () => {
        console.log('Conectado ao OTServ');
    });
    
    // WebSocket → TCP
    ws.on('message', (data) => {
        tcpClient.write(data);
    });
    
    // TCP → WebSocket
    tcpClient.on('data', (data) => {
        ws.send(data);
    });
    
    // Desconexões
    ws.on('close', () => {
        tcpClient.end();
    });
    
    tcpClient.on('end', () => {
        ws.close();
    });
});

console.log(`Proxy WebSocket rodando na porta ${WS_PORT}`);
```

### 5.3 App React Native - GameScreen

**Arquivo:** `mobile-app/src/screens/GameScreen.tsx`

```typescript
import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Canvas, useThree } from '@react-three/fiber/native';
import { GameRenderer } from '../components/GameRenderer';
import { OTServConnection } from '../services/otserv-connection';

export default function GameScreen() {
    const [connected, setConnected] = useState(false);
    const connectionRef = useRef<OTServConnection | null>(null);
    
    useEffect(() => {
        // Conectar ao proxy
        connectionRef.current = new OTServConnection('ws://localhost:8080');
        
        connectionRef.current.on('connected', () => {
            setConnected(true);
        });
        
        connectionRef.current.on('worldData', (data) => {
            // Atualizar mundo
        });
        
        connectionRef.current.connect();
        
        return () => {
            connectionRef.current?.disconnect();
        };
    }, []);
    
    if (!connected) {
        return <LoadingScreen />;
    }
    
    return (
        <View style={styles.container}>
            <Canvas>
                <GameRenderer connection={connectionRef.current} />
            </Canvas>
            
            <GameHUD />
            <VirtualJoystick />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000'
    }
});
```

---

Continuo? Ou quer que eu foque em alguma parte específica?
