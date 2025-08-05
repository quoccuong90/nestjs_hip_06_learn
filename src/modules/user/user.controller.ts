import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from './dto/create-user.dto';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get()
    async getAllCategories() {
        return await this.userService.findAll()
    }

    @Post('register')
    async register(@Body() createUserDto: createUserDto) {
        return await this.userService.register(createUserDto);
    }
}
