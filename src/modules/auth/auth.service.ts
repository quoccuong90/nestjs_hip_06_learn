import { JwtService } from '@nestjs/jwt';
import { UserService } from './../user/user.service';
import { BadRequestException, Injectable } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService
    ) { }

    // async validateUser(email: string, password: string) {
    //     return await this.userService.validateUser(email, password)
    // }

    async login({ id, role }) {
        // console.log(user);
        const accessToken = await this.jwtService.signAsync({ id, role })
        return { message: 'Login thành công !', accessToken }
    }
}
