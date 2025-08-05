import { Table, Column, Model, DataType, HasMany, BeforeUpdate, BeforeCreate, BeforeValidate } from 'sequelize-typescript';
import { Product } from './product.model';
import { Helpers } from '@/ultils/helpers';

@Table({
    tableName: 'categories',
    timestamps: true,
    // paranoid: true, // bật soft delete
})
export class Category extends Model<Category> {
    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    name: string;

    // @Column({
    //     type: DataType.INTEGER,
    //     defaultValue: 0,
    // })
    // parentId: number;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    slug: string;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
    })
    description: string;

    @Column({
        type: DataType.DECIMAL,
        defaultValue: 0.0,
    })
    sortOrder: number;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: true
    })
    isActive: boolean;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    metaTitle: string;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
        unique: true
    })
    metaDescription: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    metaKeywords: string;

    // @DeletedAt
    // declare deletedAt: Date; // cần có để soft delete hoạt động

    //Relation ship
    @HasMany(() => Product)
    products: Product[]

    @BeforeValidate
    public static toSeoSlug(newCategory: Category) {
        if (newCategory.isNewRecord && newCategory.changed('name')) {
            newCategory.setDataValue('slug', Helpers.makeSlugFromString(newCategory.dataValues.name))
        }
    }

    @BeforeUpdate
    public static updateSeoSlug(category: Category) {
        if (category.changed('name')) {
            category.setDataValue('slug', Helpers.makeSlugFromString(category.dataValues.name))
        }
    }
}