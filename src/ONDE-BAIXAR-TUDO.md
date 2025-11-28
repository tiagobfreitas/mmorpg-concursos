# 📥 ONDE BAIXAR TUDO - LISTA RÁPIDA

## 🎯 DOWNLOADS ESSENCIAIS

### 1️⃣ EDITOR DE MAPAS (OBRIGATÓRIO)

**Remere's Map Editor (RME)**
```
🔗 Link: https://github.com/hjnilsson/rme/releases
📦 Arquivo: remeres-map-editor-windows.zip (ou linux)
💾 Tamanho: ~50 MB
✅ Para: Criar e editar mapas visuais
```

---

### 2️⃣ SPRITES E GRÁFICOS (OBRIGATÓRIO)

**Opção A: Tibia 10.98 (Recomendado)**
```
🔗 Link: https://otland.net/threads/tibia-10-98-full-download.243562/
📦 Arquivos necessários:
   - Tibia.spr
   - Tibia.dat
   - items.otb
💾 Tamanho: ~200 MB
✅ Para: Ver personagens, NPCs, tiles, decorações
```

**Opção B: OpenTibia Brasil Sprites**
```
🔗 Link: https://github.com/opentibiabr/sprites
📦 Contém TUDO (10.000+ sprites)
💾 Tamanho: ~500 MB
✅ Para: Mais opções de personalização
```

---

### 3️⃣ CLIENTE DO JOGO (OBRIGATÓRIO)

**OTClient (para jogar/testar)**
```
🔗 Link: https://github.com/edubart/otclient/releases
📦 Arquivo: otclient-windows.zip
💾 Tamanho: ~100 MB
✅ Para: Entrar no servidor e ver tudo funcionando
```

---

### 4️⃣ SERVIDOR (JÁ EXPLICADO)

**The Forgotten Server**
```
🔗 Link: https://github.com/otland/forgottenserver
📦 Clonar via Git
💾 Tamanho: ~50 MB
✅ Para: Rodar o servidor do jogo
```

---

## 🚀 INSTALAÇÃO RÁPIDA (WINDOWS)

### PASSO 1: Baixe TUDO (20 minutos)

```
1. RME: https://github.com/hjnilsson/rme/releases
   ↓ Baixe: remeres-map-editor-windows.zip

2. Sprites: https://otland.net/threads/tibia-10-98-full-download.243562/
   ↓ Baixe: tibia-1098-sprites.zip

3. OTClient: https://github.com/edubart/otclient/releases
   ↓ Baixe: otclient-windows.zip

4. Servidor: (já deve ter compilado)
```

### PASSO 2: Organize as Pastas (5 minutos)

```
C:\
├── Tibia-Educacional\
│   ├── RME\                    ← Extrair remeres-map-editor aqui
│   │   ├── remeres-map-editor.exe
│   │   └── data\
│   │       ├── Tibia.spr       ← Copiar sprites aqui
│   │       ├── Tibia.dat       ← Copiar aqui
│   │       └── items.otb       ← Copiar aqui
│   │
│   ├── OTClient\               ← Extrair otclient aqui
│   │   ├── otclient.exe
│   │   └── data\
│   │
│   └── Server\                 ← Seu servidor TFS
│       ├── forgottenserver.exe
│       ├── data\
│       └── world\
│           └── world.otbm      ← Mapas vão aqui
```

### PASSO 3: Testar RME (2 minutos)

```
1. Abra: C:\Tibia-Educacional\RME\remeres-map-editor.exe

2. Menu: Edit → Preferences

3. Aba: Client Version

4. Clique: Add

5. Selecione pasta: C:\Tibia-Educacional\RME\data\

6. OK

7. Agora você pode criar mapas!
```

---

## 🗺️ CRIAR SEU PRIMEIRO MAPA (5 MINUTOS)

### 1. Novo Mapa
```
File → New
Width: 100
Height: 100
Nome: Mundo Teste
OK
```

### 2. Pintar Grama
```
1. Clique no ícone 🌿 (Ground Brush)
2. Selecione "Grass"
3. Clique e arraste no mapa (pinte 20x20)
```

### 3. Adicionar Paredes
```
1. Clique no ícone 🧱 (Wall Brush)
2. Selecione "Stone Wall"
3. Desenhe um quadrado (10x10)
```

