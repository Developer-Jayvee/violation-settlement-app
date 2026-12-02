import { UserModelData } from "./models/user-model.type";


export interface APIResponseFormData<D = any ,E = Error|any|null> {
    data: D;
    status: boolean;
    message: string;
    error: E;
}

export interface LoginResponseData {
    user : UserModelData;
    tokens: {
        refresh: string;
        access: string;
    }
}