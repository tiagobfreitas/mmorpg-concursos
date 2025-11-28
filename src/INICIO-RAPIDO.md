# ⚡ INÍCIO RÁPIDO - 5 MINUTOS

## 🚀 Setup em 3 Comandos

```bash
# 1. Instalar dependências
npm install
cd server && npm install && cd ..

# 2. Configurar ambiente
cp .env.example .env

# 3. Validar setup
npm run validate
```

---

## ▶️ Rodar o Projeto

### Terminal 1 - Servidor
```bash
cd server
npm run dev
```

Aguarde ver:
```
🎮 Servidor Colyseus rodando na porta 2567
```

### Terminal 2 - Cliente
```bash
npm run dev
```

Aguarde ver:
```
VITE ready in 500 ms
Local: http://localhost:5173
```

---

## 🎯 Testar

1. Abra: `http://localhost:5173`
2. Faça login como aluno
3. Clique em "Mundo RPG" (você precisa adicionar o botão - veja abaixo)

---

## 🔌 Integrar ao AppContent

Edite `/AppContent.tsx`:

```typescript
// PASSO 1: Import (linha ~20)
const GameWorldScreen = lazy(() => import('./screens/aluno/GameWorldScreen'));

// PASSO 2: Adicionar à lista (linha ~150)
const validScreens = [
  'home',
  // ... outras screens
  'game-world'  // ← ADICIONE ESTA LINHA
];

// PASSO 3: Renderizar (linha ~400, antes do último </Suspense>)
{currentScreen === 'game-world' && (
  <GameWorldScreen navigate={navigate} />
)}
```

---

## 🎮 Adicionar Botão de Acesso

Em qualquer tela (ex: `/screens/aluno/HomeGame.tsx`):

```tsx
<button
  onClick={() => navigate('game-world')}
  className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white px-8 py-4 rounded-2xl font-bold"
>
  🎮 Entrar no Mundo RPG
</button>
```

---

## ✅ Checklist Rápido

- [ ] `npm install` rodou sem erros
- [ ] `.env` existe e está configurado
- [ ] Servidor iniciou (porta 2567)
- [ ] Cliente iniciou (porta 5173)
- [ ] Navegador abre sem erros
- [ ] GameWorldScreen integrado ao AppContent
- [ ] Botão "Mundo RPG" adicionado

---

## 🐛 Problemas?

### Erro: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Erro: "Port already in use"
```bash
# Mude a porta no .env
PORT=2568
```

### Erro: "Connection failed"
```bash
# Verifique se o servidor está rodando
curl http://localhost:2567/health
```

---

## 📚 Próximos Passos

1. ✅ **Adicione assets gráficos** em `/public/assets/`
2. ✅ **Customize NPCs** em `/data/npcs-educacionais.ts`
3. ✅ **Adicione quests** em `/data/quests-educacionais.ts`
4. ✅ **Teste multiplayer** com `npm run test:multiplayer`

---

## 🎉 Pronto!

Seu MMORPG educacional está rodando!

**Leia mais:**
- `INTEGRACAO-COMPLETA-MMORPG.md` - Guia completo
- `GUIA-INTEGRACAO-MMORPG.md` - Detalhes técnicos
- `ARQUITETURA-VISUAL.md` - Como funciona

**Precisa de ajuda?** Veja `CHECKLIST-IMPLEMENTACAO.md`
