import { api } from "@/src/lib/client";
import { APIResponseFormData } from "@/src/types/api-response.type";
import { ViolationModelData } from "@/src/types/models/violation-model.type";
import { ViolationFormData } from "@/src/types/violation-request.type";


export const getViolationList = async (): Promise<APIResponseFormData<Array<ViolationModelData>>> => {
    const response = await api.get('violations/list/');
    return response?.data;
}

export const createViolationAPI = async (data: ViolationFormData): Promise<APIResponseFormData> => {
    const response = await api.post('violations/create/',data);
    return response?.data;
}

export const payViolationAPI = async (id : string): Promise<APIResponseFormData> => {
    const response = await api.put(`violations/pay/${id}/`);
    return response?.data;
}