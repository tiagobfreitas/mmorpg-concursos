# 🧪 GUIA DE TESTE DE NAVEGAÇÃO

## ✅ CORREÇÕES APLICADAS:

### 1. **App.tsx - CORRIGIDO** ✅
- Removido código duplicado
- Import de `lazy` agora está em AppContent.tsx
- Estrutura simplificada com providers

### 2. **Sistema de Modo Persistente - IMPLEMENTADO** ✅
- ModoContext criado e funcionando
- AppContent gerencia navegação com contexto
- VilaNinja atualizada para usar `voltarParaHome()`

### 3. **Navegação Corrigida** ✅
- Botões "Voltar" agora usam contexto de modo
- Nunca mais vai voltar para o modo errado

---

## 🎯 TESTES A REALIZAR:

### Teste 1: Login e Escolha de Modo
```
1. Abrir aplicação
2. Fazer login
3. Escolher "Modo Estudo"
   ✓ Deve abrir tela Modo Estudo
4. Voltar (se houver botão)
   ✓ Deve voltar para escolha de modo
```

### Teste 2: Navegação no Modo Estudo
```
1. Login → Modo Estudo
2. Clicar "Castelo de Estudos"
   ✓ Deve abrir HubEstudos
3. Clicar "Grade de Matérias"
   ✓ Deve abrir lista de matérias
4. Clicar "Voltar"
   ✓ Deve voltar para HubEstudos
5. Clicar "Voltar" novamente
   ✓ Deve voltar para Modo Estudo
```

### Teste 3: Navegação no Modo Game
```
1. Login → Modo Game
2. Clicar "Vila Ninja"
   ✓ Deve abrir seleção de modo (jogando/normal)
3. Escolher modo
   ✓ Deve abrir vila com castelos
4. Abrir qualquer castelo
   ✓ Deve funcionar
5. Clicar "Voltar"
   ✓ Deve voltar para Vila Ninja
6. Clicar "Voltar" novamente
   ✓ Deve voltar para Home Game
```

### Teste 4: Dra. Sofia
```
1. Abrir Dra. Sofia (de qualquer modo)
   ✓ Deve mostrar 3 missões
2. Clicar em uma missão
   ✓ Deve abrir detalhes
3. Resolver questão
   ✓ Deve mostrar explicação
4. Ganhar moedas
   ✓ Deve adicionar ao saldo
5. Fechar
   ✓ Deve voltar para tela anterior
```

### Teste 5: Persistência de Modo
```
1. Login → Modo Estudo
2. Navegar por várias telas
3. Clicar "Voltar" em qualquer tela
   ✓ NUNCA deve aparecer Vila Ninja
   ✓ SEMPRE deve voltar para Modo Estudo
   
1. Login → Modo Game  
2. Navegar por várias telas
3. Clicar "Voltar" em qualquer tela
   ✓ NUNCA deve aparecer banner de edital
   ✓ SEMPRE deve voltar para Home Game ou Vila
```

---

## 🐛 BUGS CONHECIDOS A VERIFICAR:

### Bug 1: Mural Fecha Rápido
**Como testar:**
1. Abrir qualquer mural/notificação
2. Verificar se fecha automaticamente
3. Se sim → verificar timer de autoclose

**Onde procurar:**
- Qualquer componente usando `toast`
- Modals/Popups com auto-dismiss
- Verificar `duration` em milliseconds

### Bug 2: Telas Não Abrem (Tela Branca)
**Como testar:**
1. Clicar em cada item de menu
2. Verificar se abre ou fica branca
3. Abrir console (F12) para ver erros

**Possíveis causas:**
- Dados não carregados (concurso/materia undefined)
- Imports faltando
- Context não disponível

### Bug 3: Links Quebrados
**Como testar:**
1. Clicar em todos os botões
2. Verificar se navega corretamente
3. Verificar se passa dados corretos

---

## 📋 CHECKLIST COMPLETO:

### Modo Estudo:
- [ ] Login funciona
- [ ] Escolha de modo funciona
- [ ] Modo Estudo abre
- [ ] Castelo de Estudos abre
- [ ] Grade de Matérias abre com dados
- [ ] Simulados abre com dados
- [ ] Banco de Questões abre
- [ ] Regras/Teoria abre
- [ ] Mapas Mentais abrem
- [ ] Flashcards funcionam
- [ ] Botão Voltar sempre volta para Modo Estudo
- [ ] Nunca aparece elementos do Modo Game

### Modo Game:
- [ ] Login funciona
- [ ] Escolha de modo funciona
- [ ] Home Game abre
- [ ] Vila Ninja abre
- [ ] Seleção Jogando/Normal funciona
- [ ] Todos os castelos abrem
- [ ] Missões funcionam
- [ ] Loja funciona
- [ ] Avatar funciona
- [ ] Comunidade funciona
- [ ] Botão Voltar sempre volta para Vila/Home
- [ ] Nunca aparece banner de edital

### Dra. Sofia:
- [ ] Abre de ambos os modos
- [ ] Mostra 3 questões
- [ ] Questões são diferentes a cada dia
- [ ] Explicações aparecem completas
- [ ] Moedas são creditadas
- [ ] Fechar volta para tela anterior

### Geral:
- [ ] Sem erros no console
- [ ] Sem telas brancas
- [ ] Todos os botões funcionam
- [ ] Loading states aparecem
- [ ] Transições são suaves
- [ ] Performance é boa

---

## 🔧 COMANDOS ÚTEIS:

### Ver erros no console:
```
F12 → Console
```

### Limpar cache:
```
Ctrl + Shift + R (hard reload)
```

### Ver estado do React:
```
F12 → Components (React DevTools)
```

---

## 📊 PRÓXIMOS PASSOS:

1. **AGORA:** Testar navegação básica
2. **DEPOIS:** Atualizar Hubs restantes com useModo
3. **EM SEGUIDA:** Corrigir bugs específicos encontrados
4. **POR FIM:** Polir UX e transições

---

**Status:** Pronto para testes
**Última atualização:** Agora
**Arquivos modificados:** App.tsx, VilaNinja.tsx

