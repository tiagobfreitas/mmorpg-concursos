/**
 * 🎮 SERVIDOR COLYSEUS - MULTIPLAYER
 * Servidor principal para sincronização de jogadores em tempo real
 */

import { Server } from 'colyseus';
import { createServer } from 'http';
import express from 'express';
import cors from 'cors';
import { ConcurseiroWorldRoom } from './rooms/ConcurseiroWorldRoom';
import { BibliotecaRoom } from './rooms/BibliotecaRoom';
import { LaboratorioRoom } from './rooms/LaboratorioRoom';
import { ArenaSimuladosRoom } from './rooms/ArenaSimuladosRoom';

const app = express();
app.use(cors());
app.use(express.json());

const gameServer = new Server({
  server: createServer(app),
  express: app,
});

// Registrar rooms
gameServer.define('concurseiro_world', ConcurseiroWorldRoom);
gameServer.define('biblioteca', BibliotecaRoom);
gameServer.define('laboratorio', LaboratorioRoom);
gameServer.define('arena_simulados', ArenaSimuladosRoom);

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'online', 
    rooms: gameServer.rooms.size,
    timestamp: new Date().toISOString() 
  });
});

// API para estatísticas
app.get('/api/stats', (req, res) => {
  const stats = {
    totalPlayers: 0,
    roomsActive: gameServer.rooms.size,
    rooms: Array.from(gameServer.rooms.values()).map(room => ({
      roomId: room.roomId,
      name: room.roomName,
      clients: room.clients.length,
      maxClients: room.maxClients
    }))
  };

  gameServer.rooms.forEach(room => {
    stats.totalPlayers += room.clients.length;
  });

  res.json(stats);
});

const PORT = process.env.PORT || 2567;

gameServer.listen(PORT).then(() => {
  console.log(`🎮 Servidor Colyseus rodando na porta ${PORT}`);
  console.log(`📊 Stats: http://localhost:${PORT}/api/stats`);
  console.log(`💚 Health: http://localhost:${PORT}/health`);
}).catch(err => {
  console.error('❌ Erro ao iniciar servidor:', err);
});

export default gameServer;
