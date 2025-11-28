# 🏰 Experiência do Castelo - Guia Completo

## 🎬 Como Testar a Experiência Completa

### 1️⃣ **Fluxo Completo (Primeira Vez)**

```
ONBOARDING → LOGIN/CADASTRO → 🏰 CASTELO → HOME → HALL PRINCIPAL
```

#### Passo a Passo:
1. **Abra o aplicativo** (primeira vez)
2. Veja os **3 slides de onboarding**
3. Clique em **"Criar Conta"**
4. Preencha:
   - Nome: "João Ninja"
   - **Escolha o avatar:** 🧑 Menino ou 👧 Menina
   - Email: joao@ninja.com
   - Senha: 12345678
5. Clique em **"Criar Conta e Entrar 🏰"**
6. **🎬 ANIMAÇÃO DO CASTELO COMEÇA!**
   - Castelo aparece (estrelas piscando)
   - Avatar (seu gênero) anda até a porta
   - Bate 3x: TOC! TOC! TOC!
   - Porta abre com luz dourada ✨
   - Avatar entra
   - Fade to white
   - "Entrando na Academia... 🥷"
7. **HOME CARREGA!**
8. Veja o card **"🏰 Hall da Academia Ninja"** (com badge NOVO!)
9. Clique para entrar no **Hall Principal**

---

## 🏰 Detalhes da Animação do Castelo

### Timeline da Animação (7.5 segundos):
```
0.0s  → Castelo aparece com fade in
0.5s  → Título "Academia Ninja" aparece
1.0s  → Texto "Bem-vindo, [Nome]!" aparece
2.0s  → Avatar chega na porta
2.5s  → Primeira batida: TOC! 🚪
3.0s  → Segunda batida: TOC! 🚪
3.5s  → Terceira batida: TOC! 🚪
4.0s  → Porta começa a abrir (luz dourada)
4.0s  → 30 partículas mágicas explodem ✨
5.0s  → Avatar entra (diminui e sobe)
6.5s  → Fade to white completo
7.0s  → "Entrando na Academia..." + ninja girando 🥷
7.5s  → Transição para Home
```

### Elementos Visuais:
- ✅ **Background:** Castelo mágico (Unsplash)
- ✅ **Estrelas:** 50 estrelas piscantes no fundo
- ✅ **Porta:** Madeira com detalhes decorativos
- ✅ **Avatar:** SVG customizado (menino/menina)
- ✅ **Partículas:** 30 partículas douradas
- ✅ **Luz:** Gradiente amarelo/branco na porta aberta

---

## 🏛️ Hall Principal - Guia de Uso

### Funcionalidades Disponíveis:

#### 1. **Portas Interativas** 🚪
- Passe o mouse para ver efeito de brilho
- Clique para entrar na sala
- Portas disponíveis:
  - 📚 **Biblioteca** → Editais & Matérias
  - 🎮 **Sala de Jogos** → Avatar & Loja
  - 💬 **Sala Social** → Chat & Ranking
  - 🏆 **Hall da Fama** → TOP 100
  - 🏠 **Minha Casa** → 🔒 Bloqueado (em breve)

#### 2. **NPCs** 🥋😺
- **Sensei Ninja:**
  - Posição: Canto inferior esquerdo
  - Função: Dá dicas e missões
  - Clique para conversar
  
- **NinjaCat:**
  - Posição: Canto inferior direito
  - Função: Missões diárias
  - Clique para ver missões

#### 3. **Alunos Online** 👥
- 5 alunos sempre online (mockado)
- Passe o mouse para ver:
  - Nome do aluno
  - Nível
- Clique para ver perfil (futuro)

#### 4. **Mini Mapa** 🗺️
- Clique no botão "Mapa" (canto superior direito)
- Mostra todas as salas da academia
- Indica quais estão bloqueadas

#### 5. **Contador de Online** 📊
- Canto superior esquerdo
- Mostra quantos alunos estão online
- Atualiza em tempo real (futuro)

---

## 🎨 Customização do Avatar

### Gêneros Disponíveis:
#### 🧑 **Menino:**
- Cabelo: Espetado preto
- Roupa: Uniforme azul
- Mochila: Vermelha

#### 👧 **Menina:**
- Cabelo: Longo com rabo de cavalo + laço rosa
- Roupa: Uniforme roxo
- Mochila: Vermelha

