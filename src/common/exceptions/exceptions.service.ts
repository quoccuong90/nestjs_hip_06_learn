import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Service xử lý ghi log ngoại lệ vào file nếu được bật qua cấu hình LOG_FILE_CONFIG
 */
@Injectable()
export class ExceptionsService {
    private readonly logger = new Logger(ExceptionsService.name);
    private readonly shouldLog: boolean;
    private readonly logFilePath: string;

    constructor(private readonly configService: ConfigService) {
        // Đọc cấu hình từ biến môi trường LOG_FILE_ENABLE
        const logFileConfig = this.configService.get<string>('LOG_FILE_ENABLE');
        this.shouldLog = logFileConfig?.toLowerCase() === 'true';

        // Đường dẫn file log (mặc định: logs/exceptions.log)
        this.logFilePath = path.join(__dirname, '..', '..', 'logs', 'exceptions.log');
        // private readonly logPath = path.join(__dirname, '../../logs', 'errors.log');

        // Tạo thư mục nếu chưa tồn tại
        if (this.shouldLog) {
            const dir = path.dirname(this.logFilePath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
        }
    }

    /**
     * Ghi log lỗi vào file nếu được bật trong .env
     * @param message Thông điệp lỗi
     * @param stack Stack trace (nếu có)
     */
    logExceptionToFile(message: string, stack?: string) {
        // console.log(this.shouldLog, 'LOG_FILE_ENABLE');
        if (!this.shouldLog) return;
        const timestamp = new Date().toISOString();
        const log = `[${timestamp}] MESSAGE: ${message}\n${stack ? `STACK: ${stack}\n` : ''}\n`;

        try {
            fs.appendFileSync(this.logFilePath, log, 'utf8');
        } catch (error) {
            this.logger.error('Không thể ghi log vào file:', error);
        }
    }

    /**
     * Ghi log thông báo lỗi vào console (dùng chung nếu cần)
     */
    logToConsole(message: string, trace?: string) {
        this.logger.error(message, trace);
    }
}
