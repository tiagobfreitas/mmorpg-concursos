# 🎮 COMO JOGAR - METAVERSO NINJA

## ✅ **AGORA ESTÁ FUNCIONANDO!**

---

## 🎯 **O QUE VOCÊ VAI VER:**

### **Na Tela:**
```
┌─────────────────────────────────────────────────┐
│  🏙️ CIDADE NINJA EDUCACIONAL (topo)             │
├─────────────────────────────────────────────────┤
│                                                  │
│  [Mapa com áreas coloridas]                     │
│  - 📚 Área Educacional (azul)                   │
│  - 🏪 Área Comercial (verde)                    │
│  - 👮 Área de Segurança (laranja)               │
│  - 🏠 Área Residencial (rosa)                   │
│                                                  │
│  🚪 Portas (retângulos marrons)                 │
│     └─ Com anel de ouro ⭕ pulsando             │
│                                                  │
│  👤 Você (círculo azul + amarelo)               │
│     └─ Com mochila vermelha 🎒                  │
│                                                  │
│  👨‍🏫 NPCs (círculos vermelhos)                   │
│     └─ Professores pulsando                     │
│                                                  │
├─────────────────────────────────────────────────┤
│  ⭐ XP: 1250  🪙 450  🎖️ Nível: 5  📋 12/46     │
│  🗺️ Mini-mapa (canto direito)                   │
│  🎮 Instruções (abaixo)                         │
└─────────────────────────────────────────────────┘
```

---

## ⌨️ **CONTROLES:**

### **Movimentação:**
```
↑ (Seta Cima)      → Anda para CIMA
↓ (Seta Baixo)     → Anda para BAIXO
← (Seta Esquerda)  → Anda para ESQUERDA
→ (Seta Direita)   → Anda para DIREITA
```

### **Interação:**
```
ENTER   → Abre a porta (quando próximo)
ESPAÇO  → Abre a porta (alternativa)
E       → Abre a porta (fallback)
```

---

## 🎮 **PASSO A PASSO:**

### **1. Iniciar o Jogo**
✅ Você aparece como um círculo azul com cabeça amarela  
✅ Tem uma mochila vermelha nas costas 🎒  
✅ Nome "Você 🎒" aparece acima  
✅ Começa na posição (200, 300) - área residencial  

### **2. Explorar o Mapa**
✅ Use as setas ↑↓←→ para andar  
✅ A câmera segue você  
✅ O mini-mapa mostra sua posição (ponto verde)  
✅ Veja as diferentes áreas coloridas  

### **3. Encontrar uma Porta**
✅ Procure retângulos marrons no mapa  
✅ Cada porta tem um anel de ouro ⭕ no centro  
✅ O anel pulsa constantemente (chama atenção)  
✅ Placa acima mostra o nome do local  

### **4. Aproximar da Porta**
✅ Ande em direção à porta usando ↑↓←→  
✅ Quando chegar perto (< 150px):  
   - Mensagem aparece: "💫 Pressione ENTER ou ESPAÇO"  
   - Nome do local aparece  
   - Descrição aparece  

### **5. Abrir a Porta**
✅ Pressione ENTER (ou ESPAÇO ou E)  
✅ Animação automática acontece (5 segundos):  
   1. Você caminha até a porta (0.5s)  
   2. Segura o anel de ouro (0.5s)  
   3. Porta abre lentamente (1.5s)  
   4. Luz dourada aparece (0.8s)  
   5. Você entra (fica menor) (0.8s)  
   6. Fade para preto (0.5s)  

### **6. Dentro do Local**
✅ Nova tela carrega (ainda não implementado)  
✅ No futuro: missões de 50 questões  
✅ Por enquanto: volta para o mapa  

---

## 🗺️ **LOCAIS DISPONÍVEIS:**

### **Edifícios Educacionais:**
```
🏛️ Museu de História      (x: 1000, y: 300)
🗺️ Geografia              (x: 1200, y: 300)
➗ Matemática             (x: 1000, y: 500)
```

### **Encontre Mais:**
- Ande pelo mapa explorando
- Veja os NPCs professores (círculos vermelhos)
- Aproxime-se das portas para ver nomes

---

## 💡 **DICAS:**

