import { Table, Column, Model, DataType, BelongsTo, ForeignKey } from 'sequelize-typescript';
import { CartItem } from './cart-item.model';
import { Ingredient } from './ingredient.model';

@Table({ tableName: 'cart-item-ingredients' })
export class CartItemIngredient extends Model<CartItemIngredient> {
    @Column({
        type: DataType.INTEGER,
        defaultValue: 1,
    })
    quantity: number;

    @ForeignKey(() => CartItem)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    cartItemId: number;
    @BelongsTo(() => CartItem)
    cartItems: CartItem

    @ForeignKey(() => Ingredient)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    ingredientId: number;
    @BelongsTo(() => Ingredient)
    Ingredients: Ingredient
}