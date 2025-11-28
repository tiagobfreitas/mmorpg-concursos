/**
 * ⚔️ ARENA DE SIMULADOS
 * PvP educacional - batalhas de quiz entre jogadores
 */

import { Room, Client } from 'colyseus';
import { Schema, MapSchema, ArraySchema, type } from '@colyseus/schema';

class ArenaPlayer extends Schema {
  @type("string") id: string = "";
  @type("string") name: string = "";
  @type("number") hp: number = 100;
  @type("number") score: number = 0;
  @type("boolean") ready: boolean = false;
  @type("boolean") answering: boolean = false;
}

class QuizQuestion extends Schema {
  @type("string") id: string = "";
  @type("string") question: string = "";
  @type(["string"]) options = new ArraySchema<string>();
  @type("number") correctIndex: number = 0;
  @type("number") timeLimit: number = 30;
}

class ArenaState extends Schema {
  @type({ map: ArenaPlayer }) players = new MapSchema<ArenaPlayer>();
  @type(QuizQuestion) currentQuestion?: QuizQuestion;
  @type("string") phase: string = "waiting"; // waiting, battle, finished
  @type("number") timeRemaining: number = 30;
  @type("string") winner: string = "";
}

export class ArenaSimuladosRoom extends Room<ArenaState> {
  maxClients = 2; // 1v1
  private battleInterval: any;

  onCreate(options: any) {
    this.setState(new ArenaState());

    this.onMessage("ready", (client) => {
      const player = this.state.players.get(client.sessionId);
      if (player) {
        player.ready = true;
        this.checkStartBattle();
      }
    });

    this.onMessage("answer", (client, data) => {
      const player = this.state.players.get(client.sessionId);
      if (player && this.state.currentQuestion) {
        player.answering = false;
        
        const correct = data.answerIndex === this.state.currentQuestion.correctIndex;
        
        if (correct) {
          player.score += 10;
          // Dar dano ao oponente
          this.state.players.forEach((opponent, sessionId) => {
            if (sessionId !== client.sessionId) {
              opponent.hp -= 20;
              if (opponent.hp <= 0) {
                this.endBattle(player.id);
              }
            }
          });
        }

        this.nextQuestion();
      }
    });

    console.log("⚔️ Arena de Simulados criada!");
  }

  checkStartBattle() {
    const allReady = Array.from(this.state.players.values()).every(p => p.ready);
    if (allReady && this.state.players.size === 2) {
      this.state.phase = "battle";
      this.startBattle();
    }
  }

  startBattle() {
    this.nextQuestion();
    
    this.battleInterval = setInterval(() => {
      if (this.state.timeRemaining > 0) {
        this.state.timeRemaining--;
      } else {
        this.nextQuestion();
      }
    }, 1000);
  }

  nextQuestion() {
    // Aqui você carregaria uma questão real do banco
    const question = new QuizQuestion();
    question.id = "q" + Date.now();
    question.question = "Qual é a capital do Brasil?";
    question.options.push("São Paulo", "Rio de Janeiro", "Brasília", "Salvador");
    question.correctIndex = 2;
    question.timeLimit = 30;

    this.state.currentQuestion = question;
    this.state.timeRemaining = 30;
  }

  endBattle(winnerId: string) {
    this.state.phase = "finished";
    this.state.winner = winnerId;
    
    if (this.battleInterval) {
      clearInterval(this.battleInterval);
    }

    // Auto-dispose após 10 segundos
    setTimeout(() => {
      this.disconnect();
    }, 10000);
  }

  onJoin(client: Client, options: any) {
    const player = new ArenaPlayer();
    player.id = options.userId;
    player.name = options.name;
    this.state.players.set(client.sessionId, player);
  }

  onLeave(client: Client) {
    this.state.players.delete(client.sessionId);
    
    // Se alguém saiu durante a batalha, o outro vence
    if (this.state.phase === "battle" && this.state.players.size === 1) {
      const winner = Array.from(this.state.players.values())[0];
      this.endBattle(winner.id);
    }
  }

  onDispose() {
    if (this.battleInterval) {
      clearInterval(this.battleInterval);
    }
  }
}
