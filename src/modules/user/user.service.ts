import { User } from '@/models';
import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcryptjs';
import { createUserDto } from './dto/create-user.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {
    constructor(
        @InjectModel(User) private readonly userModel: typeof User,
        private readonly jwtService: JwtService) { }

    async findAll() {
        return await this.userModel.findAll({
            where: {
                isActive: true
            },
            order: [['id', 'ASC']],
            attributes: {
                exclude: ['createdAt', 'updatedAt', 'password'],
                // include: []
            }
        })
    }

    async finByEmail(email: string) {
        return await this.userModel.findOne({ where: { email } });
    }

    async validateUser(email: string, password: string) {
        const user = await this.finByEmail(email)
        if (!user) throw new UnauthorizedException('Sai email hoặc mật khẩu');

        const isCorrectPassword = user.comparePassword(password);
        if (!isCorrectPassword) throw new UnauthorizedException('Sai email hoặc mật khẩu');

        //trả về 1 access token (JWT)
        const plainUser = user.toJSON()
        return { id: plainUser.id, role: plainUser.role };
        // console.log({ plainUser });
        // const accessToken = await this.jwtService.signAsync({ id: plainUser.id, email, role: plainUser.role })
        // return { message: 'Đăng nhập thành công', data: accessToken }
    }

    async decodeToken(token: string) {
        return this.jwtService.verify(token);
    }

    async register(createUserDto: createUserDto) {

        const alreadyExits = await this.finByEmail(createUserDto.email)
        if (alreadyExits) throw new BadRequestException('Tài khoản đã được đăng ký.')

        await this.userModel.create(createUserDto as any);
        return { message: 'Đã tạo thành công.' }
    }
}
