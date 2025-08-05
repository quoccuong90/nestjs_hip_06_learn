import { StringRequired } from "@/common/decorators"

export class LoginDto {

    @StringRequired('Email')
    email: string

    // @StringRequired('Tên')
    // name: string

    @StringRequired('Mật khẩu')
    password: string
}