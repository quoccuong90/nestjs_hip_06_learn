// src/modules/auth/guards/access-token.guard.ts

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TokenExpiredError } from 'jsonwebtoken';

@Injectable()
export class AccessTokenGuard extends AuthGuard('jwt') {
    handleRequest(err: any, user: any, info: any) {
        if (info instanceof TokenExpiredError) {
            throw new UnauthorizedException('Access token đã hết hạn, vui lòng đăng nhập lại.');
        }

        if (info?.name === 'JsonWebTokenError') {
            throw new UnauthorizedException('Access token không hợp lệ.');
        }

        if (err || !user) {
            throw err || new UnauthorizedException('Không xác thực được người dùng.');
        }

        return user;
    }
}
