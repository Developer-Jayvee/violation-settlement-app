import { UserModelData } from "../models/user-model.type";


export interface AuthState {
    accessToken ?:  string;
    refreshToken ?: string;
    user: null| UserModelData;
    setAuthData : ({ access , refresh , user } : { access ?: string; refresh ?: string; user ?: UserModelData }) => void;
    clearStore: () => void;
}