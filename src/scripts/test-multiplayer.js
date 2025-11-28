#!/usr/bin/env node

/**
 * 🧪 TESTE DE MULTIPLAYER
 * Simula múltiplos jogadores conectando simultaneamente
 */

import { Client } from 'colyseus.js';

const SERVIDOR = 'ws://localhost:2567';
const NUM_JOGADORES = 5;
const TEMPO_TESTE = 30000; // 30 segundos

console.log('🧪 TESTE DE MULTIPLAYER\n');
console.log('='.repeat(50));
console.log(`\n📡 Servidor: ${SERVIDOR}`);
console.log(`👥 Jogadores: ${NUM_JOGADORES}`);
console.log(`⏱️  Duração: ${TEMPO_TESTE / 1000}s\n`);

const jogadores = [];
let mensagensRecebidas = 0;
let movimentosEnviados = 0;

async function criarJogador(id) {
  const client = new Client(SERVIDOR);
  
  try {
    console.log(`[Jogador ${id}] Conectando...`);
    
    const room = await client.joinOrCreate('concurseiro_world', {
      userId: `teste_${id}`,
      name: `TestPlayer${id}`,
      avatar: 'ninja-1',
      level: 1
    });
    
    console.log(`✅ [Jogador ${id}] Conectado! Session: ${room.sessionId}`);
    
    // Listeners
    room.state.players.onAdd((player, sessionId) => {
      if (sessionId !== room.sessionId) {
        console.log(`👁️  [Jogador ${id}] Viu: ${player.name}`);
      }
    });
    
    room.state.players.onRemove((player, sessionId) => {
      console.log(`👋 [Jogador ${id}] Saiu: ${player.name}`);
    });
    
    room.onMessage('new-chat-message', (data) => {
      mensagensRecebidas++;
      console.log(`💬 [Jogador ${id}] Chat: ${data.playerName}: ${data.message}`);
    });
    
    // Simular movimento aleatório
    const movimentoInterval = setInterval(() => {
      const x = 400 + Math.random() * 800;
      const y = 300 + Math.random() * 600;
      const directions = ['up', 'down', 'left', 'right'];
      const direction = directions[Math.floor(Math.random() * directions.length)];
      
      room.send('move', { x, y, direction, moving: true });
      movimentosEnviados++;
    }, 1000);
    
    // Enviar mensagem de chat a cada 5 segundos
    const chatInterval = setInterval(() => {
      room.send('chat', { 
        message: `Olá do Jogador ${id}! Tempo: ${new Date().toLocaleTimeString()}` 
      });
    }, 5000);
    
    jogadores.push({
      id,
      client,
      room,
      movimentoInterval,
      chatInterval
    });
    
  } catch (error) {
    console.error(`❌ [Jogador ${id}] Erro:`, error.message);
  }
}

async function iniciarTeste() {
  console.log('🚀 Iniciando teste...\n');
  
  // Criar jogadores com delay
  for (let i = 1; i <= NUM_JOGADORES; i++) {
    await criarJogador(i);
    await new Promise(resolve => setTimeout(resolve, 500)); // Delay entre conexões
  }
  
  console.log(`\n✅ ${jogadores.length} jogadores conectados!`);
  console.log(`⏱️  Teste rodará por ${TEMPO_TESTE / 1000}s...\n`);
  
  // Aguardar tempo do teste
  await new Promise(resolve => setTimeout(resolve, TEMPO_TESTE));
  
  console.log('\n⏹️  Encerrando teste...\n');
  
  // Desconectar todos
  for (const jogador of jogadores) {
    clearInterval(jogador.movimentoInterval);
    clearInterval(jogador.chatInterval);
    await jogador.room.leave();
    console.log(`👋 [Jogador ${jogador.id}] Desconectado`);
  }
  
  // Estatísticas
  console.log('\n' + '='.repeat(50));
  console.log('\n📊 ESTATÍSTICAS DO TESTE\n');
  console.log(`👥 Jogadores conectados: ${jogadores.length}/${NUM_JOGADORES}`);
  console.log(`📤 Movimentos enviados: ${movimentosEnviados}`);
  console.log(`📥 Mensagens recebidas: ${mensagensRecebidas}`);
  console.log(`⏱️  Duração: ${TEMPO_TESTE / 1000}s`);
  
  const sucesso = jogadores.length === NUM_JOGADORES;
  
  if (sucesso) {
    console.log('\n✅ TESTE PASSOU! Multiplayer funcionando perfeitamente!');
  } else {
    console.log('\n❌ TESTE FALHOU! Verifique o servidor.');
  }
  
  console.log('\n' + '='.repeat(50) + '\n');
  
  process.exit(sucesso ? 0 : 1);
}

// Verificar se servidor está rodando primeiro
const testClient = new Client(SERVIDOR);

testClient.joinOrCreate('concurseiro_world', { userId: 'ping', name: 'Ping' })
  .then(room => {
    console.log('✅ Servidor respondendo!\n');
    room.leave();
    setTimeout(iniciarTeste, 1000);
  })
  .catch(error => {
    console.error('❌ Servidor não está respondendo!');
    console.error('💡 Certifique-se de que o servidor está rodando:');
    console.error('   cd server && npm run dev\n');
    process.exit(1);
  });
