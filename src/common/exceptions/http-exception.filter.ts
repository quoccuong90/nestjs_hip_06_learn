import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';

/** Filter xử lý riêng lỗi HttpException */
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        const status = exception.getStatus();
        const res = exception.getResponse();

        const message =
            typeof res === 'string'
                ? res
                : (res as any)?.message || (res as any)?.error || 'Lỗi không xác định';

        const error =
            typeof res === 'object' && Array.isArray((res as any)?.message)
                ? (res as any)?.message
                : null;

        response.status(status).json({
            success: false,
            statusCode: status,
            message: Array.isArray(message) ? 'Dữ liệu không hợp lệ' : message,
            ...(error && { error }),
            timestamp: new Date().toLocaleString('vi-VN', {
                timeZone: 'Asia/Ho_Chi_Minh',
                hour12: false,
            }),
            path: request.url,
        });
    }
}