### Elementos Comuns:
- ✅ Faixa ninja (headband) vermelha
- ✅ Símbolo japonês: 忍 (shinobi)
- ✅ Mochila balançando
- ✅ Rosto sorridente
- ✅ Bochechas rosadas

---

## 🛠️ Para Desenvolvedores

### Componentes Principais:

#### 1. **CastleEntrance.tsx**
```tsx
<CastleEntrance
  gender="male" | "female"
  userName="João Ninja"
  onEnterComplete={() => navigate('home')}
/>
```

**Props:**
- `gender`: Gênero do avatar
- `userName`: Nome exibido na mensagem de boas-vindas
- `onEnterComplete`: Callback quando animação termina

**Estados:**
- `walking` → Avatar andando
- `knocking` → Batendo na porta
- `doorOpening` → Porta abrindo
- `entering` → Avatar entrando
- `complete` → Transição final

#### 2. **AvatarWithBackpack.tsx**
```tsx
<AvatarWithBackpack
  gender="male" | "female"
  size={120}
  animate={true}
/>
```

**Props:**
- `gender`: Define aparência do avatar
- `size`: Tamanho em pixels (padrão: 120)
- `animate`: Ativa animação de pulo

#### 3. **HallPrincipal.tsx**
```tsx
<HallPrincipal
  navigate={(screen) => {}}
  userName="João Ninja"
/>
```

**Props:**
- `navigate`: Função de navegação
- `userName`: Nome exibido no header

#### 4. **DoorPortal.tsx**
```tsx
<DoorPortal
  title="Biblioteca"
  icon="📚"
  description="Editais & Matérias"
  position={{ x: 10, y: 15 }}
  onClick={() => navigate('home')}
  locked={false}
  badge="3"
/>
```

**Props:**
- `title`: Nome da sala
- `icon`: Emoji da porta
- `description`: Descrição curta
- `position`: Posição no hall (% da tela)
- `onClick`: Ação ao clicar
- `locked`: Porta bloqueada?
- `badge`: Notificação (opcional)

#### 5. **NPCCharacter.tsx**
```tsx
<NPCCharacter
  name="Sensei Ninja"
  type="sensei" | "ninjacat"
  position={{ x: 20, y: 55 }}
  message="Clique para conversar"
  onClick={() => handleNPCClick('sensei')}
/>
```

#### 6. **OnlineAvatar.tsx**
```tsx
<OnlineAvatar
  name="Ana Silva"
  gender="female"
  position={{ x: 15, y: 45 }}
  level={12}
  onClick={() => handleAvatarClick(student)}
/>
```

---

## 🎯 Sistema de Navegação

### Fluxo de Telas:

```
App.tsx
  └─ AlunoApp.tsx
      ├─ Onboarding
      ├─ Login (com CastleEntrance)
      ├─ Home
      │   └─ [Card Hall Principal]
      ├─ HallPrincipal ← NOVO!
      │   ├─ Porta → Biblioteca → Home
      │   ├─ Porta → Sala de Jogos → PersonalizarAvatar
      │   ├─ Porta → Sala Social → Comunidade
      │   ├─ Porta → Hall da Fama → Comunidade
      │   └─ Porta → Minha Casa (bloqueado)
      ├─ Edital
      ├─ GradeMaterias
      ├─ Questoes
      └─ [outras telas...]
```

### Adicionar Nova Tela:

1. Criar componente em `/screens/aluno/MinhaNovaScreen.tsx`
2. Importar no `AlunoApp.tsx`:
```tsx
import MinhaNovaScreen from '../screens/aluno/MinhaNovaScreen';
```
3. Adicionar no switch:
```tsx
case 'minha-nova-screen':
  return <MinhaNovaScreen navigate={navigate} />;
```
4. Navegar de qualquer lugar:
```tsx
navigate('minha-nova-screen')
```

---

## 🎨 Animações Disponíveis

### CSS Classes (globals.css):
- `animate-bounce-in` - Entrada com bounce
- `animate-slide-up` - Deslizar de baixo para cima
- `animate-shimmer` - Brilho animado
- `animate-fade-in` - Fade in suave
- `animate-bounce-slow` - Pulo lento infinito

### Motion/React:
```tsx
import { motion } from 'motion/react';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Conteúdo
</motion.div>
```

