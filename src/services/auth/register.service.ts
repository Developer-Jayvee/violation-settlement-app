import { api } from "@/src/lib/client";
import type { RegisterRequestData } from "@/src/types/auth-request.type";

interface RegisterResponse {
	message?: string;
}

export const register = async (data: RegisterRequestData): Promise<RegisterResponse> => {
	const response = await api.post<RegisterResponse>("auth/register/", data);
	return response.data;
};