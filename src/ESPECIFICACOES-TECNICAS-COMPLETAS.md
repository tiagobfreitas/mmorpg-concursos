# 🔧 ESPECIFICAÇÕES TÉCNICAS COMPLETAS DO PROJETO

## 📊 VISÃO GERAL

**Nome do Projeto:** Concurseiro Ninja MMORPG  
**Versão:** 1.0.0  
**Tipo:** MMORPG Educacional Multiplayer  
**Arquitetura:** Cliente-Servidor (React + Phaser + Colyseus)

---

## 💻 LINGUAGENS UTILIZADAS

### Frontend (Cliente)
| Linguagem | Versão | Uso | % do Projeto |
|-----------|--------|-----|--------------|
| **TypeScript** | 5.2.2 | Lógica principal | 70% |
| **JavaScript** | ES2022 | Scripts utilitários | 10% |
| **TSX/JSX** | - | Componentes React | 15% |
| **CSS** | 3 | Estilos (Tailwind) | 5% |

### Backend (Servidor)
| Linguagem | Versão | Uso | % do Servidor |
|-----------|--------|-----|---------------|
| **TypeScript** | 5.3.3 | 100% do servidor | 100% |

### Configuração
| Linguagem | Uso |
|-----------|-----|
| **JSON** | package.json, tsconfig, configurações |
| **Bash** | Scripts de setup (.sh) |
| **Markdown** | Documentação (.md) |

---

## 📦 DEPENDÊNCIAS PRINCIPAIS

### 🎮 FRONTEND (Cliente)

#### Core Framework
```json
{
  "react": "^18.2.0",           // Framework UI
  "react-dom": "^18.2.0",       // DOM manipulation
  "vite": "^5.0.8"              // Build tool & dev server
}
```

#### Game Engine
```json
{
  "phaser": "^3.70.0",          // Game engine 2D
  "colyseus.js": "^0.15.0",     // Cliente multiplayer
  "@colyseus/schema": "^2.0.0"  // Sincronização de estado
}
```

#### UI & Styling
```json
{
  "tailwindcss": "^4.0.0",      // CSS framework
  "lucide-react": "^0.300.0",   // Ícones
  "sonner": "^1.3.1"            // Notificações/Toasts
}
```

#### TypeScript
```json
{
  "typescript": "^5.2.2",
  "@types/react": "^18.2.43",
  "@types/react-dom": "^18.2.17"
}
```

---

### 🖥️ BACKEND (Servidor)

#### Core Server
```json
{
  "colyseus": "^0.15.0",        // Servidor multiplayer
  "@colyseus/schema": "^2.0.0", // State synchronization
  "express": "^4.18.2",         // HTTP server
  "cors": "^2.8.5"              // CORS middleware
}
```

#### TypeScript
```json
{
  "typescript": "^5.3.3",
  "ts-node": "^10.9.2",         // Executar TS diretamente
  "nodemon": "^3.0.2",          // Auto-restart em dev
  "@types/node": "^20.0.0",
  "@types/express": "^4.17.21",
  "@types/cors": "^2.8.17"
}
```

---

## 🏗️ ARQUITETURA DO SISTEMA

### Diagrama de Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENTE                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   React UI   │  │ Phaser Game  │  │   Colyseus   │      │
│  │  (Interface) │←→│   Engine     │←→│    Client    │      │
│  └──────────────┘  └──────────────┘  └──────┬───────┘      │
└────────────────────────────────────────────┼────────────────┘
                                              │
                                              │ WebSocket
                                              │ (Multiplayer)
                                              │
┌─────────────────────────────────────────────┼────────────────┐
│                        SERVIDOR              │                │
│  ┌──────────────┐  ┌──────────────┐  ┌─────▼────────┐      │
│  │   Express    │  │   Colyseus   │  │    Salas     │      │
│  │ HTTP Server  │  │    Server    │←→│  (4 rooms)   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                              │                │
│  ┌──────────────────────────────────────────▼─────────┐     │
│  │        State Management (@colyseus/schema)         │     │
│  │  • PlayerState    • QuestState                     │     │
│  │  • NPCState       • ChatState                      │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 ESTRUTURA DE DIRETÓRIOS COMPLETA

