import { Module } from '@nestjs/common';
import { AllExceptionsFilter } from './all-exceptions.filter';
import { ExceptionsService } from './exceptions.service';

@Module({
    providers: [AllExceptionsFilter, ExceptionsService],
    exports: [AllExceptionsFilter, ExceptionsService],
})
export class ExceptionsModule { }
