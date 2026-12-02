import { UserModelData } from "../models/user-model.type";


export interface AuthState {
    accessToken : null| string;
    refreshToken : null | string;
    user: null| UserModelData;
    setAuthData : ({ access , refresh , user } : { access ?: string; refresh ?: string; user ?: UserModelData }) => void;
    clearStore: () => void;
}