```
concurseiro-ninja-mmorpg/
│
├── 📁 frontend/ (Cliente - Browser)
│   │
│   ├── 📁 src/
│   │   ├── App.tsx                    # Componente principal
│   │   ├── AppContent.tsx             # Roteamento de telas
│   │   └── main.tsx                   # Entry point
│   │
│   ├── 📁 components/                 # Componentes React
│   │   ├── game/                      # Específicos do jogo
│   │   │   ├── GameWorld.tsx          # Container Phaser
│   │   │   ├── GameHUD.tsx            # HUD do jogo
│   │   │   ├── NPCDialog.tsx          # Diálogos
│   │   │   ├── QuestSystem.tsx        # Sistema de quests
│   │   │   ├── QuestTracker.tsx       # Tracker lateral
│   │   │   ├── ChatBox.tsx            # Chat multiplayer
│   │   │   └── Notification.tsx       # Notificações
│   │   │
│   │   ├── ui/                        # Componentes UI base
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ... (30+ componentes)
│   │   │
│   │   └── ... (60+ componentes educacionais)
│   │
│   ├── 📁 game/                       # Phaser Game Engine
│   │   ├── scenes/                    # Cenas do jogo
│   │   │   ├── WorldScene.ts          # Mundo principal
│   │   │   ├── MainScene.ts           # Cena inicial
│   │   │   └── ... (5 cenas)
│   │   │
│   │   ├── entities/                  # Entidades do jogo
│   │   │   └── PortaMagica.ts         # Portas interativas
│   │   │
│   │   └── managers/                  # Gerenciadores
│   │       └── PortasManager.ts       # Manager de portas
│   │
│   ├── 📁 screens/                    # Telas da aplicação
│   │   ├── aluno/                     # 50+ telas de aluno
│   │   │   ├── Home.tsx
│   │   │   ├── GameWorldScreen.tsx   # ⭐ Tela do MMORPG
│   │   │   ├── ModoEstudo.tsx
│   │   │   └── ... (50+ arquivos)
│   │   │
│   │   ├── admin/                     # 20+ telas admin
│   │   │   ├── Dashboard.tsx
│   │   │   └── ...
│   │   │
│   │   ├── professor/                 # Telas professor
│   │   └── auth/                      # Telas de login
│   │
│   ├── 📁 data/                       # Dados estáticos
│   │   ├── quests-educacionais.ts     # 8 quests
│   │   ├── npcs-educacionais.ts       # 7 NPCs
│   │   ├── questoesPortugues.ts       # 1000+ questões
│   │   └── ... (40+ arquivos de dados)
│   │
│   ├── 📁 context/                    # React Context
│   │   ├── AppContext.tsx             # Estado global
│   │   └── ModoContext.tsx            # Modo Estudo/Game
│   │
│   ├── 📁 hooks/                      # Custom Hooks
│   ├── 📁 types/                      # TypeScript types
│   ├── 📁 utils/                      # Utilitários
│   ├── 📁 styles/                     # Estilos globais
│   │   └── globals.css                # Tailwind + custom
│   │
│   ├── package.json                   # ⭐ Dependências cliente
│   ├── vite.config.ts                 # Configuração Vite
│   ├── tsconfig.json                  # Config TypeScript
│   └── index.html                     # HTML principal
│
├── 📁 server/ (Servidor - Node.js)
│   │
│   ├── index.ts                       # ⭐ Entry point servidor
│   │
│   ├── 📁 rooms/                      # Salas Colyseus
│   │   ├── ConcurseiroWorldRoom.ts   # ⭐ Sala principal (mundo)
│   │   ├── BibliotecaRoom.ts         # Sala biblioteca
│   │   ├── LaboratorioRoom.ts        # Sala laboratório
│   │   └── ArenaSimuladosRoom.ts     # Sala arena PvP
│   │
│   ├── package.json                   # ⭐ Dependências servidor
│   └── tsconfig.json                  # Config TypeScript
│
├── 📁 scripts/                        # Scripts utilitários
│   ├── validate-setup.js              # Validar ambiente
│   ├── test-multiplayer.js            # Teste multiplayer
│   └── ...
│
├── 📁 public/                         # Assets públicos
│   └── assets/
│       ├── sprites/
│       ├── maps/
│       └── sounds/
│
├── 📁 docs/                           # Documentação (80+ arquivos .md)
│   ├── INDEX.md
│   ├── INICIO-RAPIDO.md
│   └── ... (70+ guias)
│
├── .gitignore
├── README.md
├── dev-server.sh                      # ⭐ Script rodar servidor
├── dev-client.sh                      # ⭐ Script rodar cliente
└── dev-all.sh                         # ⭐ Script rodar tudo
```

