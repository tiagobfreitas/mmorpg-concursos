# 🧪 Guia de Teste - Sistema de Login

## 🎯 Objetivo
Testar os 3 painéis de autenticação da plataforma Concurseiro Ninja.

---

## ✅ Checklist de Testes

### 1️⃣ Teste do Painel Admin

#### Passo a Passo:
1. Abra o navegador
2. Acesse: `http://localhost:5173/admin`
3. Você verá a tela de login do Admin (fundo vermelho)
4. Verifique se o card azul com credenciais está visível
5. Clique no botão **"Preencher"** (azul, canto superior direito do card)
6. Verifique se os campos foram preenchidos automaticamente:
   - Email: `admin@concurseiro.com`
   - Senha: `admin123`
7. Clique em **"Entrar como Admin"**
8. ✅ Você deve ser redirecionado para o painel administrativo

#### Se não funcionar:
- Verifique o console do navegador (F12)
- Certifique-se que está na URL correta
- Tente limpar o cache (Ctrl+Shift+Delete)

---

### 2️⃣ Teste do Painel Professor

#### Passo a Passo:
1. Abra o navegador (ou nova aba)
2. Acesse: `http://localhost:5173/professor`
3. Você verá a tela de login do Professor (fundo roxo/indigo)
4. Verifique se o card roxo com credenciais está visível
5. Clique no botão **"Preencher"** (roxo, canto superior direito do card)
6. Verifique se os campos foram preenchidos automaticamente:
   - Email: `professor@concurseiro.com`
   - Senha: `prof123`
7. Clique em **"Entrar como Professor"**
8. ✅ Você deve ser redirecionado para o painel do professor

#### Se não funcionar:
- Verifique o console do navegador (F12)
- Certifique-se que está na URL correta
- Tente limpar o cache (Ctrl+Shift+Delete)

---

### 3️⃣ Teste do Painel Aluno

#### Passo a Passo:
1. Abra o navegador (ou nova aba)
2. Acesse: `http://localhost:5173/`
3. Você verá a tela de login/cadastro do Aluno
4. Digite qualquer email (ex: `teste@gmail.com`)
5. Digite qualquer senha (ex: `123456`)
6. Clique em **"Entrar"** ou **"Cadastrar"**
7. ✅ Você deve ser redirecionado para a "Vila Ninja"

---

## 🔄 Teste de Navegação Entre Painéis

### Teste 1: Aluno → Admin
1. Faça login como **aluno** (`http://localhost:5173/`)
2. Na Home (Vila Ninja), procure o **botão vermelho** no canto inferior direito
3. Clique no botão vermelho (ícone de escudo 🛡️)
4. Escolha **"Admin"**
5. Faça login com as credenciais de admin
6. ✅ Deve acessar o painel admin

### Teste 2: Admin → Aluno
1. Estando no painel admin
2. Clique em **"Sair"** ou **"Voltar para Home"**
3. ✅ Deve retornar para o painel do aluno

### Teste 3: Aluno → Professor
1. Faça login como **aluno** (`http://localhost:5173/`)
2. Na Home (Vila Ninja), procure o **botão vermelho** no canto inferior direito
3. Clique no botão vermelho
4. Escolha **"Professor"**
5. Faça login com as credenciais de professor
6. ✅ Deve acessar o painel professor

---

## 🐛 Problemas Comuns e Soluções

### Problema 1: "Não consigo ver o botão 'Preencher'"
**Solução:**
- Limpe o cache do navegador
- Pressione Ctrl+F5 para recarregar completamente
- Verifique se está na tela de login correta (/admin ou /professor)

### Problema 2: "O login não funciona mesmo com credenciais corretas"
**Solução:**
- Verifique o console (F12 → Console)
- Certifique-se que não há erros JavaScript
- Tente digitar manualmente as credenciais em vez de usar "Preencher"
- Verifique se o email tem "@" e a senha tem pelo menos 6 caracteres

### Problema 3: "Após login, fica na tela de loading infinito"
**Solução:**
- Verifique o console para erros
- Abra o App.tsx e veja se há erros no código
- Tente acessar diretamente a URL do painel depois de fazer login

