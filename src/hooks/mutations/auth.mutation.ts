import { login, verifyToken } from "@/src/services/auth/auth.service";
import { LoginFormData } from "@/src/types/auth-request.type";
import { useMutation } from "@tanstack/react-query";

export const useLoginMutation = () => {
  return useMutation({
    mutationKey: ["login-mutation"],
    mutationFn: (data: LoginFormData) => login(data),
  });
};

export const useVerifyToken = () => {
  return useMutation({
    mutationKey: ['verify-token'],
    mutationFn: (access: string|null) => verifyToken(access)
  })
}
