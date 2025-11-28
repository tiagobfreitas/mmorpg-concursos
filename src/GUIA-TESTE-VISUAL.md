# 🎮 GUIA DE TESTE VISUAL

Teste o jogo passo a passo e veja tudo funcionando!

---

## 🚀 TESTE 1: SERVIDOR ESTÁ FUNCIONANDO?

### Passo 1: Iniciar Servidor
```bash
cd server
npm run dev
```

### Passo 2: Verificar Health
Abra no navegador: `http://localhost:2567/health`

**Esperado:**
```json
{
  "status": "online",
  "rooms": 0,
  "timestamp": "2024-11-28T..."
}
```

✅ **SE VER ISSO:** Servidor funcionando!  
❌ **SE NÃO VER:** Verifique erros no terminal

### Passo 3: Verificar Stats
Abra no navegador: `http://localhost:2567/api/stats`

**Esperado:**
```json
{
  "totalPlayers": 0,
  "roomsActive": 0,
  "rooms": []
}
```

---

## ⚛️ TESTE 2: CLIENTE ESTÁ FUNCIONANDO?

### Passo 1: Iniciar Cliente
```bash
# Em novo terminal, na raiz do projeto
npm run dev
```

### Passo 2: Abrir Navegador
Abra: `http://localhost:5173`

**Esperado:**
- ✅ Página carrega sem erros
- ✅ Console não mostra erros (F12)
- ✅ Interface aparece normalmente

### Passo 3: Fazer Login
- Faça login como aluno
- Entre na plataforma

---

## 🎮 TESTE 3: INTEGRAR BOTÃO DO JOGO

### Onde Adicionar o Botão?

Edite um arquivo de tela, por exemplo:  
`/screens/aluno/HomeGame.tsx` (se existir)  
ou  
`/screens/aluno/Home.tsx` (tela principal do aluno)

### Código do Botão

```tsx
<button
  onClick={() => navigate('game-world')}
  className="relative overflow-hidden group bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
>
  <div className="flex items-center gap-4">
    <span className="text-4xl">🎮</span>
    <div className="text-left">
      <div className="text-xl">Mundo RPG</div>
      <div className="text-xs text-white/80">Multiplayer Online</div>
    </div>
  </div>
  
  {/* Efeito de brilho */}
  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 group-hover:translate-x-full transition-transform duration-700" />
</button>
```

### Testar
1. Salve o arquivo
2. Volte ao navegador (hot reload automático)
3. Clique no botão "Mundo RPG"

**Esperado:**
- ❌ Erro: "Screen 'game-world' not found"

**Motivo:** Precisa integrar ao AppContent (próximo teste)

---

## 🔗 TESTE 4: INTEGRAR AO APPCONTENT

### Passo 1: Editar AppContent.tsx

**Arquivo:** `/AppContent.tsx`

**Adicione no topo (linha ~20):**
```typescript
const GameWorldScreen = lazy(() => import('./screens/aluno/GameWorldScreen'));
```

**Adicione na lista de screens válidas (linha ~150):**
```typescript
const validScreens = [
  'home',
  'perfil',
  // ... outras screens
  'game-world'  // ← ADICIONE ESTA LINHA
];
```

**Adicione renderização (linha ~400, antes do último `</Suspense>`):**
```typescript
{/* Game World - MMORPG */}
{currentScreen === 'game-world' && (
  <GameWorldScreen navigate={navigate} />
)}
```

### Passo 2: Salvar e Testar

1. Salve `AppContent.tsx`
2. Clique no botão "Mundo RPG" novamente

**Esperado:**
- ✅ Tela de loading aparece
- ✅ Conecta ao servidor
- ✅ Mundo do jogo carrega

**Possível Erro:**
```
WebSocket connection failed
```

**Solução:** Verifique se o servidor está rodando (`http://localhost:2567/health`)

---

## 👥 TESTE 5: MULTIPLAYER

### Passo 1: Abrir 2 Abas

1. **Aba 1:** `http://localhost:5173`
   - Login como "João"
   - Entre no Mundo RPG

2. **Aba 2:** `http://localhost:5173` (nova aba)
   - Login como "Maria"  
   - Entre no Mundo RPG

### Passo 2: Testar Sincronização

**Na Aba 1 (João):**
- Mova o personagem com as setas ⬆️⬇️⬅️➡️

**Na Aba 2 (Maria):**
- ✅ Deve ver o personagem de João se movendo!

**Na Aba 2 (Maria):**
- Mova o personagem

**Na Aba 1 (João):**
- ✅ Deve ver o personagem de Maria se movendo!

