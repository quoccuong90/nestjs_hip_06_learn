// src/modules/auth/guards/refresh-token.guard.ts

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TokenExpiredError } from 'jsonwebtoken';

@Injectable()
export class RefreshTokenGuard extends AuthGuard('jwt-refresh') {
    handleRequest(err: any, user: any, info: any) {
        if (info instanceof TokenExpiredError) {
            throw new UnauthorizedException('Refresh token đã hết hạn, vui lòng đăng nhập lại.');
        }

        if (info?.name === 'JsonWebTokenError') {
            throw new UnauthorizedException('Refresh token không hợp lệ.');
        }

        if (err || !user) {
            throw err || new UnauthorizedException('Không xác thực được người dùng (refresh).');
        }

        return user;
    }
}
