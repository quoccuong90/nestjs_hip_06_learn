import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiResponse } from '../interfaces';

@Catch() // Không truyền gì => bắt tất cả lỗi
export class AllExceptionsFilter implements ExceptionFilter {
    private readonly logger = new Logger(AllExceptionsFilter.name);
    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        const startTime = Number(request['startTime']);
        const endTime = Date.now();
        const takenTime = `${endTime - startTime}ms`;
        // let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let status: number = 500;
        let message: string = 'Có lỗi xảy ra !';
        let error: any

        // Nếu là lỗi HTTP (BadRequest, NotFound, v.v.)
        if (exception instanceof HttpException) {
            // Lỗi có chủ đích (Biết trước - lỗi Http)
            status = exception.getStatus();
            const exceptionResponse = exception.getResponse();
            if (typeof exceptionResponse === 'string') {
                message = exceptionResponse;
            } else if (typeof exceptionResponse === 'object') {
                const exceptionResponseObj = exceptionResponse as Record<string, any>;
                message = exceptionResponseObj.message || exceptionResponseObj.error
                    || 'Có lỗi xảy ra .';
                //Lỗi validate DTO
                if (Array.isArray(exceptionResponseObj.message)) {
                    message = 'Dữ liệu không hợp lệ';
                    error = exceptionResponseObj.message
                }
            }
            // console.log(exception);

        }
        else if (exception instanceof Error) {
            //Lỗi ngoài ý muốn
            status = HttpStatus.INTERNAL_SERVER_ERROR
            message = 'Hệ thống đang có lỗi !';
            this.logger.error(exception);

        }


        const errResponse: ApiResponse<any> = {
            success: false,
            message,
            ...(error && { error }),
            date: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false }),
            path: request.url,
            takenTime
        }
        response.status(status).json(errResponse);
    }
}
