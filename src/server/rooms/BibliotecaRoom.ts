/**
 * 📚 SALA DA BIBLIOTECA
 * Área especializada para estudos de Português e Literatura
 */

import { Room, Client } from 'colyseus';
import { Schema, MapSchema, type } from '@colyseus/schema';

class BibliotecaPlayer extends Schema {
  @type("string") id: string = "";
  @type("string") name: string = "";
  @type("number") x: number = 400;
  @type("number") y: number = 300;
  @type("string") avatar: string = "";
  @type("boolean") studying: boolean = false;
  @type("string") currentBook: string = "";
}

class BibliotecaState extends Schema {
  @type({ map: BibliotecaPlayer }) players = new MapSchema<BibliotecaPlayer>();
  @type("number") ambientSound: number = 0.3; // Volume do som ambiente
}

export class BibliotecaRoom extends Room<BibliotecaState> {
  maxClients = 20;

  onCreate(options: any) {
    this.setState(new BibliotecaState());

    this.onMessage("start-reading", (client, data) => {
      const player = this.state.players.get(client.sessionId);
      if (player) {
        player.studying = true;
        player.currentBook = data.bookId;
      }
    });

    this.onMessage("stop-reading", (client) => {
      const player = this.state.players.get(client.sessionId);
      if (player) {
        player.studying = false;
        player.currentBook = "";
      }
    });

    console.log("📚 Biblioteca criada!");
  }

  onJoin(client: Client, options: any) {
    const player = new BibliotecaPlayer();
    player.id = options.userId;
    player.name = options.name;
    player.avatar = options.avatar;
    this.state.players.set(client.sessionId, player);
  }

  onLeave(client: Client) {
    this.state.players.delete(client.sessionId);
  }
}
