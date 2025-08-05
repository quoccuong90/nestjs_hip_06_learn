import { Table, Column, Model, DataType, BelongsTo, ForeignKey, HasMany } from 'sequelize-typescript';
import { User } from './user.model';
import { CartItem } from './cart-item.model';

export enum cartsStatus {
    ACTIVE = "đang hoạt động",
    ORDERED = "đã đặt hàng",
    ABANDONED = "đã bỏ dở",
}
@Table({ tableName: 'carts' })
export class Cart extends Model<Cart> {
    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    session_id: string;

    @Column({
        type: DataType.ENUM(...Object.values(cartsStatus)),
        allowNull: false,
    })
    status: cartsStatus;

    @ForeignKey(() => User)
    @Column({
        type: DataType.INTEGER,
        allowNull: true,
    })
    userId: number;
    @BelongsTo(() => User)
    user: User

    @HasMany(() => CartItem)
    cartItems: CartItem[]
}