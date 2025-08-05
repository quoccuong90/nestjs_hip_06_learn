import { Table, Column, Model, DataType, BelongsTo, ForeignKey } from 'sequelize-typescript';
import { Product } from './product.model';
import { Ingredient } from './ingredient.model';

@Table({ tableName: 'product-ingredients' })
export class ProductIngredient extends Model<ProductIngredient> {

    @Column({
        type: DataType.INTEGER,
        defaultValue: 1,
    })
    quantity: number;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false
    })
    isDefault: boolean;

    @ForeignKey(() => Product)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    productId: number;

    @BelongsTo(() => Product)
    product: Product

    @ForeignKey(() => Ingredient)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    ingredientId: number;

    @BelongsTo(() => Ingredient)
    ingredient: Ingredient
}