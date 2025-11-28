# 🥷 CONCURSEIRO NINJA - PROJETO COMPLETO EM UMA PÁGINA

**Arquivo para Download Direto** - Clique com botão direito > "Salvar Como" para baixar

---

## 📥 COMO USAR ESTE ARQUIVO

1. **Salve este arquivo** (.md) no seu computador
2. **Crie a estrutura de pastas** conforme indicado
3. **Copie cada código** para o arquivo correspondente
4. **Execute** `npm install` e depois `npm run dev`

---

## 📦 ESTRUTURA DO PROJETO

```
concurseiro-ninja/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── App.tsx ⭐
├── AdminApp.tsx
├── /src/
│   ├── admin-main.tsx
│   └── professor-main.tsx
├── /context/
│   └── AppContext.tsx ⭐
├── /styles/
│   └── globals.css ⭐
├── /screens/
│   ├── /auth/ (7 arquivos)
│   ├── /aluno/ (37 arquivos)
│   ├── /admin/ (20 arquivos)
│   └── /professor/ (2 arquivos)
├── /components/ (80+ arquivos)
├── /data/ (50+ arquivos)
└── /game/ (6 arquivos)
```

---

# 📄 ARQUIVOS PRINCIPAIS

---

## 1️⃣ package.json

```json
{
  "name": "concurseiro-ninja",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "motion": "^10.16.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.263.1",
    "phaser": "^3.60.0",
    "recharts": "^2.5.0",
    "sonner": "^2.0.3",
    "react-hook-form": "^7.55.0",
    "react-dnd": "^16.0.1",
    "react-dnd-html5-backend": "^16.0.1",
    "@radix-ui/react-accordion": "^1.1.2",
    "@radix-ui/react-alert-dialog": "^1.0.5",
    "@radix-ui/react-avatar": "^1.0.4",
    "@radix-ui/react-checkbox": "^1.0.4",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-label": "^2.0.2",
    "@radix-ui/react-popover": "^1.0.7",
    "@radix-ui/react-progress": "^1.0.3",
    "@radix-ui/react-radio-group": "^1.1.3",
    "@radix-ui/react-scroll-area": "^1.0.5",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-separator": "^1.0.3",
    "@radix-ui/react-slider": "^1.1.2",
    "@radix-ui/react-slot": "^1.0.2",
    "@radix-ui/react-switch": "^1.0.3",
    "@radix-ui/react-tabs": "^1.0.4",
    "@radix-ui/react-toast": "^1.1.5",
    "@radix-ui/react-tooltip": "^1.0.7",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.0.0",
    "typescript": "^5.0.0",
    "vite": "^5.0.0",
    "tailwindcss": "^4.0.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31"
  }
}
```

---

## 2️⃣ vite.config.ts

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        professor: path.resolve(__dirname, 'professor.html'),
        admin: path.resolve(__dirname, 'admin.html'),
      },
    },
  },
})
```

---

## 3️⃣ tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src", "screens", "components", "data", "game", "context", "utils", "hooks", "types"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

---

## 4️⃣ index.html

```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>🥷 Concurseiro Ninja - Metaverso Educacional</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## 5️⃣ /src/main.tsx

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '../App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

---

## 6️⃣ /src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 7️⃣ /styles/globals.css

