import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:5173', // Allow only the frontend origin
    methods: 'GET,POST,OPTIONS', // Allow specific methods
    allowedHeaders: 'Content-Type, Authorization', // Allow specific headers
    credentials: true, // Optional, for future authentication
  });
  await app.listen(3000);
}
bootstrap();