import { CreateCategoryDto } from './dto/create-category.dto';
import { Category } from '@/models';
import { Helpers } from '@/ultils/helpers';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
    constructor(
        @InjectModel(Category) private readonly categoryModel: typeof Category
    ) { }

    async create(CreateCategoryDto: CreateCategoryDto) {
        const alreadyExits = await this.categoryModel.findOne({
            where: {
                slug: Helpers.makeSlugFromString(CreateCategoryDto.name)
            }
        })
        if (alreadyExits) throw new BadRequestException("Danh mục đã tồn tại đường dẫn này.")

        const data = await this.categoryModel.create(CreateCategoryDto as any)
        return {
            message: `Danh mục '${data.dataValues.name}' đã tạo thành công ! `,
        }
    }

    // private checkSlugExits = async (slug: string) => {
    //     const alreadyExits = await this.categoryModel.findOne({
    //         where: {
    //             slug: Helpers.makeSlugFromString(slug)
    //         }
    //     })
    //     return alreadyExits ? true : false;
    // }

    async findAll() {
        return await this.categoryModel.findAll({
            where: {
                isActive: true
            },
            order: [['sortOrder', 'ASC']],
            attributes: {
                exclude: ['crateedAt', 'updatedAt'],
                // include: []
            }
        })
    }

    async findOne(id: number) {
        return await this.categoryModel.findByPk(id, {
            attributes: { exclude: ['createdAt', 'updatedAt'] },
        })
    }


    async update(id: number, updateCategoryDto: UpdateCategoryDto) {
        if (Object.keys(updateCategoryDto).length === 0) {
            throw new BadRequestException('Không có dữ liệu để cập nhật');
        }
        const category = await this.categoryModel.findByPk(id);
        if (!category) throw new BadRequestException("Không tồn tại danh mục! ")

        await category.update(updateCategoryDto);
        const updated = await this.categoryModel.findByPk(id, {
            attributes: { exclude: ['createdAt', 'updatedAt'] },
        })
        return { message: `Cập nhật danh mục thành công!`, data: updated };
    }


    async delete(id: number) {
        const deleted = await this.categoryModel.destroy({ where: { id } });

        if (!deleted) {
            throw new NotFoundException(`Category with id ${id} not found`);
        }

        return { message: `Category with id: ${id} deleted.` };
    }

}

