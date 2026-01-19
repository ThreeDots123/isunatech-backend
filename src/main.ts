import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CORS_WHITELIST_URLS } from './config/env';
import { ResponseTransformerInterceptor } from './interceptors/response.interceptor';
import { ExceptionFilter } from './interceptors/exception-filter.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  // Enabling validation globally with dto files
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  // Enable CORS with configuration
  app.enableCors({
    origin: configService.getOrThrow<string>(CORS_WHITELIST_URLS).split(','),
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // Allow cookies to be sent
    domain:
      process.env.NODE_ENV === 'production'
        ? '.mythoriatales.com'
        : 'localhost',
  });

  //* Register the response interceptor
  app.useGlobalInterceptors(new ResponseTransformerInterceptor());

  //* Handle Exceptions
  app.useGlobalFilters(new ExceptionFilter());

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Product API')
    .setDescription('API for managing products')
    .setVersion('1.0')
    .addTag('products')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(configService.get<number>('PORT') || 3000);
}

bootstrap();
