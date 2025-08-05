import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { User } from './user.model';
import { Product } from './product.model';
import { Order } from './order.model';

@Table({ tableName: 'reviews' })
export class Reviews extends Model<Reviews> {
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        validate: {
            min: 1,
            max: 5
        }
    })
    rating: number;

    @Column({
        type: DataType.TEXT,
        // allowNull: false,
    })
    comment: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    userId: number;
    @BelongsTo(() => User)
    user: User

    @ForeignKey(() => Product)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    productId: number;
    @BelongsTo(() => Product)
    product: Product

    @ForeignKey(() => Order)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    orderId: number;
    @BelongsTo(() => Order)
    order: Order
}

// rating integer [not null, note: '1-5 *']
//   comment text
//   userId integer [not null, ref: > users.id]
//   productId integer [not null, ref: > products.id]
//   orderId integer [not null, ref: > orders.id]