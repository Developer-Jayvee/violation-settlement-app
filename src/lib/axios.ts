import axios from "axios";
import { BASE_URL } from "../config/env";



export const api = axios.create({
    baseURL: BASE_URL + '/api',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    // withCredentials: true,
})