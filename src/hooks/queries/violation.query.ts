import { getViolationList } from "@/src/services/violation/violation.service";
import { useQuery } from "@tanstack/react-query";


export const useViolationQueryList = () => useQuery({
    queryKey:['violation-list'],
    queryFn: getViolationList
})