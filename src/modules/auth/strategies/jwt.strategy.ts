import { ConfigService } from '@nestjs/config';

import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

/* @Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly configService: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get<string>('JWT_ACCESS_SECRET') as string,
        });
    }

    async validate(payload: any) {
        // console.log({ payload });
        return { uid: payload.id, role: payload.role }; //trả về lại cho thằng AuthGuard
    }
} */

// jwt.strategy.ts
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(config: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: config.get<string>('JWT_ACCESS_SECRET') as string,
        });
    }

    async validate(payload: any) {
        return { uid: payload.id, role: payload.role }; //trả về lại cho thằng AuthGuard // hoặc fetch user từ DB
    }
}

// jwt-refresh.strategy.ts
@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
    constructor(config: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: config.get<string>('JWT_REFRESH_EXPIRES_IN') as string,
        });
    }

    async validate(payload: any) {
        return { uid: payload.id, role: payload.role }; //trả về lại cho thằng AuthGuard
    }
}
