import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { Category } from './category.model';
import { OrderItems } from './order-item.model';
import { CartItem } from './cart-item.model';
import { Reviews } from './reviews.model';

@Table({ tableName: 'products' })
export class Product extends Model<Product> {
    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    name: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    slug: string;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
    })
    description: string;

    @Column({
        type: DataType.DECIMAL,
        defaultValue: 0.0,
    })
    sortOrder: string;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: true
    })
    isActive: boolean;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    basePrice: number;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    imageUrl: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    imageMulti: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false
    })
    isFeatured: boolean;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    metaTitle: string;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
        unique: true
    })
    metaDescription: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    metaKeywords: string;

    @ForeignKey(() => Category)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    categoryId: number;

    @BelongsTo(() => Category)
    category: Category

    @HasMany(() => OrderItems)
    orderItems: OrderItems[]

    @HasMany(() => CartItem)
    cartItems: CartItem[]

    @HasMany(() => Reviews)
    reviews: Reviews[]
}