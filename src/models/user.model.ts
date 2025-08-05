import { Table, Column, Model, DataType, HasMany, HasOne, BeforeValidate } from 'sequelize-typescript';
import { Address } from './address.model';
import { Order } from './order.model';
import { Cart } from './cart.model';
import { UserCoupons } from './user-coupons.model';
import * as bcrypt from 'bcryptjs';
import { Reviews } from './reviews.model';

export enum UserRoles {
    ADMIN = 'ADMIN',
    CUSTOMER = 'CUSTOMER',
}
@Table({ tableName: 'users' })
export class User extends Model<User> {
    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    email: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        // unique: true
    })
    name: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        // unique: true
    })
    password: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
        // unique: true
    })
    phone: string;

    @Column({
        type: DataType.ENUM(...Object.values(UserRoles)),
        allowNull: false,
        defaultValue: UserRoles.CUSTOMER
    })
    role: UserRoles;

    @Column({
        type: DataType.STRING,
        allowNull: true,
        // unique: true
    })
    provider: string;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: true
    })
    isActive: boolean;

    //relation ship
    @HasMany(() => Address)
    addresses: Address[]

    @HasMany(() => Order)
    Orders: Order[]

    @HasOne(() => Cart)
    cart: Cart

    @HasMany(() => UserCoupons)
    userCoupons: UserCoupons[]

    @HasMany(() => Reviews)
    reviews: Reviews[]

    comparePassword(password: string) {
        const { password: passwordInDb } = this.get({ plain: true })
        return bcrypt.compareSync(password, passwordInDb)
    }

    getUserWitoutPassword() {
        const { password: _, ...rest } = this.get({ plain: true })
        return rest;
    }

    @BeforeValidate
    static async hashPassword(user: User) {
        const password = user.get('password')
        if (user.isNewRecord && password) {
            const salt = await bcrypt.genSalt(10);
            // logic khi tạo mới (create)
            const hashedPassword = await bcrypt.hash(password, salt);

            user.setDataValue('password', hashedPassword)
        }
    }
}