import { api } from "@/src/lib/client";
import { APIResponseFormData } from "@/src/types/api-response.type";


export const dashboardStatusAPI = async (): Promise<APIResponseFormData<unknown>> => {
    const response = await api.get('dashboard/counts/');
    return response?.data;
}