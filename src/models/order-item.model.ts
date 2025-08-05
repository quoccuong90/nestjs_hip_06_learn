import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { Order } from './order.model';
import { Product } from './product.model';
import { ProductVariant } from './product-variant.model';
import { OrderItemIngredient } from './order-item-ingredient.model';


@Table({ tableName: 'order-item' })
export class OrderItems extends Model<OrderItems> {
    @Column({
        type: DataType.INTEGER,
        defaultValue: 1,
    })
    quantity: number;

    @ForeignKey(() => Order)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    orderId: number;
    @BelongsTo(() => Order)
    order: Order

    @ForeignKey(() => Product)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    productId: number;
    @BelongsTo(() => Product)
    product: Product

    @ForeignKey(() => ProductVariant)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    variantId: number;
    @BelongsTo(() => ProductVariant)
    productProductVariant: ProductVariant



    @HasMany(() => OrderItemIngredient)
    ingrediens: OrderItemIngredient[]
}

