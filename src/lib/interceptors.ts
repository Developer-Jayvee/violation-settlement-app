import { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { api } from "./axios";
import { useAuthStore } from "../stores/useAuthStore";

api.interceptors.request.use(
	(config: InternalAxiosRequestConfig) => {
		console.log(useAuthStore.getState().accessToken);
		
		const accessToken =
			typeof window !== "undefined"
				? useAuthStore.getState().accessToken
				: null;

		if (accessToken) {
			config.headers.Authorization = `Bearer ${accessToken}`;
		}

		return config;
	},
	(error) => Promise.reject(error),
);

api.interceptors.response.use(
	(response) => response,
	(error: AxiosError) => Promise.reject(error),
);