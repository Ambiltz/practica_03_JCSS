import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe(
    {
      whitelist:true,
      forbidNonWhitelisted:true
    }
  ));

  const config = new DocumentBuilder()
    .setTitle('Api')
    .setDescription('API publica del sistena de control Escolar')
    .setVersion('1.0')
    .addTag('Examen')
    .addBearerAuth()
    .addServer("http://localhost:3000", "Servidor local")
    .addServer("http://emjemplo:3000", "Render")
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