---

## 🚀 COMO RODAR O PROJETO COMPLETO

### PRÉ-REQUISITOS

| Software | Versão | Download |
|----------|--------|----------|
| **Node.js** | 18+ | https://nodejs.org/ |
| **npm** | 9+ | (vem com Node.js) |
| **Git** | 2.40+ | https://git-scm.com/ |

### VERIFICAR INSTALAÇÃO

```bash
# Verificar Node.js
node --version  # Deve mostrar v18.x.x ou superior

# Verificar npm
npm --version   # Deve mostrar 9.x.x ou superior

# Verificar Git
git --version   # Deve mostrar 2.x.x ou superior
```

---

## 📋 PASSO A PASSO COMPLETO

### ETAPA 1: CLONAR/PREPARAR PROJETO (2 min)

```bash
# Se você já tem o projeto localmente:
cd /caminho/para/seu/projeto

# Se está clonando de um repositório:
git clone [URL_DO_REPOSITORIO]
cd concurseiro-ninja-mmorpg
```

---

### ETAPA 2: INSTALAR DEPENDÊNCIAS DO CLIENTE (3 min)

```bash
# Na raiz do projeto
npm install

# Isso instala:
# ✅ React 18.2.0
# ✅ Phaser 3.70.0
# ✅ Colyseus Client 0.15.0
# ✅ Vite 5.0.8
# ✅ TypeScript 5.2.2
# ✅ Tailwind CSS 4.0.0
# ✅ + 40 outras dependências
```

**O que acontece:**
```
📦 Instalando dependências do cliente...
├── react@18.2.0
├── phaser@3.70.0
├── colyseus.js@0.15.0
├── vite@5.0.8
├── typescript@5.2.2
└── ... (mais 40 pacotes)

✅ node_modules/ criado (200+ MB)
✅ package-lock.json gerado
```

---

### ETAPA 3: INSTALAR DEPENDÊNCIAS DO SERVIDOR (2 min)

```bash
# Entrar na pasta do servidor
cd server

# Instalar dependências
npm install

# Voltar para raiz
cd ..
```

**O que acontece:**
```
📦 Instalando dependências do servidor...
├── colyseus@0.15.0
├── express@4.18.2
├── @colyseus/schema@2.0.0
├── ts-node@10.9.2
└── ... (mais 15 pacotes)

✅ server/node_modules/ criado (80+ MB)
```

---

### ETAPA 4: VERIFICAR SETUP (1 min)

```bash
# Na raiz do projeto
npm run validate
```

**Saída esperada:**
```
🔍 Validando ambiente...

✅ Node.js: v18.17.0
✅ npm: 9.6.7
✅ Dependencies instaladas: 45/45
✅ Server dependencies: 18/18
✅ Arquivos principais encontrados
✅ Configurações OK

🎉 Ambiente pronto para desenvolvimento!
```

---

### ETAPA 5A: RODAR MANUALMENTE (2 TERMINAIS)

#### Terminal 1 - Servidor

```bash
# Método 1: Com script
chmod +x dev-server.sh
./dev-server.sh

# Método 2: Com npm
cd server
npm run dev

# Método 3: Direto
cd server
npx nodemon --exec ts-node index.ts
```

**Saída esperada no Terminal 1:**
```
🎮 ================================
🎮  SERVIDOR COLYSEUS - DEV MODE
🎮 ================================

📦 Carregando módulos...
✅ Express iniciado
✅ CORS configurado
✅ Colyseus Monitor disponível

🎮 Servidor Colyseus rodando na porta 2567
📊 Stats: http://localhost:2567/api/stats
💚 Health: http://localhost:2567/health
🎮 Monitor: http://localhost:2567/colyseus

Salas registradas:
  ✅ concurseiro_world (max: 50 players)
  ✅ biblioteca (max: 30 players)
  ✅ laboratorio (max: 30 players)
  ✅ arena_simulados (max: 20 players)

⏹️  Pressione Ctrl+C para parar
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[Aguardando conexões...]
```

#### Terminal 2 - Cliente

```bash
# Em nova janela/aba de terminal

# Método 1: Com script
chmod +x dev-client.sh
./dev-client.sh

# Método 2: Com npm (na raiz)
npm run dev

# Método 3: Direto
npx vite
```

