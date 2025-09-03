import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { PerformanceInterceptor } from './common/interceptors/performance.interceptor';

async function bootstrap() {
  // 1. Crie a instância do app PRIMEIRO
  const app = await NestFactory.create(AppModule);

  // 2. AGORA configure o app com interceptors, pipes, etc.
  app.useGlobalInterceptors(new PerformanceInterceptor());

  const logger = new Logger('Bootstrap');

  // Configurar validação global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configurar filtro global de exceções
  app.useGlobalFilters(new GlobalExceptionFilter());

  // Configurar CORS se necessário
  app.enableCors();

  const port = process.env.PORT || 3000;
  await app.listen(port);
  logger.log(`Aplicação rodando na porta ${port}`);
}

bootstrap();
