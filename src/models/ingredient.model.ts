import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { Category } from './category.model';
import { OrderItemIngredient } from './order-item-ingredient.model';
import { CartItemIngredient } from './cart-item-ingredient.model';

@Table({ tableName: 'ingredients' })
export class Ingredient extends Model<Ingredient> {
    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    name: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    imageUrl: string;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
    })
    description: string;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
    })
    price: number;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: true
    })
    isActive: boolean;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
    })
    isRequired: boolean;

    @ForeignKey(() => Category)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    categoryId: number;

    @BelongsTo(() => Category)
    category: Category

    @HasMany(() => OrderItemIngredient)
    ingredients: OrderItemIngredient[]

    @HasMany(() => CartItemIngredient)
    cartItemIngredients: CartItemIngredient[]
}