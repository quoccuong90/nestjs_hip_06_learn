import { StringRequired } from '@/common/decorators';

export class createUserDto {
    @StringRequired('Tên khách hàng')
    name: string;

    @StringRequired('Email')
    email: string;

    @StringRequired('Mật khẩu')
    password: string;
}