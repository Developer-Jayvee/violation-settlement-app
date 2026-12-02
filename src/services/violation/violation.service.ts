import { api } from "@/src/lib/client";
import { APIResponseFormData } from "@/src/types/api-response.type";
import { ViolationModelData } from "@/src/types/models/violation-model.type";


export const getViolationList = async (): Promise<APIResponseFormData<Array<ViolationModelData>>> => {
    const response = await api.get('api/violations/list/');
    return response?.data;
}