**Saída esperada no Terminal 2:**
```
⚛️  ==================================
⚛️   CLIENTE REACT - DEV MODE
⚛️  ==================================

📦 Carregando Vite...

  VITE v5.0.8  ready in 842 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help

🎮 Phaser 3.70.0 carregado
🌐 Colyseus Client configurado
✅ Hot Module Replacement (HMR) ativo

💡 Dicas:
   • F12 para abrir DevTools
   • Hot reload ativo (salve e veja mudanças)
   • Ctrl+C para parar

⏹️  Pressione Ctrl+C para parar
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

### ETAPA 5B: RODAR AUTOMATICAMENTE (1 TERMINAL)

#### Opção 1: Com script automatizado

```bash
# Tornar executável
chmod +x dev-all.sh

# Rodar TUDO de uma vez
./dev-all.sh
```

**O que acontece:**
- ✅ Abre servidor em uma janela (tmux)
- ✅ Abre cliente em outra janela (tmux)
- ✅ Você pode navegar entre janelas
- ✅ Ctrl+B, 0 = Servidor
- ✅ Ctrl+B, 1 = Cliente

#### Opção 2: Com npm concurrently

```bash
# Na raiz do projeto
npm run dev:all
```

**O que acontece:**
- ✅ Roda servidor E cliente no mesmo terminal
- ✅ Logs misturados (coloridos por prefixo)
- ✅ Um Ctrl+C mata os dois

---

### ETAPA 6: TESTAR NO NAVEGADOR (1 min)

1. **Abrir navegador:**
   ```
   http://localhost:5173
   ```

2. **Fazer login:**
   - Usuário: qualquer nome
   - Senha: qualquer senha (é mockado)

3. **Navegar para o jogo:**
   - Clique em "Modo Game" ou "Vila Ninja" ou "Mundo RPG"
   - Ou navegue para: `http://localhost:5173/#game-world`

4. **Ver o jogo funcionando:**
   - ✅ Mundo renderizado (Phaser)
   - ✅ Seu personagem aparece
   - ✅ HUD visível (HP, XP, moedas)
   - ✅ Chat funcionando
   - ✅ NPCs no mapa

---

### ETAPA 7: TESTAR MULTIPLAYER (5 min)

#### Teste com 2 Abas

```bash
# Aba 1 do navegador
1. Abra: http://localhost:5173
2. Login como "João"
3. Entre no Mundo RPG

# Aba 2 do navegador (nova aba/janela)
1. Abra: http://localhost:5173
2. Login como "Maria"
3. Entre no Mundo RPG

# Agora:
✅ João vê Maria no mapa
✅ Maria vê João no mapa
✅ Movimentos sincronizam
✅ Chat compartilhado
```

#### Teste Automatizado (5 Jogadores)

```bash
# Roda teste com 5 bots
npm run test:multiplayer
```

**Saída esperada:**
```
🧪 Teste Multiplayer - 5 Jogadores

Conectando jogadores...
✅ Player1 conectado (abc123)
✅ Player2 conectado (def456)
✅ Player3 conectado (ghi789)
✅ Player4 conectado (jkl012)
✅ Player5 conectado (mno345)

Testando sincronização...
✅ Movimento sincronizado (latência: 45ms)
✅ Chat sincronizado
✅ NPCs visíveis para todos

📊 Resultados:
   • Players simultâneos: 5/50
   • Latência média: 45ms
   • FPS médio: 58
   • Pacotes perdidos: 0%

✅ TESTE PASSOU! Sistema multiplayer funcional.
```

---

## 🌐 SERVIDORES COMPATÍVEIS

### ✅ DESENVOLVIMENTO (Localhost)

**Configuração atual do projeto:**
```typescript
// Servidor
const PORT = 2567;
const HOST = 'localhost';

// Cliente
const SERVER_URL = 'ws://localhost:2567';
```

**Rodar em:**
- ✅ Seu computador local (Windows/Mac/Linux)
- ✅ WSL2 (Windows Subsystem for Linux)
- ✅ VM local (VirtualBox, VMware)

**Especificações mínimas:**
- CPU: Dual-core 2.0 GHz
- RAM: 4 GB
- Disco: 2 GB livres
- OS: Windows 10+, macOS 10.15+, Linux (Ubuntu 20.04+)

---

### ✅ PRODUÇÃO (Cloud/VPS)

#### Opção 1: Heroku (Mais Fácil)

