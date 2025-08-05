export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: string;
    date?: Date | string;
    path?: string;
    takenTime?: string
    //   takenTime -->middleware
}