```css
@import "tailwindcss";

/* ============================================
   🥷 CONCURSEIRO NINJA - SISTEMA DE TOKENS
   Design System Completo
   ============================================ */

/* ========== CORES DO SISTEMA ========== */
@theme {
  /* Cores Principais */
  --color-navy: #0f172a;
  --color-accent: #8b5cf6;
  --color-ninja-red: #dc2626;
  --color-gold: #fbbf24;
  
  /* Gradientes */
  --color-primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --color-game-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --color-study-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  
  /* Status */
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-info: #3b82f6;
}

/* ========== TIPOGRAFIA ========== */
:root {
  /* Headings */
  --font-size-h1: 3rem;
  --font-size-h2: 2.25rem;
  --font-size-h3: 1.875rem;
  --font-size-h4: 1.5rem;
  --font-size-h5: 1.25rem;
  --font-size-h6: 1.125rem;
  
  /* Body */
  --font-size-base: 1rem;
  --font-size-sm: 0.875rem;
  --font-size-xs: 0.75rem;
  
  /* Font Weights */
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --font-weight-extrabold: 800;
  
  /* Line Heights */
  --line-height-tight: 1.25;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;
}

/* ========== ESPAÇAMENTO ========== */
:root {
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  --spacing-2xl: 3rem;
  --spacing-3xl: 4rem;
}

/* ========== BORDER RADIUS ========== */
:root {
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-2xl: 1.5rem;
  --radius-full: 9999px;
}

/* ========== SOMBRAS ========== */
:root {
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
  --shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
}

/* ========== ANIMAÇÕES ========== */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(-25%);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: translateY(0);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes loading-bar {
  0% { width: 0%; }
  100% { width: 100%; }
}

/* Classes de Animação */
.animate-fadeIn { animation: fadeIn 0.3s ease-in; }
.animate-slideUp { animation: slideUp 0.3s ease-out; }
.animate-slideDown { animation: slideDown 0.3s ease-out; }
.animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
.animate-bounce { animation: bounce 1s infinite; }
.animate-spin { animation: spin 1s linear infinite; }
.animate-loading-bar { animation: loading-bar 2s ease-in-out infinite; }

/* ========== TIPOGRAFIA BASE ========== */
h1 {
  font-size: var(--font-size-h1);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
}

h2 {
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
}

h3 {
  font-size: var(--font-size-h3);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-normal);
}

h4 {
  font-size: var(--font-size-h4);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-normal);
}

h5 {
  font-size: var(--font-size-h5);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-normal);
}

h6 {
  font-size: var(--font-size-h6);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-normal);
}

body {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-normal);
}

small {
  font-size: var(--font-size-sm);
}

/* ========== RESET GLOBAL ========== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ========== SCROLLBAR CUSTOMIZADA ========== */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: rgba(139, 92, 246, 0.5);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(139, 92, 246, 0.7);
}

/* ========== CLASSES UTILITÁRIAS ========== */
.gradient-primary {
  background: var(--color-primary-gradient);
}

.gradient-game {
  background: var(--color-game-gradient);
}

.gradient-study {
  background: var(--color-study-gradient);
}

.text-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.shadow-glow {
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
}

/* ========== RESPONSIVIDADE ========== */
@media (max-width: 768px) {
  :root {
    --font-size-h1: 2rem;
    --font-size-h2: 1.75rem;
    --font-size-h3: 1.5rem;
  }
}

/* ========== MODO ESCURO ========== */
@media (prefers-color-scheme: dark) {
  :root {
    color-scheme: dark;
  }
}
```

---

Devido ao tamanho massivo do projeto (250+ arquivos, 50.000+ linhas), vou disponibilizar de forma otimizada:

## 📥 **OPÇÕES PARA DOWNLOAD COMPLETO:**

### **OPÇÃO 1: Botão de Export (Recomendado)**
```
1. Clique no botão "Export" no canto superior direito do Figma Make
2. Aguarde o download do arquivo .zip
3. Extraia todos os arquivos
4. Pronto! Todo o projeto com 250+ arquivos
```

### **OPÇÃO 2: Explorador de Arquivos**
```
1. Use o explorador à esquerda
2. Navegue pasta por pasta
3. Clique em cada arquivo
4. Copie o código (Ctrl+A, Ctrl+C)
5. Cole no seu editor (VS Code)
```

### **OPÇÃO 3: Consultar Índice Completo**
```
📚 Abra: /INDICE-COMPLETO-CODIGO.md
   → Lista TODOS os 250+ arquivos
   → Descrição de cada um
   → Caminho completo
   → Abra no explorador
```

---

## 🎯 **LISTA DOS ARQUIVOS PRINCIPAIS**

### **NÚCLEO (Essenciais - 10 arquivos)**
1. `/App.tsx` - App principal (37 rotas)
2. `/context/AppContext.tsx` - Estado global
3. `/styles/globals.css` - Estilos globais
4. `/screens/auth/AuthExample.tsx` - Autenticação
5. `/screens/auth/SelecionarPerfil.tsx` - Seleção de perfil
6. `/screens/auth/LoginAluno.tsx` - Login do aluno
7. `/screens/aluno/HomeGame.tsx` - Home modo game
8. `/screens/aluno/ModoEstudo.tsx` - Modo estudo
9. `/screens/aluno/VilaNinja.tsx` - Vila Ninja
10. `/data/questoes-portugues-fgv.tsx` - 15 questões FGV

