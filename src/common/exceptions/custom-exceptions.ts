import { HttpException, HttpStatus } from '@nestjs/common';

/**
 * Ngoại lệ nghiệp vụ — dùng cho các lỗi logic không hợp lệ trong quy trình.
 * Ví dụ: giao dịch vượt giới hạn, không đủ điều kiện, trạng thái không hợp lệ.
 */
export class BusinessException extends HttpException {
    constructor(message: string) {
        super(
            {
                statusCode: HttpStatus.BAD_REQUEST,
                error: 'BusinessException',
                message,
            },
            HttpStatus.BAD_REQUEST,
        );
    }
}

/**
 * Ngoại lệ bị từ chối hành động — dùng khi người dùng không có quyền thực hiện hành động.
 */
export class ForbiddenActionException extends HttpException {
    constructor(message = 'Hành động này bị từ chối') {
        super(
            {
                statusCode: HttpStatus.FORBIDDEN,
                error: 'ForbiddenAction',
                message,
            },
            HttpStatus.FORBIDDEN,
        );
    }
}

/**
 * Ngoại lệ không tìm thấy dữ liệu — dùng khi không tìm thấy tài nguyên.
 */
export class NotFoundException extends HttpException {
    constructor(message = 'Không tìm thấy dữ liệu') {
        super(
            {
                statusCode: HttpStatus.NOT_FOUND,
                error: 'NotFoundException',
                message,
            },
            HttpStatus.NOT_FOUND,
        );
    }
}

/**
 * Ngoại lệ chưa xác thực — dùng khi người dùng chưa đăng nhập hoặc token không hợp lệ.
 */
export class UnauthorizedActionException extends HttpException {
    constructor(message = 'Bạn không được phép truy cập') {
        super(
            {
                statusCode: HttpStatus.UNAUTHORIZED,
                error: 'UnauthorizedAction',
                message,
            },
            HttpStatus.UNAUTHORIZED,
        );
    }
}

/**
 * Ngoại lệ trùng lặp dữ liệu — dùng khi tài nguyên đã tồn tại (VD: email đã đăng ký).
 */
export class ConflictException extends HttpException {
    constructor(message = 'Dữ liệu đã tồn tại') {
        super(
            {
                statusCode: HttpStatus.CONFLICT,
                error: 'ConflictException',
                message,
            },
            HttpStatus.CONFLICT,
        );
    }
}

/**
 * Ngoại lệ vượt giới hạn — dùng khi người dùng gửi quá nhiều request (rate limiting).
 */
export class TooManyRequestsException extends HttpException {
    constructor(message = 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.') {
        super(
            {
                statusCode: HttpStatus.TOO_MANY_REQUESTS,
                error: 'TooManyRequests',
                message,
            },
            HttpStatus.TOO_MANY_REQUESTS,
        );
    }
}

/**
 * Ngoại lệ hệ thống — lỗi không xác định, dùng khi gặp vấn đề nội bộ không rõ nguyên nhân.
 */
export class InternalServerErrorException extends HttpException {
    constructor(message = 'Lỗi hệ thống. Vui lòng thử lại sau.') {
        super(
            {
                statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
                error: 'InternalServerError',
                message,
            },
            HttpStatus.INTERNAL_SERVER_ERROR,
        );
    }
}
