#!/bin/bash

# 🎮 SCRIPT DE SETUP AUTOMÁTICO - MMORPG CONCURSEIRO NINJA
# Execute: chmod +x setup-mmorpg.sh && ./setup-mmorpg.sh

echo "🎮 =========================================="
echo "🎮  SETUP MMORPG CONCURSEIRO NINJA"
echo "🎮 =========================================="
echo ""

# Cores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar Node.js
echo "🔍 Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js não encontrado!${NC}"
    echo "Instale Node.js: https://nodejs.org/"
    exit 1
fi
echo -e "${GREEN}✅ Node.js encontrado: $(node -v)${NC}"

# Verificar npm
echo "🔍 Verificando npm..."
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm não encontrado!${NC}"
    exit 1
fi
echo -e "${GREEN}✅ npm encontrado: $(npm -v)${NC}"
echo ""

# Instalar dependências do cliente
echo "📦 Instalando dependências do cliente..."
npm install phaser colyseus.js @colyseus/schema

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Dependências do cliente instaladas!${NC}"
else
    echo -e "${RED}❌ Erro ao instalar dependências do cliente${NC}"
    exit 1
fi
echo ""

# Instalar dependências do servidor
echo "📦 Instalando dependências do servidor..."
cd server

if [ ! -f package.json ]; then
    echo -e "${RED}❌ Arquivo server/package.json não encontrado!${NC}"
    echo "Execute este script na raiz do projeto."
    exit 1
fi

npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Dependências do servidor instaladas!${NC}"
else
    echo -e "${RED}❌ Erro ao instalar dependências do servidor${NC}"
    exit 1
fi

cd ..
echo ""

# Criar diretórios de assets se não existirem
echo "📁 Criando estrutura de assets..."
mkdir -p public/assets/tilesets
mkdir -p public/assets/maps
mkdir -p public/assets/characters
mkdir -p public/assets/npcs
mkdir -p public/assets/ui
mkdir -p public/assets/sounds

echo -e "${GREEN}✅ Estrutura de assets criada!${NC}"
echo ""

# Criar arquivo .env se não existir
if [ ! -f .env ]; then
    echo "⚙️ Criando arquivo .env..."
    cat > .env << EOF
# Servidor Colyseus
VITE_COLYSEUS_URL=ws://localhost:2567

# Ambiente
NODE_ENV=development
EOF
    echo -e "${GREEN}✅ Arquivo .env criado!${NC}"
else
    echo -e "${YELLOW}⚠️ Arquivo .env já existe, não foi sobrescrito${NC}"
fi
echo ""

# Criar arquivo de instruções
echo "📝 Criando arquivo de instruções..."
cat > COMO-RODAR.md << 'EOF'
# 🚀 Como Rodar o MMORPG

## Passo 1: Iniciar o Servidor

```bash
cd server
npm run dev
```

Aguarde ver:
```
🎮 Servidor Colyseus rodando na porta 2567
```

## Passo 2: Iniciar o Cliente (em outro terminal)

```bash
npm run dev
```

## Passo 3: Acessar

Abra o navegador em: `http://localhost:5173`

## Passo 4: Testar

1. Clique no botão "Mundo RPG"
2. Use as setas para mover
3. Pressione E próximo aos NPCs
4. Pressione ENTER para chat

## Dicas

- Abra 2 abas para testar multiplayer
- F12 para abrir console e ver logs
- http://localhost:2567/api/stats para ver estatísticas

## Problemas?

Leia: GUIA-INTEGRACAO-MMORPG.md
EOF

echo -e "${GREEN}✅ Arquivo COMO-RODAR.md criado!${NC}"
echo ""

# Resumo
echo "🎉 =========================================="
echo "🎉  SETUP CONCLUÍDO COM SUCESSO!"
echo "🎉 =========================================="
echo ""
echo -e "${GREEN}✅ Dependências instaladas${NC}"
echo -e "${GREEN}✅ Estrutura de assets criada${NC}"
echo -e "${GREEN}✅ Arquivo .env configurado${NC}"
echo -e "${GREEN}✅ Instruções geradas${NC}"
echo ""
echo -e "${YELLOW}📖 PRÓXIMOS PASSOS:${NC}"
echo ""
echo "1️⃣  Adicionar assets gráficos em public/assets/"
echo "2️⃣  Iniciar servidor:"
echo "    cd server && npm run dev"
echo ""
echo "3️⃣  Em outro terminal, iniciar cliente:"
echo "    npm run dev"
echo ""
echo "4️⃣  Acessar: http://localhost:5173"
echo ""
echo -e "${YELLOW}📚 DOCUMENTAÇÃO:${NC}"
echo "  - INTEGRACAO-COMPLETA-MMORPG.md"
echo "  - GUIA-INTEGRACAO-MMORPG.md"
echo "  - COMO-RODAR.md"
echo ""
echo "🎮 Bom desenvolvimento!"
echo ""
