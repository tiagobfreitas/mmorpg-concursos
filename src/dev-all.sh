#!/bin/bash

# 🎮 SCRIPT DE DESENVOLVIMENTO - TUDO DE UMA VEZ
# Inicia servidor E cliente simultaneamente usando tmux ou em terminais separados

clear
echo "🚀 =================================="
echo "🚀  INICIANDO AMBIENTE COMPLETO"
echo "🚀 =================================="
echo ""

# Verificar se tmux está instalado
if command -v tmux &> /dev/null; then
    echo "✅ Usando tmux (terminais divididos)"
    echo ""
    
    # Criar sessão tmux
    tmux new-session -d -s mmorpg-dev
    
    # Janela 1: Servidor
    tmux rename-window -t mmorpg-dev:0 'servidor'
    tmux send-keys -t mmorpg-dev:0 'cd server && npm run dev' C-m
    
    # Janela 2: Cliente
    tmux new-window -t mmorpg-dev:1 -n 'cliente'
    tmux send-keys -t mmorpg-dev:1 'npm run dev' C-m
    
    # Janela 3: Logs
    tmux new-window -t mmorpg-dev:2 -n 'logs'
    tmux send-keys -t mmorpg-dev:2 'echo "🔍 LOGS E COMANDOS"' C-m
    tmux send-keys -t mmorpg-dev:2 'echo ""' C-m
    tmux send-keys -t mmorpg-dev:2 'echo "Servidor: http://localhost:2567"' C-m
    tmux send-keys -t mmorpg-dev:2 'echo "Cliente:  http://localhost:5173"' C-m
    tmux send-keys -t mmorpg-dev:2 'echo ""' C-m
    tmux send-keys -t mmorpg-dev:2 'echo "Comandos úteis:"' C-m
    tmux send-keys -t mmorpg-dev:2 'echo "  • Ctrl+B, 0 → Servidor"' C-m
    tmux send-keys -t mmorpg-dev:2 'echo "  • Ctrl+B, 1 → Cliente"' C-m
    tmux send-keys -t mmorpg-dev:2 'echo "  • Ctrl+B, 2 → Esta tela"' C-m
    tmux send-keys -t mmorpg-dev:2 'echo "  • Ctrl+B, D → Desanexar"' C-m
    tmux send-keys -t mmorpg-dev:2 'echo "  • tmux kill-session -t mmorpg-dev → Matar sessão"' C-m
    tmux send-keys -t mmorpg-dev:2 'echo ""' C-m
    
    # Anexar à sessão
    echo "🎮 Ambiente iniciado!"
    echo ""
    echo "📝 Comandos tmux:"
    echo "   • Ctrl+B, 0 → Ir para janela Servidor"
    echo "   • Ctrl+B, 1 → Ir para janela Cliente"
    echo "   • Ctrl+B, 2 → Ir para janela Logs"
    echo "   • Ctrl+B, D → Desanexar (deixa rodando)"
    echo "   • tmux attach -t mmorpg-dev → Voltar"
    echo "   • tmux kill-session -t mmorpg-dev → Parar tudo"
    echo ""
    read -p "Pressione ENTER para entrar no ambiente..."
    
    tmux attach -t mmorpg-dev
    
else
    echo "⚠️  tmux não instalado"
    echo "📦 Instale tmux para melhor experiência:"
    echo "   • Ubuntu/Debian: sudo apt install tmux"
    echo "   • macOS: brew install tmux"
    echo ""
    echo "🔄 Usando método alternativo (concurrently)..."
    echo ""
    
    # Verificar se concurrently está instalado
    if npm list -g concurrently &> /dev/null || npm list concurrently &> /dev/null; then
        npm run dev:all
    else
        echo "📦 Instalando concurrently..."
        npm install --save-dev concurrently
        npm run dev:all
    fi
fi
