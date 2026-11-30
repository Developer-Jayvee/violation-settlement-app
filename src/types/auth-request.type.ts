import { z } from "zod";

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(8,'Minimum characters is 8')
})

export type LoginFormData = z.infer<typeof loginSchema>;