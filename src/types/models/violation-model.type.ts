import { ViolationTypes } from "../violation-types.type";
import { UserModelData } from "./user-model.type";


export interface ViolationModelData {
    user: UserModelData;
    type: ViolationTypes;
    amount: number;
    violation_date: string;

}