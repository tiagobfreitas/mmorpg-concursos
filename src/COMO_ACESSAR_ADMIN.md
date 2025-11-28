# 🛡️ Como Acessar o Painel Administrativo

## 📍 Localização do Botão de Acesso

Na **tela Home** (após fazer login como aluno), procure por um **botão flutuante** no canto inferior direito da tela:

```
┌─────────────────────────────────┐
│                                 │
│         TELA HOME               │
│                                 │
│                                 │
│                                 │
│                                 │
│                          [🛡️]   │ ← Botão cinza com ícone de escudo
└─────────────────────────────────┘
```

### Passo a Passo:

1. **Faça login** na plataforma como aluno
2. Na tela **Home**, procure no **canto inferior direito**
3. Clique no **botão cinza/escuro com ícone de escudo** (🛡️)
4. Um menu aparecerá com duas opções:
   - **Admin** (vermelho) - Painel administrativo
   - **Professor** (roxo) - Painel do professor
5. Clique em **Admin**
6. Você será redirecionado para a tela de login administrativo

---

## 🔑 Credenciais de Teste

### Para Admin:
```
Email: admin@concurseiro.com
Senha: admin123
```

### Para Professor:
```
Email: professor@concurseiro.com
Senha: prof123
```

---

## 🚀 Acesso Direto pela URL

Você também pode acessar diretamente digitando na barra de endereço:

### Admin:
```
http://localhost:5173/admin
```
ou
```
https://seu-dominio.com/admin
```

### Professor:
```
http://localhost:5173/professor
```
ou
```
https://seu-dominio.com/professor
```

---

## 🎯 Funcionalidades do Painel Admin

Após fazer login como administrador, você terá acesso a:

### 📊 Dashboard
- Visão geral da plataforma
- Estatísticas de alunos
- Métricas de uso

### 👥 Gerenciar Usuários
- Lista de todos os alunos
- Editar informações
- Banir/desbanir usuários
- Ver estatísticas individuais

### 📚 Gerenciar Matérias
- Criar novas matérias
- Editar matérias existentes
- Deletar matérias
- Organizar por concurso

### ❓ Gerenciar Questões
- Upload de questões
- Editar banco de questões
- Categorizar por matéria
- Definir nível de dificuldade

### 🎯 Gerenciar Concursos
- Criar novos concursos
- Editar concursos existentes
- Definir editais
- Configurar datas

### 🎬 Gerenciar Vídeos
- Upload de videoaulas
- Organizar por matéria
- Definir durações
- Gerenciar playlists

### 🖼️ Gerenciar Imagens
- Upload de imagens para concursos
- Gerenciar banners
- Imagens de avatares
- Assets gerais

### 🔊 Gerenciar Sons
- Upload de efeitos sonoros
- Músicas de fundo
- Sons de notificação
- Narração de aulas

### 📋 Gerenciar Simulados
- Criar simulados completos
- Definir tempo de prova
- Configurar questões
- Estatísticas de desempenho

### 📖 Gerenciar Regras
- Criar resumos de matérias
- Macetes e dicas
- Fórmulas importantes
- Legislação

### 🎨 Gerenciar Banners
- Upload de banners promocionais
- Configurar rotação
- Definir links
- Agendar exibição

### 🥋 Gerenciar Loja Avatar
- Adicionar itens novos
- Definir preços
- Categorizar roupas
- Criar coleções especiais

---

## ⚙️ Configurações Avançadas

### Permissões
- Criar novos administradores
- Definir níveis de acesso
- Configurar permissões específicas

### Integrações
- Configurar Discord
- Integrar com Supabase
- APIs externas
- Webhooks

### Sistema de Doações
- Configurar QR Codes PIX
- Gerenciar ONGs cadastradas
- Relatórios de transparência
- PROJETO AMAI

---

## 🔒 Segurança

### Boas Práticas:
- ✅ Sempre use senhas fortes
- ✅ Não compartilhe credenciais
- ✅ Faça logout após usar
- ✅ Acesse apenas de redes seguras
- ✅ Mantenha o navegador atualizado

### Logs de Acesso:
- Todos os acessos admin são registrados
- Auditoria completa de ações
- Histórico de modificações
- Alertas de segurança

---

## 🆘 Problemas Comuns

### ❌ "Botão de admin não aparece"
**Solução:** Certifique-se de estar na tela Home (após login). O botão fica no canto inferior direito.

### ❌ "Credenciais não funcionam"
**Solução:** Verifique se está usando:
- Email: `admin@concurseiro.com`
- Senha: `admin123`
- Não há espaços antes/depois

### ❌ "Página em branco após login"
**Solução:** Limpe o cache do navegador e tente novamente (Ctrl+Shift+R ou Cmd+Shift+R)

### ❌ "Erro 404 ao acessar /admin"
**Solução:** Certifique-se de que o servidor está rodando corretamente. Verifique o console.

---

## 📞 Suporte Técnico

Em caso de problemas persistentes:

1. Verifique o console do navegador (F12)
2. Veja se há erros no terminal
3. Tente em modo anônimo do navegador
4. Limpe cookies e cache
5. Reinicie o servidor de desenvolvimento

---

## 🎨 Interface do Admin

O painel admin possui:
- **Menu lateral** com todas as opções
- **Design responsivo** (funciona em mobile)
- **Dashboard** com estatísticas em tempo real
- **Tema vermelho/cinza** (diferente do aluno)
- **Navegação intuitiva**

---

## 📊 Estatísticas em Tempo Real

No dashboard você verá:
- 📈 Total de alunos cadastrados
- 📚 Questões disponíveis
- 🎥 Videoaulas publicadas
- 💰 Receita do mês
- 🎯 Taxa de aprovação
- 👥 Alunos online agora
- 📊 Gráficos de crescimento
- 🏆 Top 10 alunos

---

## 🔄 Atualizações Futuras

Em breve no painel admin:
- [ ] Editor de conteúdo WYSIWYG
- [ ] Gerador automático de questões com IA
- [ ] Sistema de notificações push
- [ ] Chat ao vivo com alunos
- [ ] Relatórios em PDF
- [ ] Backup automático
- [ ] Versionamento de conteúdo
- [ ] Moderação de comentários

---

## ✅ Checklist de Primeiro Acesso

Ao acessar pela primeira vez como admin:

- [ ] Fazer login com credenciais de teste
- [ ] Explorar o dashboard
- [ ] Verificar usuários cadastrados
- [ ] Testar upload de imagem
- [ ] Criar uma questão de teste
- [ ] Adicionar um banner
- [ ] Configurar um concurso
- [ ] Fazer logout

---

**Desenvolvido com ❤️ para o Concurseiro Ninja**

_Última atualização: 25/11/2025_
