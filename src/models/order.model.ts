import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { User } from './user.model';
import { Address } from './address.model';
import { OrderItems } from './order-item.model';
import { Reviews } from './reviews.model';

export enum orderStatus {
    PENDING = "Đang chờ",
    CONFIRMED = "Đã xác nhận",
    PREPARING = "Đang chuẩn bị",
    READY = "Sẵn sàng",
    DELIVERED = "Đã giao hàng",
    CANCELLED = "Đã hủy",
}
/* 
    "Thanh toán khi giao hàng"
    "Thanh toán online"
 */
export enum paymentMethod {
    CASH = "Thanh toán khi giao hàng",
    Online = "Thanh toán online",
}
export enum paymentStatus {
    PENDING = "Đang chờ",
    PAID = "Đã Thanh toán",
    FAILED = "Thanh toán thất bại",
    REFUNDED = "Hoàn tiền",
}

@Table({ tableName: 'orders' })
export class Order extends Model<Order> {
    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    invoicCCode: string;

    @Column({
        type: DataType.ENUM(...Object.values(orderStatus)),
        allowNull: false,
        defaultValue: orderStatus.PENDING
    })
    status: orderStatus;

    @Column({
        type: DataType.ENUM(...Object.values(paymentMethod)),
        allowNull: false,
    })
    paymentMethod: paymentMethod;

    @Column({
        type: DataType.ENUM(...Object.values(paymentStatus)),
        allowNull: false,
        defaultValue: paymentStatus.PENDING
    })
    paymentStatus: paymentStatus;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    subTotal: number;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
    })
    deliveryFee: number;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
    })
    discount: number;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    total: number;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
    })
    notes: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    userId: number;
    @BelongsTo(() => User)
    user: User

    @ForeignKey(() => Address)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    addressId: number;
    @BelongsTo(() => Address)
    address: Address

    @HasMany(() => OrderItems)
    orderItems: OrderItems[]

    @HasMany(() => Reviews)
    reviews: Reviews[]
}