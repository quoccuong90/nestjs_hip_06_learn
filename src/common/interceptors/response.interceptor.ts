import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse } from '../interfaces';



@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
    private getDefaultMessage(method: string): string {
        switch (method) {
            case 'GET':
                return 'Lấy dữ liệu thành công !'
            case 'POST':
                return 'Tạo mới thành công !'
            case 'PATCH':
                return 'Cập nhật thành công !'
            case 'DELETE':
                return 'Xóa thành công !'

            default:
                return 'Yêu cầu hoàn thành !'
        }
    }

    intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
        const request = context.switchToHttp().getRequest()

        const startTime = Number(request['startTime']);
        const endTime = Date.now();
        const takenTime = `${endTime - startTime}ms`;

        return next
            .handle()
            .pipe(
                map(data => {
                    if (data && typeof data === 'object' && 'success' in data && 'message' in data) {
                        return data as ApiResponse<T>;
                    }


                    let finalMessage: string = this.getDefaultMessage(request.method)
                    if (data && typeof data === 'object' && 'message' in data) {
                        finalMessage = data.message as string

                        const { message, ...rest } = data
                        data = Object.keys(rest).length > 0 ? rest : undefined
                    }
                    if (data && typeof data === 'object' && 'data' in data) {
                        data = data.data as T
                    }
                    // console.log(data);
                    return {
                        success: true,
                        message: finalMessage,
                        data,
                        date: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false }),
                        path: request.url,
                        takenTime
                    }
                })
            )
    }
}