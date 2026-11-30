import { z } from "zod";

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(8,'Minimum characters is 8')
})

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
    .object({
        first_name: z.string().min(2, "Enter at least 2 characters."),
        last_name: z.string().min(2, "Enter at least 2 characters."),
        contact_number: z.string().min(1, "Enter your contact number.").max(12, "Use at most 12 characters."),
        email: z.email("Enter a valid email address."),
        address: z.string().min(1, "Enter your address.").max(255, "Use at most 255 characters."),
        license_number: z.string().min(1, "Enter your license number.").max(50, "Use at most 50 characters."),
        password: z.string().min(8, "Password must be at least 8 characters."),
        confirmPassword: z.string().min(1, "Confirm your password."),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match.",
        path: ["confirmPassword"],
    });

export type RegisterFormData = z.infer<typeof registerSchema>;
export type RegisterRequestData = Omit<RegisterFormData, "confirmPassword">;