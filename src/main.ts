import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const frontendOrigin = process.env.FRONTEND_ORIGIN ?? process.env.CLIENT_URL;

  app.enableCors({
    origin: frontendOrigin?.split(',') ?? [
      'http://localhost:3000',
      'http://127.0.0.1:3000',
    ],
    credentials: true,
  });

  app.use(cookieParser());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  const basePort = Number(process.env.PORT ?? 9000);
  const maxPortRetries = 10;

  for (let offset = 0; offset < maxPortRetries; offset += 1) {
    const port = basePort + offset;

    try {
      await app.listen(port);

      if (offset > 0) {
        console.warn(`Port ${basePort} is busy. Listening on ${port}.`);
      }

      return;
    } catch (error) {
      const portError = error as NodeJS.ErrnoException;

      if (portError.code !== 'EADDRINUSE' || offset === maxPortRetries - 1) {
        throw error;
      }
    }
  }
}
bootstrap();
