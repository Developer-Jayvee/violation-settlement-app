import { api } from "@/src/lib/client";
import { APIResponseFormData } from "@/src/types/api-response.type";
import { LoginFormData } from "@/src/types/auth-request.type";


export const login = async (data: LoginFormData): Promise<APIResponseFormData> => {
    const response = await api.post('auth/login/',data);
    return response?.data
}