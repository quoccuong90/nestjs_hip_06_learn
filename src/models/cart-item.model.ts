import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { Cart } from './cart.model';
import { Product } from './product.model';
import { ProductVariant } from './product-variant.model';
import { CartItemIngredient } from './cart-item-ingredient.model';

@Table({ tableName: 'cart-items' })
export class CartItem extends Model<CartItem> {

    @Column({
        type: DataType.INTEGER,
        defaultValue: 1,
    })
    quantity: number;

    @ForeignKey(() => Cart)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    cartId: number;
    @BelongsTo(() => Cart)
    cart: Cart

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
    productVariant: ProductVariant

    @HasMany(() => CartItemIngredient)
    cartItemIngredients: CartItemIngredient[]
}