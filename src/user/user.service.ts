import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import { User } from '@prisma/client';
import { ClientProxy } from '@nestjs/microservices';
import { RedisService } from '../cache/redis.service';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    // @Inject('RABBITMQ_SERVICE') private readonly client: ClientProxy,
    private readonly redisService: RedisService,
  ) {}

  async createUser(name: string, email: string, password: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user: any = await this.prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // Publish event
    // this.client.emit('user_created', {id: user.id, name, email});

    await this.redisService.publish('notifications', {
      type: 'USER_SIGNUP',
      userId: user.id,
      message: `Welcome ${user.name}!`,
    });


    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany();
  }
}
