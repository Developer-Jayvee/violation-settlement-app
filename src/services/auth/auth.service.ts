import { api } from "@/src/lib/client";
import { APIResponseFormData, LoginResponseData } from "@/src/types/api-response.type";
import { LoginFormData } from "@/src/types/auth-request.type";


export const login = async (data: LoginFormData): Promise<APIResponseFormData<LoginResponseData>> => {
    const response = await api.post('auth/login/',data);
    return response?.data
}

export const verifyToken = async (access : string | null) => {
    const data = { token : access };
    const response = await api.post('auth/token/verify/',data);
    return response?.data;
}