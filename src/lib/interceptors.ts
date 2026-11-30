import { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { api } from "./axios";

api.interceptors.request.use(
	(config: InternalAxiosRequestConfig) => {
		const accessToken =
			typeof window !== "undefined"
				? window.localStorage.getItem("access_token")
				: null;

		if (accessToken) {
			config.headers.Authorization = `Bearer ${accessToken}`;
		}

		return config;
	},
	(error) => Promise.reject(error),
);

api.interceptors.response.use(
	(response) => response?.data,
	(error: AxiosError) => Promise.reject(error),
);