---

## 🔊 Sistema de Sons (useSounds.ts)

### Hook Disponível:
```tsx
import { useSounds } from '../hooks/useSounds';

function MyComponent() {
  const { 
    playKnockSound,
    playDoorOpenSound,
    playCorrectSound,
    playWrongSound,
    playCoinSound 
  } = useSounds();

  return (
    <button onClick={playKnockSound}>
      Bater na porta
    </button>
  );
}
```

### Sons Disponíveis:
- `playKnockSound()` - Batida na porta
- `playDoorOpenSound()` - Porta abrindo
- `playCorrectSound()` - Resposta correta
- `playWrongSound()` - Resposta errada
- `playCoinSound()` - Coletar moedas
- `playLevelUpSound()` - Subir de nível
- `playNotificationSound()` - Notificação
- `playButtonClickSound()` - Clique em botão

**Nota:** Por enquanto apenas console.log. Para adicionar sons reais, coloque arquivos MP3 em `/public/sounds/` e descomente o código no hook.

---

## 📱 Responsividade

### Breakpoints:
- **Mobile:** 390px - 767px
- **Tablet:** 768px - 1439px
- **Desktop:** 1440px+

### Exemplo de uso:
```tsx
<div className="
  text-sm         /* mobile */
  md:text-base    /* tablet */
  lg:text-lg      /* desktop */
">
  Texto responsivo
</div>
```

---

## 🐛 Troubleshooting

### Avatar não aparece no castelo:
- Verifique se o `gender` foi salvo no cadastro
- Verifique se o `userName` foi passado corretamente

### Animação do castelo pula etapas:
- Verifique os `setTimeout` em `CastleEntrance.tsx`
- Todos os timers devem estar em sequência

### Portas do Hall não clicam:
- Verifique se a função `onClick` foi passada
- Verifique se a porta não está `locked={true}`

### NPCs não aparecem:
- Verifique as posições `{ x, y }` (devem estar entre 0-100)
- Verifique o z-index (NPCs = z-20)

---

## 🚀 Próximos Passos

### Imediato:
- [ ] Adicionar sons reais (MP3)
- [ ] Persistir gênero no localStorage
- [ ] Adicionar mais variações de avatar

### Curto Prazo (FASE 3):
- [ ] Criar salas de estudo em grupo
- [ ] Integração com Discord
- [ ] Chat em tempo real
- [ ] Questões síncronas

### Médio Prazo (FASE 4):
- [ ] Sistema de construção de casas
- [ ] Editor de casa drag-and-drop
- [ ] Visitas entre casas
- [ ] Loja de móveis

### Longo Prazo (FASE 5):
- [ ] Mundo aberto navegável
- [ ] Multiplayer real-time
- [ ] Sistema de clãs
- [ ] Pet system

---

## 📚 Recursos Adicionais

### Documentação:
- `IMPLEMENTATION_ROADMAP.md` - Roadmap completo
- `README.md` - Documentação principal
- Este arquivo - Guia da experiência do castelo

### Componentes Relacionados:
- `/components/CastleEntrance.tsx`
- `/components/AvatarWithBackpack.tsx`
- `/components/HallPrincipal.tsx`
- `/components/DoorPortal.tsx`
- `/components/NPCCharacter.tsx`
- `/components/OnlineAvatar.tsx`

### Hooks:
- `/hooks/useSounds.ts`

### Context:
- `/context/AppContext.tsx` (estado global)

---

## 💡 Dicas de UX

### Para maximizar o "WOW":
1. ✅ Sempre mostre a animação completa (não pule)
2. ✅ Use sons para feedback tátil
3. ✅ Adicione partículas em momentos épicos
4. ✅ Faça os NPCs reagirem ao clique
5. ✅ Mostre outros alunos online (senso de comunidade)
6. ✅ Use badges "NOVO!" para features recentes
7. ✅ Anime tudo que for interativo (hover, click)
8. ✅ Use gradientes e brilhos para destacar

---

**🎉 Agora você está pronto para explorar (e expandir) o Concurseiro Ninja!**

**📅 Criado em: 23/11/2024**
**👨‍💻 Desenvolvido com:** React + TypeScript + Tailwind + Motion
**🏰 Versão Atual:** 2.0 (Hall Principal implementado)
