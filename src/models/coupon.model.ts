import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { UserCoupons } from './user-coupons.model';


export enum CouponType {
    FIXED = "Cố định",
    PERCENT = "Phần trăm"
}
@Table({ tableName: 'coupons' })
export class Coupon extends Model<Coupon> {

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    code: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name: string;

    @Column({
        type: DataType.TEXT,
    })
    description: string;

    @Column({
        type: DataType.ENUM(...Object.values(CouponType)),
        defaultValue: CouponType.PERCENT,
    })
    type: CouponType;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    value: number;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
    })
    minOrderAmount: number;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    maxUses: number;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
    })
    currentUses: number;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: true
    })
    isActive: boolean;


    @Column({
        type: DataType.DATE,
        allowNull: true,
    })
    validFrom: Date;


    @Column({
        type: DataType.DATE,
        allowNull: true,
    })
    validTo: Date;


    @HasMany(() => UserCoupons)
    userCoupons: UserCoupons[]
}