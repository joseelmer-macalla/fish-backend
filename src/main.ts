import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for your frontend URL
  app.enableCors({
    origin: 'http://localhost:3000', // Replace with your actual frontend URL (e.g., React, Angular, Vue default ports)
    credentials: true, // Needed if you're sending cookies or authorization headers
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
