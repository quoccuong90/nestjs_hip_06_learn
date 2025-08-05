import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { Logger, ValidationPipe } from '@nestjs/common';
import { TransformInterceptor } from './common/interceptors/response.interceptor';
// import { AllExceptionsFilter } from './common/filters/all-exception.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AllExceptionsFilter } from './common/exceptions/all-exceptions.filter';
import { ExceptionsService } from './common/exceptions/exceptions.service';
import { HttpExceptionFilter } from './common/exceptions/http-exception.filter';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    // const { httpAdapter } = app.get(HttpAdapterHost);
    // console.log(httpAdapter);
    const configService = new ConfigService()

    app.setGlobalPrefix('api/v1');

    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,                    //Xoá các field dư trong payload(DTO)
        forbidNonWhitelisted: true,         //Báo lỗi dư thừa các fields không cần thiết trong payload
        transform: true,                    // Chuyển Payload thành instance của DTO
        // transformOptions: { enableImplicitConversion: true }    // cho phép transform dữ liệu của fields theo Object của DTO
    }));

    app.useGlobalInterceptors(new TransformInterceptor());

    //Tạo bắt lỗi toàn trang
    // app.useGlobalFilters(new AllExceptionsFilter());
    const exceptionsService = app.get(ExceptionsService);
    app.useGlobalFilters(
        new HttpExceptionFilter, // Ưu tiên bắt lỗi Http trước
        new AllExceptionsFilter(exceptionsService) // bắt lỗi khác sau
    );


    //Setup Swagger
    const config = new DocumentBuilder()
        .setTitle('Fast Food APIS')
        .setDescription('Xây dựng APIs cho website bán đồ ăn nhanh')
        .setVersion('1.0')
        .build();
    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/v1/docs', app, documentFactory);

    const port = configService.get<number>('PORT') || 3000
    const logger = new Logger('App run on => ')

    await app.listen(port);
    logger.log(`Swagger running on => http://127.0.0.1:${port}/api/v1/docs`);
    logger.log(`app running on => http://127.0.0.1:${port}`);

}
// eslint-disable-next-line @typescript-eslint/no-floating-promises
bootstrap();
