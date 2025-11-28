#!/bin/bash

# 🎮 SCRIPT DE DESENVOLVIMENTO - SERVIDOR
# Inicia o servidor com logs coloridos e auto-restart

clear
echo "🎮 =================================="
echo "🎮  SERVIDOR COLYSEUS - DEV MODE"
echo "🎮 =================================="
echo ""

# Verificar se está no diretório server
if [ ! -d "server" ]; then
    echo "❌ Diretório /server não encontrado!"
    echo "💡 Execute este script na raiz do projeto"
    exit 1
fi

cd server

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
    echo ""
fi

echo "🚀 Iniciando servidor..."
echo ""
echo "📊 Stats: http://localhost:2567/api/stats"
echo "💚 Health: http://localhost:2567/health"
echo ""
echo "⏹️  Pressione Ctrl+C para parar"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Iniciar servidor com nodemon para auto-restart
npm run dev
