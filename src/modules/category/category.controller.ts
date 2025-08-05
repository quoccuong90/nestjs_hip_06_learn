import { JwtGuard } from './../auth/guards/jwt.guard';
import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiBearerAuth()
@ApiTags('Danh mục')
@Controller('category')
export class CategoryController {
    constructor(private readonly categoryService: CategoryService) { }

    @ApiResponse({
        status: HttpStatus.CREATED,
        description: 'Danh mục đã được tạo thành công !'
    })
    @ApiResponse({
        status: HttpStatus.BAD_REQUEST,
        description: 'Danh mục đã tồn tại !'
    })
    @ApiResponse({
        status: HttpStatus.CONFLICT,
        description: 'Slug bị trùng !'
    })
    @ApiOperation({ summary: 'Tạo mới danh mục (Admin only)' })

    @Post('create')
    async createCategory(@Body() createCategoryDto: CreateCategoryDto) {
        return await this.categoryService.create(createCategoryDto as any);
    }

    @UseGuards(JwtGuard)
    @Get()
    async getAllCategories(@Req() req: any) {
        console.log(req.user);
        return await this.categoryService.findAll()
    }

    @Get(':id')
    async getCategoryById(@Param('id', ParseIntPipe) id: number) {
        return await this.categoryService.findOne(id);
    }

    @Patch('update/:id')
    async update(@Param('id') id: number, @Body() updateCategoryDto: UpdateCategoryDto) {
        return await this.categoryService.update(id, updateCategoryDto);
    }

    @Delete(':id')
    async delete(@Param('id') id: number) {
        return await this.categoryService.delete(id);
    }
}
