import { createViolationAPI } from "@/src/services/violation/violation.service";
import { ViolationFormData } from "@/src/types/violation-request.type";
import { useMutation } from "@tanstack/react-query";


export const useCreateViolationMutation = () => {
    return useMutation({
        mutationKey: ['create-violation'],
        mutationFn: (data: ViolationFormData) => createViolationAPI(data)
    })
}