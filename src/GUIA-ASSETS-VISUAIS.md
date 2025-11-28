# 🎨 GUIA DE ASSETS VISUAIS - TIBIA EDUCACIONAL

## 📍 ONDE ESTÃO OS RECURSOS?

### ⚠️ IMPORTANTE: O QUE JÁ TEMOS vs O QUE PRECISA BAIXAR

#### ✅ JÁ CRIAMOS (Neste Projeto)
- ✅ Scripts Lua (NPCs, quests, sistema educacional)
- ✅ Configurações do servidor
- ✅ Estrutura de código
- ✅ Documentação completa

#### ❌ PRECISA BAIXAR/CRIAR
- ❌ Mapas (arquivos .otbm)
- ❌ Sprites de personagens
- ❌ Sprites de NPCs
- ❌ Tiles e decorações
- ❌ Editor de mapas
- ❌ Cliente do jogo

---

## 🛠️ FERRAMENTAS NECESSÁRIAS

### 1. REMERE'S MAP EDITOR (RME)
**O que é:** Editor visual de mapas para OTServ

#### Download
```
🔗 GitHub: https://github.com/hjnilsson/rme/releases
📦 Versão recomendada: 3.6 ou superior
💾 Tamanho: ~50 MB
```

#### Como Instalar (Windows)

```bash
# 1. Baixar
# Vá em: https://github.com/hjnilsson/rme/releases/latest
# Baixe: remeres-map-editor-windows.zip

# 2. Extrair
# Extraia para: C:\RME\

# 3. Executar
# Abra: C:\RME\remeres-map-editor.exe
```

#### Como Instalar (Linux)

```bash
# 1. Instalar dependências
sudo apt install git cmake build-essential \
  libwxgtk3.0-gtk3-dev libarchive-dev

# 2. Clonar e compilar
cd ~
git clone https://github.com/hjnilsson/rme.git
cd rme
mkdir build && cd build
cmake ..
make -j$(nproc)

# 3. Executar
./remeres-map-editor
```

---

### 2. SPRITE PACKS (GRÁFICOS)

#### Download Oficial
```
🔗 OTLand: https://otland.net/threads/
📦 Procure por: "Tibia 10.98 Sprites" ou "Tibia 12.x Sprites"
💾 Tamanho: ~200-500 MB
```

#### Arquivos Necessários
```
sprites/
├── Tibia.spr         # Sprites principais
├── Tibia.dat         # Metadados dos sprites
├── Tibia.pic         # Miniaturas
└── items.otb         # Definições de itens
```

#### Onde Colocar
```bash
# No RME
C:\RME\data\

# No Servidor
server/data/items/items.otb

# No Cliente
otclient/data/things/
```

---

### 3. OTCLIENT (CLIENTE DO JOGO)
**O que é:** Cliente para jogar no servidor

#### Download
```
🔗 OTClient: https://github.com/edubart/otclient/releases
📦 Versão: 1.0 ou superior
💾 Tamanho: ~100 MB
```

#### Como Instalar (Windows)

```bash
# 1. Baixar
# https://github.com/edubart/otclient/releases
# Baixe: otclient-windows.zip

# 2. Extrair
# Extraia para: C:\OTClient\

# 3. Configurar servidor
# Edite: C:\OTClient\data\config.lua

# 4. Alterar IP
ip = "127.0.0.1"  -- ou IP do seu servidor
port = 7171
```

---

## 🗺️ CRIANDO SEU PRIMEIRO MAPA

### PASSO 1: Abrir RME

1. Abra Remere's Map Editor
2. Clique em **File → New**
3. Configure:
   - **Width:** 200 (tiles)
   - **Height:** 200 (tiles)
   - **Name:** Mundo Educacional
   - **Author:** Seu Nome

### PASSO 2: Importar Sprite Pack

1. Menu: **Edit → Preferences**
2. Aba: **Client Version**
3. Clique: **Add**
4. Selecione: pasta com Tibia.spr e Tibia.dat
5. Clique: **OK**