```bash
# Instalar Heroku CLI
curl https://cli-assets.heroku.com/install.sh | sh

# Login
heroku login

# Criar app
heroku create concurseiro-ninja

# Deploy
git push heroku main

# URL: https://concurseiro-ninja.herokuapp.com
```

**Custo:** $7-25/mês

---

#### Opção 2: DigitalOcean (Recomendado)

**1. Criar Droplet:**
- OS: Ubuntu 22.04 LTS
- Plano: Basic $12/mês (2GB RAM)
- Datacenter: São Paulo (latência BR)

**2. Configurar servidor:**
```bash
# SSH no servidor
ssh root@SEU_IP

# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Instalar PM2
npm install -g pm2

# Clonar projeto
git clone [URL_DO_SEU_REPO]
cd concurseiro-ninja-mmorpg

# Instalar dependências
npm install
cd server && npm install && cd ..

# Build
npm run build
cd server && npm run build && cd ..

# Rodar com PM2
cd server
pm2 start dist/index.js --name "concurseiro-server"
pm2 save
pm2 startup
```

**3. Configurar Nginx (proxy reverso):**
```bash
sudo apt install nginx

# Criar config
sudo nano /etc/nginx/sites-available/concurseiro
```

```nginx
server {
    listen 80;
    server_name concurseiro.ninja www.concurseiro.ninja;

    # Cliente (React)
    location / {
        root /var/www/concurseiro/dist;
        try_files $uri $uri/ /index.html;
    }

    # Servidor WebSocket (Colyseus)
    location /ws {
        proxy_pass http://localhost:2567;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```

**4. Ativar e reiniciar:**
```bash
sudo ln -s /etc/nginx/sites-available/concurseiro /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**5. SSL (HTTPS):**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d concurseiro.ninja -d www.concurseiro.ninja
```

**Custo:** $12-24/mês

---

#### Opção 3: AWS EC2

**Instância recomendada:** t3.small (2 vCPU, 2GB RAM)  
**Custo:** ~$15/mês

**Mesmo processo do DigitalOcean**

---

#### Opção 4: Vercel (Frontend) + Railway (Backend)

**Frontend (Vercel):**
```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel

# Grátis até 100GB bandwidth/mês
```

**Backend (Railway):**
```bash
# Criar conta: https://railway.app
# Conectar GitHub
# Deploy automático
# $5/mês (starter)
```

---

### 📊 COMPARAÇÃO DE SERVIDORES

| Servidor | Setup | Custo/mês | Players | Uptime | Recomendado |
|----------|-------|-----------|---------|--------|-------------|
| **Localhost** | ⚡ Fácil | $0 | 1-10 | Manual | ✅ Dev |
| **Heroku** | ⚡ Fácil | $7-25 | 50-100 | 99% | ✅ Hobby |
| **DigitalOcean** | 🔧 Médio | $12-24 | 100-500 | 99.9% | ⭐ Melhor |
| **AWS EC2** | 🔧 Difícil | $15-50 | 500+ | 99.9% | Empresarial |
| **Vercel+Railway** | ⚡ Fácil | $5-10 | 50-200 | 99% | ✅ Indie |

---

## 🔧 CONFIGURAÇÕES DE AMBIENTE

### Variáveis de Ambiente

**Criar arquivo `.env` na raiz:**
```env
# SERVIDOR
PORT=2567
HOST=localhost
NODE_ENV=development

# CLIENTE
VITE_SERVER_URL=ws://localhost:2567
VITE_SERVER_HTTP=http://localhost:2567

# FEATURES
VITE_ENABLE_CHAT=true
VITE_ENABLE_QUESTS=true
VITE_MAX_PLAYERS=50

# DEBUG
VITE_DEBUG_MODE=true
VITE_SHOW_FPS=true
```

**Em produção (.env.production):**
```env
PORT=2567
HOST=0.0.0.0
NODE_ENV=production

VITE_SERVER_URL=wss://concurseiro.ninja/ws
VITE_SERVER_HTTP=https://concurseiro.ninja

VITE_ENABLE_CHAT=true
VITE_ENABLE_QUESTS=true
VITE_MAX_PLAYERS=200

VITE_DEBUG_MODE=false
VITE_SHOW_FPS=false
```

---

## 🐳 DOCKER (OPCIONAL)

### Dockerfile (Servidor)

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY server/package*.json ./
RUN npm install

COPY server/ ./

EXPOSE 2567

