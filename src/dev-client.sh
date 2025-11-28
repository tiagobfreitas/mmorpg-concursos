#!/bin/bash

# 🎮 SCRIPT DE DESENVOLVIMENTO - CLIENTE
# Inicia o cliente React com Vite

clear
echo "⚛️  =================================="
echo "⚛️   CLIENTE REACT - DEV MODE"
echo "⚛️  =================================="
echo ""

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
    echo ""
fi

echo "🚀 Iniciando cliente..."
echo ""
echo "🌐 URL: http://localhost:5173"
echo ""
echo "💡 Dicas:"
echo "   • Hot reload ativado (salve e veja mudanças)"
echo "   • F12 para abrir DevTools"
echo "   • Ctrl+C para parar"
echo ""
echo "⏹️  Pressione Ctrl+C para parar"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Iniciar Vite
npm run dev
