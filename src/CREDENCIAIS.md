# 🔐 Credenciais de Acesso - Concurseiro Ninja

## 🛡️ Painel Administrativo

### Credenciais de Admin:
```
Email: admin@concurseiro.com
Senha: admin123
```

### Como Acessar:
1. **Via URL Direta (RECOMENDADO):**
   ```
   http://localhost:5173/admin
   ```
   - Digite a URL no navegador
   - Clique no botão **"Preencher"** (botão azul)
   - Clique em "Entrar como Admin"

2. **Via Botão na Home:**
   - Faça login na plataforma como aluno
   - Na tela Home, clique no **botão vermelho no canto inferior direito** (ícone de escudo 🛡️)
   - Selecione "Admin"
   - Clique no botão **"Preencher"** para preencher automaticamente
   - Clique em "Entrar como Admin"

---

## 👨‍🏫 Painel do Professor

### Credenciais de Professor:
```
Email: professor@concurseiro.com
Senha: prof123
```

### Como Acessar:
1. **Via URL Direta (RECOMENDADO):**
   ```
   http://localhost:5173/professor
   ```
   - Digite a URL no navegador
   - Clique no botão **"Preencher"** (botão roxo)
   - Clique em "Entrar como Professor"

2. **Via Botão na Home:**
   - Faça login na plataforma como aluno
   - Na tela Home, clique no **botão vermelho no canto inferior direito**
   - Selecione "Professor"
   - Use as credenciais acima

---

## 👨‍🎓 Painel do Aluno

### Acesso Livre:
- Qualquer email e senha funciona para testar
- Ou crie um novo cadastro diretamente

### URL:
```
http://localhost:5173/
```

---

## 🔄 Recuperar Senha

Para recuperar ou visualizar as credenciais:

### Método 1: Na Tela de Login
A tela de login do admin já exibe as credenciais de teste em um card azul destacado com:
- ✅ Botão "Preencher" - preenche automaticamente os campos
- ✅ Botão "Copiar" - copia email ou senha
- ✅ Visualização clara das credenciais

### Método 2: Neste Documento
Sempre consulte este arquivo `CREDENCIAIS.md` na raiz do projeto.

### Método 3: No Código
Verifique o arquivo `/screens/auth/AdminLogin.tsx`:
```typescript
const ADMIN_EMAIL = 'admin@concurseiro.com';
const ADMIN_PASSWORD = 'admin123';
```

---

## 📝 Notas Importantes

### ⚠️ Segurança
- Estas são credenciais de **desenvolvimento/teste**
- **NÃO use em produção**
- Em produção, implemente:
  - Autenticação real (Supabase Auth, Firebase, etc.)
  - Hash de senhas
  - 2FA (autenticação de dois fatores)
  - Rate limiting
  - Logs de acesso

### 🔧 Alterar Credenciais
Para alterar as credenciais de teste, edite:
1. `/screens/auth/AdminLogin.tsx` - linhas 22-23
2. `/screens/auth/ProfessorLogin.tsx` - credenciais do professor

### 🎯 Funcionalidades do Admin
Após login, você terá acesso a:
- ✅ Dashboard com estatísticas
- ✅ Gerenciar usuários
- ✅ Gerenciar matérias
- ✅ Gerenciar questões
- ✅ Gerenciar concursos
- ✅ Upload de vídeos
- ✅ Upload de imagens
- ✅ Gerenciar sons
- ✅ Criar simulados
- ✅ Gerenciar loja de avatares
- ✅ Configurações gerais

---

## 🚀 Dicas de Uso

### Para Desenvolvimento:
1. **Use o botão "Preencher"** na tela de login para acesso rápido
2. **Mantenha aberto** este arquivo para referência rápida
3. **Teste regularmente** o fluxo de login de todos os painéis

### Para Demonstração:
1. Mostre primeiro o **painel do aluno** (experiência completa)
2. Depois acesse o **painel admin** (controle total)
3. Por último o **painel professor** (moderação)

---

## 📱 Atalhos de Teclado (Futuro)

Planejado para implementação:
- `Ctrl + Shift + A` - Abrir login admin
- `Ctrl + Shift + P` - Abrir login professor
- `Ctrl + Shift + L` - Logout

---

## 🔗 Links Rápidos

### Desenvolvimento Local:
- **Home:** http://localhost:5173/
- **Admin:** http://localhost:5173/admin
- **Professor:** http://localhost:5173/professor

### Documentação:
- 📄 [Como Acessar Admin](./COMO_ACESSAR_ADMIN.md)
- 📄 [Credenciais](./CREDENCIAIS.md) ← Você está aqui

---

## 📞 Suporte

Se esqueceu a senha ou não consegue acessar:

1. ✅ Verifique este documento
2. ✅ Olhe o card azul na tela de login
3. ✅ Clique no botão "Preencher" na tela de login
4. ✅ Copie as credenciais com o botão "Copiar"
5. ✅ Limpe o cache do navegador se necessário

---

**Última atualização:** 25/11/2025  
**Versão:** 1.0.0  
**Status:** ✅ Ativo

---

## 🎨 Resumo Visual

```
┌─────────────────────────────────────────┐
│     PAINEL ADMINISTRATIVO               │
│                                         │
│  🔑 CREDENCIAIS DE ACESSO               │
│  ┌───────────────────────────────────┐ │
│  │ Email: admin@concurseiro.com      │ │
│  │ Senha: admin123                   │ │
│  │                                   │ │
│  │     [⚡ Preencher] [📋 Copiar]    │ │
│  └───────────────────────────────────┘ │
│                                         │
│  💡 Clique em "Preencher" para         │
│     preencher automaticamente          │
└─────────────────────────────────────────┘
```

**Nunca mais esqueça! 🎯**