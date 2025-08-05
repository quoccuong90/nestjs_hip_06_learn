import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { OrderItems } from './order-item.model';
import { Ingredient } from './ingredient.model';

@Table({ tableName: 'order-item-ingredients' })
export class OrderItemIngredient extends Model<OrderItemIngredient> {
    @ForeignKey(() => OrderItems)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    orderItemId: number;
    @BelongsTo(() => OrderItems)
    orderitems: OrderItems

    @ForeignKey(() => Ingredient)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    ingredientId: number;
    @BelongsTo(() => Ingredient)
    ingredient: Ingredient

    @Column({
        type: DataType.INTEGER,
        defaultValue: 1,
    })
    quantity: number;
}