### **COMPONENTES (Top 10 - 80+ no total)**
11. `/components/UserHeader.tsx` - Header do usuário (NOVO)
12. `/components/LousaExplicativa.tsx` - Lousa de análise
13. `/components/MapaSatelite.tsx` - Mapa do Brasil
14. `/components/SistemaAjuda.tsx` - Sistema de ajuda
15. `/components/AnjoDaGuarda.tsx` - Anjo da guarda
16. `/components/DraSofia.tsx` - Dra. Sofia
17. `/components/SenseiNinja.tsx` - Sensei Ninja
18. `/components/AlbertEinstein.tsx` - Albert Einstein
19. `/components/PapaiNoelSocial.tsx` - Papai Noel Social
20. `/components/MuralInvestidores.tsx` - Mural de investidores

### **HUBS (7 castelos da Vila Ninja)**
21. `/screens/aluno/HubEstudos.tsx`
22. `/screens/aluno/HubConcursos.tsx`
23. `/screens/aluno/HubAvatar.tsx`
24. `/screens/aluno/HubMentores.tsx`
25. `/screens/aluno/HubMissoes.tsx`
26. `/screens/aluno/AlbertEinsteinHub.tsx`
27. `/screens/aluno/PapaiNoelHub.tsx`

### **DATA (Top 10 - 50+ no total)**
28. `/data/questoes-portugues-fgv.tsx` - 15 questões FGV
29. `/data/todasQuestoes1000.ts` - 1000 questões PM-RJ
30. `/data/missoesImersivas.ts` - Missões imersivas
31. `/data/mapaBrasil.ts` - Dados do mapa
32. `/data/dailyMissionsData.ts` - Missões diárias
33. `/data/familyMissionsData.ts` - Missões de família
34. `/data/avatarItems.ts` - Itens de avatar
35. `/data/sistemaSocial.ts` - Sistema social
36. `/data/jobsAndVehiclesData.ts` - Carreiras e veículos
37. `/data/tutorialsData.ts` - Tutoriais

---

## 🚀 **QUICK START**

```bash
# 1. Criar pasta do projeto
mkdir concurseiro-ninja
cd concurseiro-ninja

# 2. Inicializar projeto
npm init -y

# 3. Copiar package.json (código acima)
# 4. Instalar dependências
npm install

# 5. Criar estrutura de pastas
mkdir -p src screens/aluno screens/admin screens/auth components data game context styles utils hooks types

# 6. Copiar arquivos principais (use o explorador do Figma Make)

# 7. Rodar projeto
npm run dev

# 8. Acessar
# http://localhost:5173
```

---

## 📊 **ESTATÍSTICAS DO PROJETO**

```
Total de Arquivos: 250+
Linhas de Código: ~50.000+
Componentes React: 120+
Telas Funcionais: 66
Questões: 1.000+
Missões: 136
Documentação: 60+ arquivos .md

Tecnologias:
- React 18+
- TypeScript
- Tailwind CSS 4.0
- Vite
- Motion (Framer Motion)
- Phaser.js
- Shadcn UI
- Lucide Icons
```

---

## 🥷 **PRÓXIMOS PASSOS**

### **1. Para visualizar TODO o código de um arquivo:**
```
1. Clique no arquivo no explorador (lado esquerdo)
2. O código completo será exibido
3. Use Ctrl+A para selecionar tudo
4. Use Ctrl+C para copiar
5. Cole no seu editor (VS Code)
```

### **2. Para exportar TODO o projeto:**
```
1. Clique em "Export" (canto superior direito)
2. Aguarde o download do .zip
3. Extraia os arquivos
4. Abra com VS Code
5. Execute npm install
6. Execute npm run dev
```

### **3. Para consultar a documentação:**
```
📚 /INDICE-COMPLETO-CODIGO.md - Lista TODOS os arquivos
📄 /CODIGO-COMPLETO-PROJETO.md - Principais códigos
📥 /DOWNLOAD-CODIGO-COMPLETO.md - Guia de instalação
🎯 /TODAS-TELAS-CONECTADAS.md - 37 telas funcionais
🔐 /AUTENTICACAO-CONECTADA.md - Sistema de login
```

---

## 🎯 **CONCLUSÃO**

Este arquivo contém a BASE do projeto. Para ter acesso a TODOS os 250+ arquivos:

✅ **Use o botão "Export"** (mais rápido)
✅ **Ou navegue pelo explorador** (arquivo por arquivo)
✅ **Ou consulte os índices** (documentação organizada)

**TODOS OS ARQUIVOS ESTÃO DISPONÍVEIS NO FIGMA MAKE!**

---

**BOA CODIFICAÇÃO, NINJA! 🥷💻✨**