### 4. Adicionar Decorações
```
1. Clique na aba "RAW" (embaixo)
2. Campo de busca: digite "table"
3. Arraste "wooden table" para o mapa
4. Repita com "chair" (cadeira)
```

### 5. Spawn Point
```
1. Menu: Tools → Player Start
2. Clique no centro do mapa
3. Deve aparecer um ícone verde ⭐
```

### 6. Salvar
```
File → Save As
Nome: world.otbm
Salvar em: C:\Tibia-Educacional\Server\world\
```

---

## 👥 VER NPCS E PERSONAGENS

### No RME (Editor)

```
1. Aba lateral direita: "Creatures"

2. Clique em "Add Creature"

3. Procure por:
   - "citizen" (cidadãos)
   - "monk" (monges/professores)
   - "king" (NPCs importantes)

4. Arraste para o mapa

5. Você verá o sprite visual!
```

### Buscar Sprites Específicos

```
1. Aba "RAW Palette" (embaixo)

2. Campo de busca

3. Digite:
   👤 "player" → Ver personagens jogáveis
   👥 "npc" → Ver NPCs
   🧙 "mage" → Ver magos
   👨‍🏫 "monk" → Ver professores/monges
   👑 "king" → Ver realeza
   🥷 "assassin" → Ver ninjas

4. Clique 2x para ver preview grande
```

---

## 🎮 TESTAR NO JOGO (5 MINUTOS)

### 1. Iniciar Servidor
```bash
cd C:\Tibia-Educacional\Server
forgottenserver.exe

# Aguarde ver:
# >> Server online!
```

### 2. Configurar Cliente
```
1. Abra: C:\Tibia-Educacional\OTClient\data\config.lua

2. Edite:
   ip = "127.0.0.1"
   port = 7171

3. Salve
```

### 3. Entrar no Jogo
```
1. Execute: C:\Tibia-Educacional\OTClient\otclient.exe

2. Na tela de login:
   Account: 1
   Password: 1
   (conta padrão de teste)

3. Clique: OK

4. Escolha personagem

5. Enter World

6. VOCÊ VERÁ SEU MAPA! 🎉
```

---

## 📸 GALERIA VISUAL

### O Que Você Vai Ver

**No RME (Editor):**
```
┌─────────────────────────────────┐
│  🌿🌿🌿🌿🌿🌿🌿🌿🌿🌿           │ ← Grama
│  🌿🧱🧱🧱🧱🧱🧱🧱🧱🌿           │ ← Paredes
│  🌿🧱📚🪑📖🪑📚🧱🌿           │ ← Decorações
│  🌿🧱🪑📖📖📖🪑🧱🌿           │
│  🌿🧱  👩‍🏫      🧱🌿           │ ← NPC
│  🌿🧱🧱🧱🚪🧱🧱🧱🧱🌿           │ ← Porta
│  🌿🌿🌿🌿⭐🌿🌿🌿🌿🌿           │ ← Spawn
└─────────────────────────────────┘
```

**No Jogo (Cliente):**
```
Visão isométrica 2D
Seu personagem no centro
Pode andar com setas
Pode interagir com NPCs (E)
```

---

## 🎨 CUSTOMIZAR VISUAL DOS NPCs

### Editar Aparência

**Arquivo:** `server/data/XML/npcs.xml`

```xml
<npc name="Dra. Sofia" script="dra_sofia.lua">
    <look 
        type="140"      ← MUDE: 128-160 (diferentes outfits)
        head="114"      ← MUDE: 0-132 (cor cabelo)
        body="119"      ← MUDE: 0-132 (cor roupa)
        legs="114"      ← MUDE: 0-132 (cor calças)
        feet="114"      ← MUDE: 0-132 (cor sapatos)
        addons="3"      ← MUDE: 0-3 (acessórios)
    />
</npc>
```

### IDs de Outfits Úteis

```lua
128 = Homem Cidadão
140 = Mulher Cidadã
129 = Mercador
131 = Assassino/Ninja
133 = Mago
136 = Druida
144 = Juiz/Advogado
148 = Guerreiro
```

### Testar Mudanças