### PASSO 3: Criar Terreno Base

```
1. Selecione a ferramenta "Ground Brush" (ícone de grama)
2. Escolha um terreno:
   - Grama (Ground Brush → Grass)
   - Pedra (Ground Brush → Stone)
   - Areia (Ground Brush → Sand)
3. Clique e arraste no mapa
4. Pinte uma área de 50x50 tiles
```

### PASSO 4: Adicionar Paredes

```
1. Selecione "Wall Brush" (ícone de parede)
2. Escolha um tipo:
   - Stone Wall
   - Wooden Wall
   - Marble Wall
3. Desenhe as paredes da sua Biblioteca
```

### PASSO 5: Adicionar Decorações

```
1. Clique na aba "RAW" (parte inferior)
2. Procure por:
   - "table" (mesas)
   - "chair" (cadeiras)
   - "bookshelf" (estantes)
   - "torch" (tochas)
3. Arraste para o mapa
```

### PASSO 6: Adicionar Spawn Point

```
1. Menu: Tools → Player Start
2. Clique no mapa onde o jogador vai aparecer
3. Deve aparecer um ícone verde
```

### PASSO 7: Adicionar NPCs

```
1. Aba "NPCs" (lateral direita)
2. Clique em "Add NPC"
3. Preencha:
   - Name: Dra. Sofia
   - Script: dra_sofia.lua
   - Position: Clique no mapa
4. Repita para outros NPCs
```

### PASSO 8: Salvar

```
1. File → Save As
2. Nome: world.otbm
3. Salve em: server/world/world.otbm
```

---

## 👥 VISUALIZAR PERSONAGENS E NPCs

### MÉTODO 1: Dentro do RME

```
1. Abra seu mapa no RME
2. Menu: View → Show Creatures
3. Menu: View → Show NPCs
4. Zoom: Use Ctrl + Scroll (mouse)
```

### MÉTODO 2: Buscar Sprites Específicos

```
1. Aba "RAW Palette"
2. Campo de busca (Search)
3. Digite:
   - "player" (jogadores)
   - "citizen" (NPCs cidadãos)
   - "teacher" (professores)
   - "king" (NPCs importantes)
4. Visualize os sprites na lista
```

### MÉTODO 3: No Cliente (Jogando)

```
1. Inicie o servidor OTServ
2. Abra o OTClient
3. Faça login
4. Veja tudo renderizado no jogo!
```

---

## 🎨 PERSONALIZANDO VISUAL DOS NPCs

### Editar Look (Aparência)

**Arquivo:** `data/XML/npcs.xml`

```xml
<npc name="Dra. Sofia" script="dra_sofia.lua">
    <health now="100" max="100"/>
    <look 
        type="140"      ← ID do sprite (140 = female teacher)
        head="114"      ← Cor da cabeça (RGB index)
        body="119"      ← Cor do corpo
        legs="114"      ← Cor das pernas
        feet="114"      ← Cor dos pés
        addons="3"      ← Addons (0-3)
    />
</npc>
```

### IDs de Sprites Comuns

```lua
-- PROFESSORES/NPCS EDUCACIONAIS
140 = Mulher (Dra. Sofia)
128 = Homem (Prof. Pitágoras)
131 = Ninja (Sensei Ninja)
129 = Mercador
133 = Sábio/Mago (Einstein)
144 = Juiz

-- OUTFITS ALTERNATIVOS
136 = Druida
138 = Warrior
141 = Summoner
148 = Assassin
```

### Cores (RGB Index)

```lua
-- CABEÇA/CORPO/PERNAS/PÉS
0   = Amarelo
20  = Vermelho
40  = Verde
60  = Azul
80  = Marrom
100 = Cinza
114 = Rosa
119 = Roxo
```

### Testando Visuais

```bash
# 1. Edite npcs.xml
# 2. Reinicie o servidor
cd server
./forgottenserver

# 3. Entre no jogo e veja o NPC
```

