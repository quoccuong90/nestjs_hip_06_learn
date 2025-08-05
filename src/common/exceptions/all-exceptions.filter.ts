import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ExceptionsService } from './exceptions.service';
import { BusinessException, ConflictException, ForbiddenActionException, NotFoundException, TooManyRequestsException, UnauthorizedActionException } from './custom-exceptions';

/**
 * Filter xử lý tất cả lỗi không được catch riêng ở controller/service.
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    private readonly logger = new Logger(AllExceptionsFilter.name);

    constructor(
        private readonly exceptionsService: ExceptionsService,
    ) { }

    /**
     * Xử lý lỗi toàn cục — gửi phản hồi lỗi chuẩn hóa.
     */
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        // Tính thời gian xử lý request
        const startTime = Number(request['startTime']);
        const endTime = Date.now();
        const takenTime = `${endTime - startTime}ms`;

        // Mặc định lấy status từ HttpException, nếu không thì lỗi 500
        // const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

        let status = HttpStatus.INTERNAL_SERVER_ERROR;

        let message: string | object = 'Có lỗi xảy ra !';
        let error: any = null;

        // Nếu là HttpException thì lấy message cụ thể
        if (exception instanceof HttpException) {
            status = exception.getStatus();
            const exceptionResponse = exception.getResponse();

            if (typeof exceptionResponse === 'string') {
                message = exceptionResponse;
            } else if (typeof exceptionResponse === 'object') {
                const resObj = exceptionResponse as Record<string, any>;
                message = resObj.message || resObj.error || 'Loi he thong';
                if (Array.isArray(resObj.message)) {
                    message = 'Dữ liệu không hợp lệ';
                    error = resObj.message;
                }
            }

            // ✅ Ghi log lỗi nghiệp vụ hoặc logic người dùng
            if (
                exception instanceof BusinessException ||
                exception instanceof ForbiddenActionException ||
                exception instanceof UnauthorizedActionException ||
                exception instanceof NotFoundException ||
                exception instanceof ConflictException ||
                exception instanceof TooManyRequestsException
            ) {
                this.logger.warn(`[${status}] ${message}`);
            } else {
                this.logger.error(`[${status}] ${message}`, (exception as any)?.stack);
            }

        } else if (exception instanceof Error) {
            // console.log(exception);
            // ✅ Các lỗi khác không phải HttpException
            // message = 'Hệ thống đang có lỗi !';
            message = exception.message;
            // this.logger.error(exception.stack);
            this.logger.error(`[${status}] ${exception.message}`, exception.stack);

            // Ghi log qua ExceptionsService
            // this.exceptionsService.logExceptionToFile(exception.message, exception.stack);
        }
        // console.log(this.loggerConfig.isLogToFile(), 'config áda');
        // // Ghi log qua ExceptionsService
        // this.exceptionsService.logException(exception);

        // Gửi response lỗi chuẩn hóa
        response.status(status).json({
            success: false,
            // statusCode: status,
            message,
            ...(error && { error }),
            timestamp: new Date().toLocaleString('vi-VN', {
                timeZone: 'Asia/Ho_Chi_Minh',
                hour12: false,
            }),
            path: request.url,
            takenTime,
        });
    }
}