### Passo 3: Testar Chat

**Na Aba 1 (João):**
1. Pressione ENTER
2. Digite: "Olá Maria!"
3. Pressione ENTER

**Na Aba 2 (Maria):**
- ✅ Deve ver a mensagem de João no chat!

---

## 🤖 TESTE 6: NPCs

### Passo 1: Encontrar NPC

No jogo, ande até encontrar um NPC.

**Posições dos NPCs:**
- Dra. Sofia (👩‍🏫): x=500, y=400
- Einstein (👨‍🔬): x=700, y=300
- Sensei Ninja (🥷): x=600, y=500

### Passo 2: Interagir

1. Aproxime-se do NPC (< 80 pixels)
2. Nome do NPC deve mudar de cor
3. Aparece texto: `[E] Falar`
4. Pressione **E**

**Esperado:**
- ✅ Diálogo do NPC abre
- ✅ Texto do diálogo aparece
- ✅ Botões de escolha aparecem

### Passo 3: Ver Quest

1. No diálogo, clique "Ver Missão"

**Esperado:**
- ✅ Tela de detalhes da quest
- ✅ Objetivos listados
- ✅ Recompensas mostradas

### Passo 4: Aceitar Quest

1. Clique "Aceitar Missão"

**Esperado:**
- ✅ Diálogo fecha
- ✅ Quest Tracker aparece no lado direito
- ✅ Progresso: 0%

---

## 📝 TESTE 7: SISTEMA DE QUESTS

### Passo 1: Iniciar Quest

(Continue do teste anterior - você aceitou uma quest)

**Esperado no Quest Tracker:**
```
📜 Mestre da Crase
Progresso: 0%
□ Acertar 10 questões sobre crase
□ Aplicar o macete "troca por AO"
□ Não errar mais de 2 questões
```

### Passo 2: Fazer Questões

*Nota: Sistema de questões está em QuestSystem.tsx*

**Para testar completamente:**
1. Interaja com NPC novamente
2. Aceite a quest (se não aceitou antes)
3. Sistema de questões deve abrir

**Esperado:**
- ✅ Tela de introdução com informações
- ✅ Botão "Começar Missão"
- ✅ Questões aparecem uma por vez
- ✅ 4 opções de resposta
- ✅ Feedback imediato (certo/errado)
- ✅ Explicação aparece após responder
- ✅ Tela de resultados ao final

---

## 💬 TESTE 8: SISTEMA DE CHAT

### Comandos para Testar

**Comando 1: Chat Normal**
```
Olá pessoal!
```

**Comando 2: /help**
```
/help
```
**Esperado:** Lista de comandos

**Comando 3: /online**
```
/online
```
**Esperado:** "X jogadores online"

**Comando 4: /emote**
```
/emote está estudando
```
**Esperado:** "*está estudando*" no chat

**Comando 5: /clear**
```
/clear
```
**Esperado:** Chat limpo

---

## 🎨 TESTE 9: HUD E INTERFACE

### Elementos que Devem Aparecer

**Canto Superior Esquerdo:**
- ✅ Avatar do jogador
- ✅ Nome do jogador
- ✅ Nível (ex: "Nível 1")
- ✅ Barra de HP (vermelha)
- ✅ Barra de XP (azul)
- ✅ Contador de moedas
- ✅ Players online

**Canto Superior Direito:**
- ✅ Botão de Mapa
- ✅ Botão de Inventário
- ✅ Botão de Config

**Canto Inferior Direito:**
- ✅ Controles (setas, E, ENTER, ESC)

**Lado Direito (se quest ativa):**
- ✅ Quest Tracker

---

## 📊 TESTE 10: PERFORMANCE

### Verificar FPS

1. Pressione **F12** no navegador
2. Aba **Performance** ou **Console**
3. Digite: `game.loop.actualFps` (se disponível)

**Esperado:**
- ✅ FPS >= 50
- ✅ Sem lag ao mover
- ✅ Outros jogadores sincronizam suavemente

### Verificar Latência

No console do servidor, você deve ver:
```
🎮 João moveu para: 450, 320
```

**Latência aceitável:** < 200ms entre movimento e resposta

---

## 🔍 TESTE 11: CONSOLE DE DEBUG

### Abrir DevTools

1. Pressione **F12**
2. Aba **Console**

### Mensagens Esperadas

**Ao conectar:**
```
✅ Conectado ao servidor! abc123def456
🎮 Jogador carregado
📚 Banco de Quests carregado: Total: 8 quests
🤖 Banco de NPCs carregado: Total: 7 NPCs
```

