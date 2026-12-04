import { ViolationTypes } from "../violation-types.type";
import { UserModelData } from "./user-model.type";


export interface ViolationModelData<U = UserModelData> {
    id ?: string;
    user ?: U;
    type: ViolationTypes;
    amount: number;
    violation_date: string;
    paid_at: string;
    is_paid: boolean;

}