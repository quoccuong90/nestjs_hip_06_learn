import { Table, Column, Model, DataType, BelongsTo, ForeignKey } from 'sequelize-typescript';
import { User } from './user.model';
import { Coupon } from './coupon.model';

@Table({ tableName: 'user-couponss' })
export class UserCoupons extends Model<UserCoupons> {

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: false
    })
    isUses: boolean;


    @Column({
        type: DataType.DATE,
        allowNull: false,
        unique: true
    })
    usedAt: Date;

    @ForeignKey(() => User)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    userId: number;
    @BelongsTo(() => User)
    user: User

    @ForeignKey(() => Coupon)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    counponId: number;
    @BelongsTo(() => Coupon)
    coupon: Coupon

}