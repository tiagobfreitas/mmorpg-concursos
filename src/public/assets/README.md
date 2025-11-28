# 🎨 ASSETS DO MMORPG EDUCACIONAL

## 📁 Estrutura de Diretórios

```
/public/assets/
├── tilesets/          ← Tiles do mapa (chão, paredes, etc)
├── maps/              ← Mapas JSON do Tiled
├── characters/        ← Sprites dos jogadores
├── npcs/              ← Sprites dos NPCs
├── ui/                ← Ícones de interface
└── sounds/            ← Música e efeitos sonoros
```

---

## 🎯 Assets Necessários

### 1. Tilesets (32x32 pixels)
Coloque em `/tilesets/`:

- `medieval-tileset.png` - Tiles medievais
- `school-tileset.png` - Tiles de escola/biblioteca
- `outdoor-tileset.png` - Grama, árvores, água

**Formato:** PNG, 32x32 pixels por tile

### 2. Mapas (JSON do Tiled)
Coloque em `/maps/`:

- `world-map.json` - Mapa principal
- `biblioteca-map.json` - Mapa da biblioteca
- `laboratorio-map.json` - Mapa do laboratório

**Como criar:**
1. Baixe [Tiled Map Editor](https://www.mapeditor.org/)
2. Crie novo mapa (32x32 tiles, 50x40 tiles)
3. Adicione layers: Ground, Decoration, Collision
4. Exporte como JSON

### 3. Sprites de Personagens (32x48 pixels)
Coloque em `/characters/`:

- `ninja-1.png` - Sprite sheet 384x48 (12 frames)
- `ninja-2.png` - Variação 2
- `ninja-3.png` - Variação 3

**Layout do sprite sheet:**
```
Frame:  1  2  3    4  5  6    7  8  9   10 11 12
Dir:   DOWN DOWN   LEFT LEFT  RIGHT RIGHT UP UP
       idle walk   idle walk  idle  walk  idle walk
```

### 4. Sprites de NPCs (32x48 pixels)
Coloque em `/npcs/`:

- `professora.png` - Dra. Sofia
- `einstein.png` - Albert Einstein
- `sensei.png` - Sensei Ninja
- `mercador.png` - Mercador
- `pitagoras.png` - Prof. Pitágoras
- `tech.png` - Tech Guru
- `juiz.png` - Juiz Sábio

**Formato:** Pode ser sprite sheet ou estático

### 5. UI Assets (vários tamanhos)
Coloque em `/ui/`:

- `quest-icon.png` (32x32) - Ícone de missão
- `portal.png` (64x64) - Portal/teleporte
- `heart-full.png` (16x16) - Coração cheio
- `heart-empty.png` (16x16) - Coração vazio
- `coin.png` (16x16) - Moeda
- `xp-bar.png` (200x20) - Barra de XP

### 6. Sons (opcional)
Coloque em `/sounds/`:

- `bgm-world.mp3` - Música do mundo
- `bgm-battle.mp3` - Música de batalha
- `sfx-step.mp3` - Som de passo
- `sfx-interact.mp3` - Som de interação
- `sfx-levelup.mp3` - Som de level up
- `sfx-correct.mp3` - Som de acerto
- `sfx-wrong.mp3` - Som de erro

---

## 🆓 Onde Conseguir Assets Gratuitos

### Sites Recomendados

1. **OpenGameArt.org**
   - URL: https://opengameart.org
   - Filtro: 2D, Top-Down, RPG
   - Licença: Geralmente CC0 ou CC-BY

2. **itch.io**
   - URL: https://itch.io/game-assets/free
   - Busque: "top down rpg"
   - Muitos assets gratuitos de qualidade

3. **Kenney.nl**
   - URL: https://kenney.nl/assets
   - Assets vetoriais de alta qualidade
   - Tudo CC0 (domínio público)

4. **CraftPix**
   - URL: https://craftpix.net/freebies
   - Free packs semanais
   - Estilo cartoon/pixel art

### Pacotes Prontos Recomendados

**Para Começar Rápido:**

1. **Tiny 16 Basic** (OpenGameArt)
   - Tiles e personagens 16x16
   - Upscale para 32x32 no Photoshop/GIMP

2. **RPG Urban Kit** (Kenney)
   - Tiles de cidade modernos
   - Ótimo para ambiente educacional

3. **LPC Character Generator**
   - URL: http://gaurav.munjal.us/Universal-LPC-Spritesheet-Character-Generator/
   - Gere personagens customizados
   - Licença: GPL 3.0 / CC-BY-SA 3.0

---

## 🎨 Alternativa: Usar Emojis Temporariamente

Enquanto não tem sprites, use emojis:

```typescript
// Em WorldScene.ts
this.player = this.add.text(400, 300, '🥷', { fontSize: '32px' });

// NPCs
const draSofia = this.add.text(500, 400, '👩‍🏫', { fontSize: '32px' });
const einstein = this.add.text(700, 300, '👨‍🔬', { fontSize: '32px' });
```

---

## 🛠️ Ferramentas para Criar/Editar

### Sprites
- **Aseprite** ($20, melhor para pixel art)
- **GIMP** (Gratuito)
- **Photoshop** (Pago)
- **Piskel** (Online gratuito)

### Mapas
- **Tiled Map Editor** (Gratuito, essencial!)

### Sons
- **Audacity** (Gratuito, edição de áudio)
- **LMMS** (Gratuito, criação de música)
- **Freesound.org** (Biblioteca de sons CC0)

---

## 📐 Especificações Técnicas

### Sprites de Personagens
```
Tamanho: 32x48 pixels (personagem)
Sheet: 384x48 pixels (12 frames)
Formato: PNG com transparência
Frames: 12 (3 por direção)
Direções: 4 (down, left, right, up)
```

### Tiles
```
Tamanho: 32x32 pixels
Sheet: Múltiplo de 32 (ex: 320x320 = 100 tiles)
Formato: PNG
Espaçamento: 0 pixels
Margem: 0 pixels
```

### Mapas
```
Tamanho do tile: 32x32 pixels
Tamanho do mapa: 50x40 tiles (1600x1280 pixels)
Formato: JSON (Tiled)
Layers obrigatórios:
  - Ground (tiles do chão)
  - Decoration (decoração)
  - Collision (colisões)
```

---

## ✅ Checklist de Assets

### Mínimo Viável
- [ ] 1 tileset básico (chão + parede)
- [ ] 1 mapa JSON do Tiled
- [ ] 1 sprite de personagem
- [ ] 3 sprites de NPCs
- [ ] Ícone de quest
- [ ] Ícone de portal

### Completo
- [ ] 3+ tilesets (medieval, escola, outdoor)
- [ ] 4+ mapas (mundo, biblioteca, lab, arena)
- [ ] 3+ sprites de personagem
- [ ] 7 sprites de NPCs (todos)
- [ ] 10+ ícones de UI
- [ ] 5+ sons/músicas

---

## 🚨 Importante

1. **Licenças:** Sempre verifique a licença dos assets!
2. **Créditos:** Dê crédito aos autores quando necessário
3. **Formato:** Use PNG para gráficos, MP3/OGG para sons
4. **Tamanho:** Otimize imagens (use TinyPNG.com)
5. **Organização:** Mantenha a estrutura de pastas

---

## 🎯 Exemplo de Implementação

```typescript
// game/scenes/WorldScene.ts

preload() {
  // Tilesets
  this.load.image('tiles', '/assets/tilesets/medieval-tileset.png');
  
  // Mapas
  this.load.tilemapTiledJSON('world-map', '/assets/maps/world-map.json');
  
  // Personagens
  this.load.spritesheet('ninja-1', '/assets/characters/ninja-1.png', {
    frameWidth: 32,
    frameHeight: 48
  });
  
  // NPCs
  this.load.spritesheet('npc-professora', '/assets/npcs/professora.png', {
    frameWidth: 32,
    frameHeight: 48
  });
  
  // UI
  this.load.image('quest-icon', '/assets/ui/quest-icon.png');
  this.load.image('portal', '/assets/ui/portal.png');
  
  // Sons
  this.load.audio('bgm-world', '/assets/sounds/bgm-world.mp3');
  this.load.audio('sfx-step', '/assets/sounds/sfx-step.mp3');
}
```

---

## 🎨 Dica: Começe Simples!

Não precisa de assets perfeitos no início:

1. **Use emojis** para prototipar
2. **Baixe 1 pack gratuito** básico
3. **Teste a mecânica** do jogo
4. **Melhore assets** depois

O importante é o jogo funcionar primeiro! 🚀

---

**Precisa de ajuda?** Veja exemplos em:
- `/game/scenes/WorldScene.ts` (como carregar assets)
- `/GUIA-INTEGRACAO-MMORPG.md` (seção Assets)
