
interface ResError{
    success: false;
    message: string;
    userErrors?: { path: PropertyKey[]; message: string }[]
}

export type ApiResponse<SuccessType> =
    ({ success: true } & SuccessType)
    | ResError
