
import { ForbiddenActionException, UnauthorizedActionException } from '@/common/exceptions/custom-exceptions';
import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { TokenExpiredError } from '@nestjs/jwt';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtGuard extends AuthGuard('jwt') {
    handleRequest(err: any, user: any, info: any, context: ExecutionContext, status?: any) {
        // handleRequest(err, user, info) {s
        // You can throw an exception based on either "info" or "err" arguments
        // console.log({ info, user, err, status });

        // Token hết hạn
        if (info instanceof TokenExpiredError) {
            throw new UnauthorizedActionException('Token đã hết hạn, vui lòng đăng nhập lại.');
        }

        // Token sai, không decode được
        if (info?.name === 'JsonWebTokenError') {
            throw new UnauthorizedActionException('Token không hợp lệ.');
        }

        // Lỗi không xác định hoặc không có user
        if (err || !user) {
            throw err || new ForbiddenActionException('Không xác thực được người dùng.');
        }
        return user;
    }
}