### **Se o personagem não se move:**
1. ✅ Clique dentro da área do jogo primeiro
2. ✅ Certifique-se de usar as SETAS (não WASD)
3. ✅ Verifique se o navegador está focado

### **Se a porta não abre:**
1. ✅ Chegue BEM PERTO da porta (< 150px)
2. ✅ Aguarde a mensagem aparecer
3. ✅ Pressione ENTER (não clique)

### **Se ficou perdido:**
1. ✅ Olhe o mini-mapa (canto superior direito)
2. ✅ Ponto verde = você
3. ✅ Ande para explorar

---

## 🎨 **VISUAL ATUAL (SEM SPRITES):**

Por enquanto, estamos usando **formas geométricas** porque os sprites ainda não foram criados:

### **Personagem:**
```
    🟡 ← Cabeça (círculo amarelo)
    🔵 ← Corpo (círculo azul)
    🟥 ← Mochila (retângulo vermelho atrás)
```

### **Porta:**
```
┌────────────────┐
│  🏛️ Museu      │ ← Placa
└────────────────┘
     ▲
┌────────────────┐
│                │
│    ┌──────┐    │
│    │      │    │ ← Tábuas
│    └──────┘    │
│                │
│       ⭕       │ ← Anel de ouro
│                │
│    ┌──────┐    │
│    │      │    │
│    └──────┘    │
└────────────────┘
```

### **NPC:**
```
🔴 ← Círculo vermelho pulsando
Professor X
```

---

## 🚀 **QUANDO TIVER OS SPRITES:**

Você vai substituir as formas geométricas por:
1. **Sprite do jogador** com mochila (64x96px, 4 direções)
2. **Sprites dos NPCs** (12 professores)
3. **Texturas de partículas** (brilho dourado)
4. **Sons** (sino, porta, desbloqueio)

Para isso, descomente no arquivo `/game/scenes/MainScene.ts`:
```typescript
// Na função preload():
this.load.spritesheet('jogador-mochila', '/sprites/jogador-mochila.png', {
  frameWidth: 64,
  frameHeight: 96
});
this.load.image('particle', '/particles/spark.png');
```

---

## 🎯 **TESTE RÁPIDO:**

1. ✅ Aperte ↑ → Você sobe
2. ✅ Aperte ↓ → Você desce
3. ✅ Aperte ← → Você vai para esquerda
4. ✅ Aperte → → Você vai para direita
5. ✅ Ande até uma porta marrom
6. ✅ Veja mensagem aparecer
7. ✅ Aperte ENTER
8. ✅ Assista a animação!

---

## 📊 **INFORMAÇÕES NA TELA:**

### **Topo (HUD):**
```
⭐ XP: 1250        → Pontos de experiência
🪙 Moedas: 450     → Dinheiro virtual
🎖️ Nível: 5        → Seu nível atual
📋 Missões: 12/46  → Missões completadas
```

### **Mini-Mapa:**
```
🗺️ MAPA
┌──────────┐
│    •     │ ← Você (ponto verde)
│          │
└──────────┘
```

### **Instruções (rodapé):**
```
🎮 ↑↓←→: Mover | ENTER/ESPAÇO: Abrir porta | E: Alternativa
```

---

## 🐛 **PROBLEMAS COMUNS:**

### **"Não consigo andar"**
- Clique dentro da área do jogo
- Use as SETAS (↑↓←→)
- Não use WASD

### **"A porta não abre"**
- Chegue mais perto
- Aguarde a mensagem
- Pressione ENTER (não E)

### **"Tela preta"**
- Aguarde carregar
- Recarregue a página (F5)

### **"Personagem sumiu"**
- Pode ter saído do mapa
- Recarregue a página (F5)

---

## 🎉 **BOA DIVERSÃO!**

Explore o metaverso educacional!  
Encontre todas as 51 portas!  
Complete as missões (quando implementadas)!  
Seja um **Concurseiro Ninja**! 🥷

---

**QUALQUER DÚVIDA, LEIA A DOCUMENTAÇÃO:**
- `COMECE-AQUI.md` → Quick start
- `README-PORTAS.md` → Guia visual
- `SISTEMA-PORTAS.md` → Documentação técnica
- `CONTROLES-ATUALIZADOS.md` → Info dos controles