---

## 📸 SCREENSHOTS DOS RECURSOS

### Como Tirar Screenshots do Mapa

**No RME:**
```
1. Zoom para área desejada
2. Print Screen (tecla)
3. Cole em Paint/Photoshop
```

**No Cliente (Jogo):**
```
1. Entre no jogo
2. Pressione F12 ou Print Screen
3. Screenshot salvo em: otclient/screenshots/
```

---

## 🎨 CRIAR SPRITES CUSTOMIZADOS

### Opção 1: Editar Sprites Existentes

**Ferramenta:** Object Builder

```
🔗 Download: https://github.com/ottools/ObjectBuilder/releases
💾 Permite editar Tibia.spr e Tibia.dat
```

**Como Usar:**
```
1. Abra Object Builder
2. File → Open → Selecione Tibia.spr
3. Encontre o sprite que quer editar
4. Edit → Export to PNG
5. Edite no Photoshop/GIMP
6. Edit → Import from PNG
7. File → Save
```

### Opção 2: Criar do Zero (Pixel Art)

**Ferramentas:**
- Aseprite (pago): https://www.aseprite.org/
- Piskel (grátis): https://www.piskelapp.com/
- GIMP (grátis): https://www.gimp.org/

**Especificações:**
```
Tamanho: 32x32 pixels (padrão Tibia)
Formato: PNG com transparência
Cores: Palette de 256 cores (8-bit)
Animação: 3 frames (idle, andar esquerda, andar direita)
```

---

## 📁 PACOTE COMPLETO DE SPRITES

### Download Recomendado

```
🔗 RealOTS (Sprites Completos)
https://github.com/opentibiabr/sprites

Inclui:
✅ 10.000+ sprites
✅ NPCs variados
✅ Tiles de todos os tipos
✅ Decorações
✅ Itens
✅ Criaturas
```

### Estrutura de Arquivos

```
sprites-pack/
├── Tibia.dat           # Metadados
├── Tibia.spr           # Sprites
├── Tibia.pic           # Miniaturas
├── items.otb           # Itens
└── README.txt          # Instruções
```

---

## 🎮 TESTANDO TUDO JUNTO

### Checklist Visual Completo

#### 1. Setup Inicial
```bash
# Baixar ferramentas
[ ] RME instalado
[ ] Sprite pack baixado
[ ] OTClient instalado
[ ] Servidor compilado
```

#### 2. Criar Mapa
```bash
[ ] Abrir RME
[ ] Importar sprites
[ ] Criar terreno base (50x50)
[ ] Adicionar paredes (biblioteca)
[ ] Adicionar decorações (mesas, cadeiras)
[ ] Adicionar spawn point
[ ] Salvar como world.otbm
```

#### 3. Adicionar NPCs
```bash
[ ] Adicionar Dra. Sofia no mapa
[ ] Configurar visual no npcs.xml
[ ] Copiar script dra_sofia.lua
[ ] Testar spawn do NPC
```

#### 4. Testar no Jogo
```bash
# Terminal 1: Servidor
cd server
./forgottenserver

# Terminal 2: Cliente
cd otclient
./otclient

# No jogo:
[ ] Login funcionando
[ ] Mapa renderizado
[ ] Personagem visível
[ ] NPCs visíveis
[ ] Movimentação funciona
[ ] Interação com NPC (E)
```

---

## 📊 MAPA DE EXEMPLO - BIBLIOTECA

### Layout Sugerido

```
┌─────────────────────────────────────────┐
│ ╔═══════════════════════════════════╗   │
│ ║ 📚  BIBLIOTECA DE PORTUGUÊS  📚   ║   │
│ ╚═══════════════════════════════════╝   │
│                                         │
│  🪑📖    🪑📖    🪑📖    🪑📖          │
│  Mesa1   Mesa2   Mesa3   Mesa4          │
│                                         │
│  🪑📖    🪑📖    🪑📖    🪑📖          │
│  Mesa5   Mesa6   Mesa7   Mesa8          │
│                                         │
│  📚📚📚  📚📚📚  📚📚📚  📚📚📚        │
│  Estante1 Estante2 Estante3 Estante4    │
│                                         │
│              👩‍🏫                        │
│           Dra. Sofia                    │
│                                         │
│  🚪 ← Entrada                           │
└─────────────────────────────────────────┘
```