### Problema 4: "Botão vermelho na Home não aparece"
**Solução:**
- Verifique se você está logado como aluno
- Olhe no canto inferior direito da tela
- O botão deve ter um ícone de escudo (🛡️)
- Tente fazer scroll até o final da página

### Problema 5: "Credenciais corretas mas mostra 'Email ou senha incorretos'"
**Solução:**
- Copie as credenciais diretamente do card
- Certifique-se de não ter espaços extras
- Use o botão "Preencher" em vez de digitar

---

## 📊 Matriz de Credenciais

| Painel      | Email                      | Senha     | URL                             |
|-------------|----------------------------|-----------|----------------------------------|
| **Admin**   | admin@concurseiro.com      | admin123  | http://localhost:5173/admin      |
| **Professor** | professor@concurseiro.com | prof123   | http://localhost:5173/professor  |
| **Aluno**   | qualquer@email.com         | qualquer  | http://localhost:5173/           |

---

## 🎬 Fluxo Completo de Teste (5 minutos)

### Minuto 1: Admin
```
1. Abrir http://localhost:5173/admin
2. Clicar "Preencher"
3. Clicar "Entrar como Admin"
4. ✅ Verificar se entrou no painel admin
```

### Minuto 2: Explorar Admin
```
1. Navegar pelas opções do menu
2. Verificar dashboard
3. Testar criação de usuário/conteúdo
4. ✅ Tudo funcionando
```

### Minuto 3: Professor
```
1. Abrir http://localhost:5173/professor
2. Clicar "Preencher"
3. Clicar "Entrar como Professor"
4. ✅ Verificar se entrou no painel professor
```

### Minuto 4: Aluno
```
1. Abrir http://localhost:5173/
2. Fazer login com qualquer credencial
3. Verificar "Vila Ninja"
4. ✅ Ver os 8 castelos
```

### Minuto 5: Navegação Cruzada
```
1. Encontrar botão vermelho (inferior direito)
2. Alternar entre Admin/Professor
3. Testar "Voltar para Home"
4. ✅ Navegação fluida
```

---

## 📝 Relatório de Bugs

Se encontrar algum problema, anote aqui:

### Bug 1:
- **Descrição:** 
- **Passos para reproduzir:** 
- **Esperado:** 
- **Obtido:** 
- **Console (F12):** 

### Bug 2:
- **Descrição:** 
- **Passos para reproduzir:** 
- **Esperado:** 
- **Obtido:** 
- **Console (F12):** 

---

## ✨ Melhorias Implementadas

✅ **Botão "Preencher"** em Admin e Professor  
✅ **Card destacado** com credenciais visíveis  
✅ **Botões de copiar** email e senha  
✅ **Feedback visual** ("✓ Copiado!")  
✅ **Sincronização de URL** corrigida  
✅ **Navegação entre painéis** funcionando  
✅ **Autenticação persistente** durante a sessão  

---

## 🎯 Status Esperado

Após todos os testes, você deve conseguir:

✅ Acessar o painel Admin via `/admin`  
✅ Acessar o painel Professor via `/professor`  
✅ Acessar o painel Aluno via `/`  
✅ Usar o botão "Preencher" em Admin e Professor  
✅ Copiar credenciais com um clique  
✅ Navegar entre painéis sem problemas  
✅ Fazer logout e voltar para Home  

---

## 🚀 Próximos Passos

Depois de confirmar que tudo funciona:

1. **Testar funcionalidades específicas** de cada painel
2. **Adicionar novos usuários** (admin)
3. **Criar conteúdo** (matérias, questões, etc)
4. **Testar a experiência do aluno** completa
5. **Preparar para produção** (autenticação real, banco de dados)

---

**Última atualização:** 25/11/2025  
**Status:** ✅ Pronto para testes  
**Estimativa:** 5-10 minutos

---

## 🆘 Precisa de Ajuda?

1. Consulte o arquivo `CREDENCIAIS.md`
2. Verifique o console do navegador (F12)
3. Tente acessar via URL direta primeiro
4. Use sempre o botão "Preencher" para evitar erros de digitação

**Boa sorte nos testes! 🎉**
