import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule, SequelizeModuleOptions } from '@nestjs/sequelize';
import { sequelizeConfig } from 'src/config/sequelize.config';
import { CategoryModule } from './modules/category/category.module';
import { StartTimmingMiddleware } from './common/middlewares/start-timming.middleware';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
import { ExceptionsModule } from './common/exceptions/exceptions.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true, // Makes the ConfigService available globally
        }),
        SequelizeModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService): SequelizeModuleOptions => sequelizeConfig(configService),
        }),
        CategoryModule,
        UserModule,
        AuthModule,
        JwtModule.registerAsync({
            inject: [ConfigService],
            global: true,
            useFactory: (configService: ConfigService) => ({
                secret: configService.get<string>('JWT_ACCESS_SECRET'),
                signOptions: {
                    expiresIn: configService.get<string>('JWT_ACCESS_EXPIRES_IN'),
                }
            }),
        }),
        ExceptionsModule
    ],
})
//sử dụng middleware
export class AppModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(StartTimmingMiddleware)
            .forRoutes({ path: '*', method: RequestMethod.ALL })
    }
}