### Posições no RME

```lua
-- Centro da biblioteca
x = 100, y = 100, z = 7

-- Dra. Sofia (NPC)
x = 105, y = 110, z = 7

-- Spawn do jogador
x = 100, y = 115, z = 7

-- Porta de entrada
x = 100, y = 116, z = 7
```

---

## 🔗 LINKS ÚTEIS

### Downloads Oficiais
- **RME:** https://github.com/hjnilsson/rme/releases
- **OTClient:** https://github.com/edubart/otclient/releases
- **Sprites:** https://otland.net/forums/downloads/
- **Object Builder:** https://github.com/ottools/ObjectBuilder

### Tutoriais em Vídeo
- **RME Tutorial:** https://www.youtube.com/results?search_query=remeres+map+editor+tutorial
- **OTServ Setup:** https://www.youtube.com/results?search_query=otserv+setup+tutorial

### Comunidades
- **OTLand:** https://otland.net/ (maior fórum)
- **Reddit OTServ:** https://reddit.com/r/otserv
- **Discord OTServ:** https://discord.gg/otserv

---

## ⚡ INÍCIO RÁPIDO - VISUAL EM 10 MINUTOS

```bash
# 1. BAIXAR (5 min)
# - RME: https://github.com/hjnilsson/rme/releases
# - Sprites: https://otland.net/threads/tibia-sprites.zip
# - OTClient: https://github.com/edubart/otclient/releases

# 2. INSTALAR RME (1 min)
# - Extrair RME para C:\RME\
# - Extrair sprites para C:\RME\data\

# 3. CRIAR MAPA (3 min)
# - Abrir RME
# - New Map (200x200)
# - Pintar grama (50x50)
# - Adicionar 1 NPC
# - Salvar world.otbm

# 4. TESTAR (1 min)
# - Copiar world.otbm para server/world/
# - Iniciar servidor
# - Abrir OTClient
# - Login e ver seu mapa!
```

---

## 🎯 PRÓXIMOS PASSOS

### Agora Mesmo:
1. ✅ Baixar RME
2. ✅ Baixar sprite pack
3. ✅ Criar primeiro mapa de teste

### Hoje:
1. ✅ Importar sprites no RME
2. ✅ Criar Biblioteca (10x10)
3. ✅ Adicionar Dra. Sofia
4. ✅ Testar no cliente

### Esta Semana:
1. ✅ Criar 5 áreas (Biblioteca, Lab, Arena, etc)
2. ✅ Adicionar 7 NPCs
3. ✅ Decorar cada área
4. ✅ Testar multiplayer

---

## ❓ FAQ

### P: Não consigo ver os NPCs no mapa?
**R:** Menu → View → Show NPCs (ative)

### P: Os sprites aparecem como "?" no RME?
**R:** Importou o sprite pack errado. Use Tibia 10.98 ou 12.x

### P: Como mudo a cor do NPC?
**R:** Edite `npcs.xml` → tag `<look>` → atributos `head`, `body`, `legs`, `feet`

### P: O mapa não carrega no servidor?
**R:** Verifique que `world.otbm` está em `server/world/` e `config.lua` aponta para ele

### P: Como faço para o NPC andar?
**R:** Na tag `<npc>`, adicione: `walkinterval="2000"` (anda a cada 2 segundos)

---

**🗺️ AGORA VOCÊ SABE ONDE ESTÃO E COMO VER TODOS OS RECURSOS VISUAIS!**

**Baixe as ferramentas e comece a criar!** 🎨🚀
