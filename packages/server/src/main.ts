import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { StandardSchemaValidationPipe } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors()
  app.useGlobalPipes(new StandardSchemaValidationPipe())
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
