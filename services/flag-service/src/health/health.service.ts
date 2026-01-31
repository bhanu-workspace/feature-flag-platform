import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { RedisService } from 'src/redis/redis.service';

@Injectable()
export class HealthService {
    constructor(
    @InjectConnection() private readonly mongoConn: Connection,
    private readonly redis: RedisService,
  ) {}

  async status(){
    const mongo = this.mongoConn.readyState === 1;
    console.log("Mongo Connected!!", mongo)
    let redisOk = false;
    try {
        redisOk = await this.redis.ping();
    }catch{
        redisOk = false;
    }
    return {status: 'Ok', mongo, redis: redisOk}
  }
}