**Ao mover:**
```
🎮 Movimento enviado: {x: 450, y: 320, direction: "right"}
```

**Ao interagir com NPC:**
```
💬 NPC Dialog: dra-sofia
```

**Erros para Ficar de Olho:**
- ❌ `WebSocket connection failed` → Servidor não está rodando
- ❌ `Cannot read property of undefined` → Bug no código
- ❌ `404 Not Found` → Asset não encontrado

---

## ✅ CHECKLIST FINAL DE TESTES

### Servidor
- [ ] Servidor inicia sem erros
- [ ] `/health` retorna JSON
- [ ] `/api/stats` retorna JSON
- [ ] Console mostra logs de conexão

### Cliente
- [ ] Página carrega
- [ ] Login funciona
- [ ] Botão "Mundo RPG" aparece
- [ ] Clique no botão leva ao jogo

### Jogo
- [ ] Tela de loading aparece
- [ ] Conexão estabelecida
- [ ] Mundo renderiza
- [ ] Personagem aparece
- [ ] HUD aparece completo

### Controles
- [ ] Setas movem o personagem
- [ ] E interage com NPCs
- [ ] ENTER abre chat
- [ ] Chat funciona

### Multiplayer
- [ ] 2 abas conectam
- [ ] Jogadores se veem
- [ ] Movimentos sincronizam
- [ ] Chat é visto por todos

### NPCs e Quests
- [ ] NPCs aparecem no mapa
- [ ] Aproximar muda cor do nome
- [ ] E abre diálogo
- [ ] Quest pode ser aceita
- [ ] Quest Tracker aparece

### Performance
- [ ] FPS >= 50
- [ ] Sem lag perceptível
- [ ] Console sem erros críticos

---

## 🐛 PROBLEMAS COMUNS

### 1. Tela Preta
**Causa:** Assets não carregados ou Phaser não inicializou  
**Solução:** Veja console (F12) para erros

### 2. "Connection Failed"
**Causa:** Servidor não está rodando  
**Solução:** `cd server && npm run dev`

### 3. Não Vejo Outros Jogadores
**Causa:** Sincronização não funcionou  
**Solução:** Verifique que ambos estão na mesma sala

### 4. NPCs Não Aparecem
**Causa:** Assets de NPCs faltando  
**Solução:** Use emojis temporariamente (veja GUIA-EDICAO-COMPLETO.md)

### 5. Chat Não Funciona
**Causa:** Room não configurada corretamente  
**Solução:** Verifique logs do servidor

---

## 📸 SCREENSHOTS ESPERADOS

### Tela 1: Home com Botão
```
┌─────────────────────────────┐
│  CONCURSEIRO NINJA          │
│                             │
│  [🎮 Entrar no Mundo RPG]  │
│                             │
└─────────────────────────────┘
```

### Tela 2: Loading
```
┌─────────────────────────────┐
│         🎮                  │
│   Carregando Mundo...       │
│   Conectando ao servidor    │
│   ● ● ●                     │
└─────────────────────────────┘
```

### Tela 3: Jogo Rodando
```
┌─────────────────────────────┐
│ 👤 João | HP█ | XP█ | 💰100 │
│                        [📍] │
├─────────────────────────────┤
│                             │
│    👩‍🏫                       │
│  Dra.Sofia [E]              │
│                             │
│         🥷 Você             │
│                             │
└─────────────────────────────┘
│ ⬆️⬇️⬅️➡️ E ENTER ESC        │
└─────────────────────────────┘
```

### Tela 4: Diálogo NPC
```
┌─────────────────────────────┐
│                             │
│  ┌───────────────────────┐ │
│  │ 👩‍🏫 Dra. Sofia        │ │
│  │                       │ │
│  │ Olá! Vamos estudar    │ │
│  │ Português juntos?     │ │
│  │                       │ │
│  │ [Ver Missão] [Sair]   │ │
│  └───────────────────────┘ │
│                             │
└─────────────────────────────┘
```

---

## 🎉 TESTE COMPLETO!

Se você chegou até aqui e tudo funcionou:

### ✅ PARABÉNS! 

Seu MMORPG educacional está 100% funcional!

**Próximos passos:**
1. 🎨 Adicione assets gráficos
2. 📚 Crie mais quests
3. 🤖 Adicione mais NPCs
4. 🗺️ Crie novos mapas
5. 🚀 Deploy em produção

**Leia:** [GUIA-EDICAO-COMPLETO.md](GUIA-EDICAO-COMPLETO.md) para customizar tudo!

---

**🎮 Boa diversão desenvolvendo!**
