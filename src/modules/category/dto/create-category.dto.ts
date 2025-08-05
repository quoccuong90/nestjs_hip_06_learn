import { BooleanNotRequired, NumberNotRequired, StringRequired } from "@/common/decorators";

export class CreateCategoryDto {

    @StringRequired('Tên danh mục')
    name: string;

    // @IsNumber()
    // @IsNotEmpty({ message: "parentId Không được bỏ trống" })
    // parentId: number;

    // /* @ApiProperty({
    //     required: true
    // })
    // @IsOptional()
    // @IsString()
    // @IsNotEmpty({ message: "mô tả không được bỏ trống" }) */
    @StringRequired('mô tả danh mục')
    description: string;

    @NumberNotRequired('Sắp xếp')
    sortOrder?: number;

    @BooleanNotRequired('Kích hoạt')
    isActive?: boolean;

    @StringRequired('MetaTitle')
    metaTitle: string;

    @StringRequired('metaDescription')
    metaDescription: string;

    @StringRequired('metaKeywords')
    metaKeywords?: string;
}
