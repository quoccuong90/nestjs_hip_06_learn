import { applyDecorators } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export const StringRequired = (name: string) => applyDecorators(
    ApiProperty({ required: true }),
    IsString({ message: `${name} bắt buộc phải là chuỗi` }),
    IsNotEmpty({ message: `${name} không được bỏ trống` })
)

export const StringNotRequired = (name: string) => applyDecorators(
    ApiProperty({ required: false }),
    IsString({ message: `${name} bắt buộc phải là chuỗi` }),
    IsOptional()
)

export const NumberNotRequired = (name: string) => applyDecorators(
    ApiProperty({ required: false }),
    IsOptional(),
    Type(() => Number),
    IsNumber({}, { message: `${name} phải là một số!` })
)

export const BooleanNotRequired = (name: string) => applyDecorators(
    ApiProperty({ required: false }),
    IsOptional(),
    Type(() => Boolean),
    IsBoolean({ message: `${name} phải là true/false!` })
)