CMD ["npm", "run", "start"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  server:
    build:
      context: .
      dockerfile: Dockerfile.server
    ports:
      - "2567:2567"
    environment:
      - NODE_ENV=production
    restart: unless-stopped

  client:
    build:
      context: .
      dockerfile: Dockerfile.client
    ports:
      - "80:80"
    depends_on:
      - server
    restart: unless-stopped
```

**Rodar com Docker:**
```bash
docker-compose up -d
```

---

## 📊 MONITORAMENTO

### Health Check

```bash
# Verificar se servidor está online
curl http://localhost:2567/health

# Resposta esperada:
{
  "status": "online",
  "rooms": 3,
  "players": 15,
  "uptime": 3600,
  "timestamp": "2024-11-28T12:00:00.000Z"
}
```

### Stats API

```bash
# Estatísticas do servidor
curl http://localhost:2567/api/stats

# Resposta:
{
  "totalPlayers": 15,
  "roomsActive": 3,
  "rooms": [
    {
      "name": "concurseiro_world",
      "players": 10,
      "maxPlayers": 50
    },
    {
      "name": "biblioteca",
      "players": 3,
      "maxPlayers": 30
    },
    {
      "name": "laboratorio",
      "players": 2,
      "maxPlayers": 30
    }
  ]
}
```

### Monitor Colyseus

Abra no navegador:
```
http://localhost:2567/colyseus
```

**Interface visual com:**
- 📊 Número de salas ativas
- 👥 Players por sala
- 📈 Gráficos em tempo real
- 🔍 Inspecionar estado de cada sala

---

## 🧪 TESTES

### Teste de Setup

```bash
npm run validate
```

### Teste Multiplayer

```bash
npm run test:multiplayer
```

### Teste de Carga (Simula 100 players)

```bash
npm run test:load
```

### Testes Unitários (Futuro)

```bash
npm test
```

---

## 📦 BUILD PARA PRODUÇÃO

### Build Cliente

```bash
# Na raiz
npm run build

# Gera pasta: dist/
# Contém: HTML, JS, CSS otimizados
# Tamanho: ~2-5 MB
```

### Build Servidor

```bash
cd server
npm run build

# Gera pasta: server/dist/
# Contém: JavaScript compilado de TypeScript
```

### Rodar Build de Produção

```bash
# Servidor
cd server
npm run prod

# Cliente (com servidor web)
npx serve -s dist -p 5173
```

---

## 🔒 SEGURANÇA

### Headers de Segurança

**Adicionar no servidor (index.ts):**
```typescript
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "ws:", "wss:"]
    }
  }
}));
```

### Rate Limiting

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100 // Max 100 requests por IP
});

app.use(limiter);
```

---

## 🎯 RESUMO FINAL

### Para Rodar AGORA (5 minutos):

```bash
# 1. Instalar dependências (3 min)
npm install
cd server && npm install && cd ..

# 2. Rodar servidor (Terminal 1)
cd server && npm run dev

# 3. Rodar cliente (Terminal 2)
npm run dev

# 4. Abrir navegador
http://localhost:5173

# 5. Testar!
```

### Tecnologias Usadas:
- ✅ **Frontend:** React 18 + Phaser 3 + TypeScript + Tailwind
- ✅ **Backend:** Node.js + Colyseus + Express + TypeScript
- ✅ **Multiplayer:** WebSocket (Colyseus)
- ✅ **Build:** Vite (ultra-rápido)
- ✅ **Dev Tools:** Nodemon, Hot Reload, TypeScript

### Arquivos Principais:
- ✅ `/package.json` - Deps cliente
- ✅ `/server/package.json` - Deps servidor
- ✅ `/server/index.ts` - Entry point servidor
- ✅ `/App.tsx` - Entry point cliente
- ✅ `/server/rooms/ConcurseiroWorldRoom.ts` - Sala principal

---

## 📞 PRECISA DE AJUDA?

### Debug Comum

**Erro: "Cannot find module"**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Erro: "Port 2567 already in use"**
```bash
# Linux/Mac
lsof -ti:2567 | xargs kill -9

# Windows
netstat -ano | findstr :2567
taskkill /PID [PID_NUMBER] /F
```

**Erro: "WebSocket connection failed"**
- Verifique se servidor está rodando (http://localhost:2567/health)
- Verifique firewall

---

**🎮 ESTÁ TUDO ESPECIFICADO! AGORA É SÓ RODAR!** 🚀