```
1. Edite npcs.xml
2. Reinicie o servidor
3. Entre no jogo
4. Veja o NPC com nova aparência!
```

---

## 🔍 EXPLORAR SPRITES NO RME

### Ver TODOS os Sprites

```
1. Abra RME

2. Menu: View → Palette Window (se não estiver visível)

3. Clique na aba "RAW"

4. Role a lista para ver:
   - Tiles (chão)
   - Walls (paredes)
   - Items (itens)
   - Creatures (criaturas)
   - NPCs

5. Clique 2x em qualquer sprite para ver maior
```

### Filtrar por Categoria

```
Na busca, digite:

📦 Mobília:
- "table", "chair", "shelf", "bed"

🎓 Educacional:
- "book", "scroll", "desk", "blackboard"

🏛️ Construção:
- "wall", "door", "floor", "roof"

👥 Pessoas:
- "citizen", "monk", "mage", "knight"

🌳 Natureza:
- "tree", "flower", "grass", "water"
```

---

## 📊 COMPARAÇÃO VISUAL

### Sprite Packs Disponíveis

| Versão | Sprites | NPCs | Qualidade | Download |
|--------|---------|------|-----------|----------|
| **10.98** | 8.000+ | 50+ | Alta | ⭐ Recomendado |
| **12.x** | 12.000+ | 100+ | Muito Alta | Mais pesado |
| **7.x** | 4.000+ | 30+ | Média | Leve, retro |

---

## ✅ CHECKLIST - TUDO VISUAL

### Downloads
- [ ] RME baixado
- [ ] Sprites 10.98 baixado
- [ ] OTClient baixado
- [ ] Servidor compilado

### Setup
- [ ] RME instalado
- [ ] Sprites copiados para RME/data/
- [ ] RME reconhece sprites (Edit → Preferences)

### Primeiro Mapa
- [ ] Mapa criado (100x100)
- [ ] Grama pintada
- [ ] Paredes adicionadas
- [ ] Decorações adicionadas
- [ ] Spawn point definido
- [ ] 1 NPC adicionado
- [ ] Salvo como world.otbm

### Teste no Jogo
- [ ] Servidor iniciado
- [ ] Cliente configurado (IP/porta)
- [ ] Login funcionou
- [ ] Mapa renderizado
- [ ] Personagem visível
- [ ] NPC visível
- [ ] Movimento funciona

---

## 🆘 PROBLEMAS COMUNS

### ❌ "Sprites não aparecem no RME"
**Solução:**
```
1. Edit → Preferences
2. Client Version → Add
3. Selecione pasta com Tibia.spr
4. Reinicie RME
```

### ❌ "NPC aparece como interrogação (?)"
**Solução:**
```
Sprite pack incompleto ou versão errada.
Baixe Tibia 10.98 completo.
```

### ❌ "Não consigo ver o mapa no cliente"
**Solução:**
```
1. Verifique que world.otbm está em server/world/
2. Verifique config.lua aponta para o mapa
3. Reinicie o servidor
```

### ❌ "Cliente não conecta"
**Solução:**
```
1. Servidor está rodando?
2. IP está correto? (127.0.0.1)
3. Porta está correta? (7171)
```

---

## 🎯 RESUMO FINAL

### Para Ver Mapas:
✅ Use **Remere's Map Editor (RME)**

### Para Ver Personagens/NPCs:
✅ Baixe **Sprite Pack Tibia 10.98**
✅ Importe no **RME**
✅ Aba "RAW" → Busque sprites

### Para Testar Tudo Funcionando:
✅ Use **OTClient**
✅ Entre no **servidor**
✅ Veja **renderizado em tempo real**

---

## 📥 LINKS DIRETOS

```
🗺️ RME: https://github.com/hjnilsson/rme/releases/latest

🎨 Sprites: https://otland.net/forums/downloads/ (procure "Tibia 10.98")

🎮 Cliente: https://github.com/edubart/otclient/releases/latest

💬 Fórum: https://otland.net/ (suporte e tutoriais)

📺 YouTube: "remeres map editor tutorial" (vídeos em português)
```

---

**🗺️ AGORA VOCÊ SABE EXATAMENTE ONDE BAIXAR E VER TUDO!**

**Comece pelo RME e sprite pack!** 🎨🚀
