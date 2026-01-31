import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy{
    private client: Redis;

  constructor(cfg: ConfigService) {
    const url = cfg.get<string>('REDIS_URL') ?? 'redis://localhost:6379';
    this.client = new Redis(url);
  }

  async ping(): Promise<boolean> {
    return (await this.client.ping()) === 'PONG';
  }

  async onModuleDestroy() {
    await this.client.quit();
  }
}
