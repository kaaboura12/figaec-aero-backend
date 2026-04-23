import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Allow requests from the Next.js frontend
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    credentials: true,
  });

  // Global validation — strips unknown fields, gives readable error messages
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,      // strip fields not in DTOs
      forbidNonWhitelisted: false,
      transform: true,      // auto-convert primitives (e.g. string → number)
    }),
  );

  // Consistent JSON error shape across the whole API
  app.useGlobalFilters(new HttpExceptionFilter());

  // Prefix all routes with /api/v1
  app.setGlobalPrefix('api/v1');

  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  console.log(`🚀  Backend running on http://localhost:${port}/api/v1`);
}

bootstrap();
