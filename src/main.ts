import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  //* Configuração do Swagger
  const config = new DocumentBuilder()
    .setVersion('1.0')
    .addServer('http://localhost:4000')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);

  //* Configuração do CORS para permitir apenas o frontend Next.js
  app.enableCors({
    origin: 'http://localhost:3000', // Permite apenas o frontend do Next.js
    methods: 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
    credentials: true, // se você for usar cookies/autenticação
  });

  //* Endereço do servidor backend NestJS
  await app.listen(process.env.PORT ?? 4500);
}
bootstrap();
