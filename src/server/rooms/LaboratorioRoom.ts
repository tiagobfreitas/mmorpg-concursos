/**
 * 🔬 SALA DO LABORATÓRIO
 * Área para estudos de Ciências (Física, Química, Biologia)
 */

import { Room, Client } from 'colyseus';
import { Schema, MapSchema, type } from '@colyseus/schema';

class LabPlayer extends Schema {
  @type("string") id: string = "";
  @type("string") name: string = "";
  @type("number") x: number = 400;
  @type("number") y: number = 300;
  @type("string") avatar: string = "";
  @type("boolean") experimenting: boolean = false;
}

class LabState extends Schema {
  @type({ map: LabPlayer }) players = new MapSchema<LabPlayer>();
}

export class LaboratorioRoom extends Room<LabState> {
  maxClients = 20;

  onCreate(options: any) {
    this.setState(new LabState());
    console.log("🔬 Laboratório criado!");
  }

  onJoin(client: Client, options: any) {
    const player = new LabPlayer();
    player.id = options.userId;
    player.name = options.name;
    player.avatar = options.avatar;
    this.state.players.set(client.sessionId, player);
  }

  onLeave(client: Client) {
    this.state.players.delete(client.sessionId);
  }
}
