// src/common/middleware/logger.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class StartTimmingMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        req['startTime'] = Date.now()
        // console.log(`[Request] ${req.method} ${req.originalUrl}`);
        next();
    }
}
