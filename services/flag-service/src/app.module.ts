import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { RedisModule } from './redis/redis.module';
import { HealthModule } from './health/health.module';
import { FlagsModule } from './flags/flags.module';
import { SdkModule } from './sdk/sdk.module';

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal: true}),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        uri: cfg.get<string>('MONGO_URI')
      }),
    }),
    RedisModule,
    HealthModule,
    FlagsModule,
    SdkModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
