import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const cfg = app.get(ConfigService)

  app.enableCors({
    origin: cfg.get('CORS_ORIGIN') ?? 'http://localhost:4200',
    credentials: true,
  })

  const port = Number(cfg.get('PORT') ?? 8000)
  app.listen(port);
}
bootstrap();
