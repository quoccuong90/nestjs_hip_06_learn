import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { Product } from './product.model';
import { OrderItems } from './order-item.model';
import { CartItem } from './cart-item.model';

export enum ProductVariantSize {
    SMALL = '15cm',
    MEDIUM = '20cm',
    LARGE = '30cm',
}
export enum ProductVariantType {
    THIN = 'Mỏng',
    NORMAL = 'Bình thường',
    THICK = 'Dày',
}
@Table({ tableName: 'product-variants' })
export class ProductVariant extends Model<ProductVariant> {
    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name: string;

    @Column({
        type: DataType.ENUM(...Object.values(ProductVariantSize)),
        allowNull: false,
    })
    size: ProductVariantSize;

    @Column({
        type: DataType.ENUM(...Object.values(ProductVariantType)),
        allowNull: false,
    })
    type: ProductVariantType;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
    })
    modifiedPrice: number;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: true
    })
    isActive: boolean;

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

    @ForeignKey(() => Product)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    productId: number;
    @BelongsTo(() => Product)
    product: Product

    @HasMany(() => OrderItems)
    orderItems: OrderItems[]

    @HasMany(() => CartItem)
    cartItems: CartItem[]
}