import { OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { RedisService } from '../cache/redis.service';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: true })
export class NotificationGateway implements  OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private readonly redisService: RedisService) {}

  afterInit(server: Server):any {
    console.log('Socket.IO server initialized');

    // Subscribe to Redis channel for notification
    this.redisService.subscribe('notifications', (message) => {
      this.server.emit('notification', message);
    })
  }

  handleConnection(client: Socket):any {
    console.log('Client connected: ' + client.id);
  }

  handleDisconnect(client: Socket):any {
    console.log('Client disconnected: ' + client.id);
  }
}