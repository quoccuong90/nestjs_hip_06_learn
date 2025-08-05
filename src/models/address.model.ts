import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { User } from './user.model';
import { Order } from './order.model';

@Table({ tableName: 'addresses' })
export class Address extends Model<Address> {
    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    street: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    ward: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    city: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    district: string;

    @Column({
        type: DataType.FLOAT,
        defaultValue: 0.0,
        allowNull: false,
    })
    longitude: number;

    @Column({
        type: DataType.FLOAT,
        defaultValue: 0.0,
        allowNull: false,
    })
    latitude: number;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false
    })
    isDefault: boolean;

    @ForeignKey(() => User)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    userId: number;

    @BelongsTo(() => User)
    user: User

    @HasMany(() => Order)
    orders: Order[]
}