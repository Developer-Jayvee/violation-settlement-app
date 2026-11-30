

export interface APIResponseFormData<D = any ,E = Error|any|null> {
    data: D;
    status: boolean;
    message: string;
    error: E;
}