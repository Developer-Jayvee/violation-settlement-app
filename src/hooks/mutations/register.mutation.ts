import { useMutation } from "@tanstack/react-query";
import { register } from "@/src/services/auth/register.service";
import type { RegisterRequestData } from "@/src/types/auth-request.type";

export const useRegisterMutation = () =>
	useMutation({
		mutationKey: ["register-mutation"],
		mutationFn: (data: RegisterRequestData) => register(data),
	});