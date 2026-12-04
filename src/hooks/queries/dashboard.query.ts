import { dashboardStatusAPI } from "@/src/services/dashboard/dashboard.service";
import { useQuery } from "@tanstack/react-query";


export const useDashboardCounts = () => {
    return useQuery({
        queryKey: ['dashboard-counts'],
        queryFn: dashboardStatusAPI
    })
}