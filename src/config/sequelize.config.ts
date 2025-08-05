// import {
//     Address,
//     Category,
//     User,
// } from '@/models';

import { Address, Cart, CartItem, CartItemIngredient, Category, Coupon, Ingredient, Order, OrderItemIngredient, OrderItems, Product, ProductVariant, Reviews, User, UserCoupons } from '@/models';
import { ProductIngredient } from '@/models/product-ingredient.model';
import { ConfigService } from '@nestjs/config';
import { SequelizeModuleOptions } from '@nestjs/sequelize';
import { Dialect } from 'sequelize';

export const sequelizeConfig = (configService: ConfigService): SequelizeModuleOptions => ({
    dialect: configService.get<Dialect>('DB_DIALECT') ?? 'postgres',
    host: configService.get<string>('DB_HOST'),
    port: configService.get<number>('DB_PORT'),
    username: configService.get<string>('DB_USERNAME'),
    password: configService.get<string>('DB_PASSWORD'),
    database: configService.get<string>('DB_DATABASE'),
    autoLoadModels: true,
    // synchronize: true,
    logging: false, // true để hiện log SQL
    synchronize: true,
    models: [
        User,
        Address,
        Category,
        Product,
        ProductVariant,
        ProductIngredient,
        Cart,
        CartItem,
        CartItemIngredient,
        OrderItemIngredient,
        Ingredient,
        Order,
        OrderItems,
        Coupon,
        UserCoupons,
        Reviews,
    ]
});
