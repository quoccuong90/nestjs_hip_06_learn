import { UserService } from './../../user/user.service';
import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy, 'local') {
    constructor(private readonly userService: UserService) {
        super({
            usernameField: "email"
        });
    }

    async validate(email: string, password: string): Promise<object> {
        return await this.userService.validateUser(email, password);
        // return cái j thì cái đó sẽ đc thằng passport gắn lên req.user
    }
}