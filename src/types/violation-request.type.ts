import { z } from "zod";

export const violationSchema = z.object({
    type: z.enum(["TV","IP"]),
    amount: z.number({ error: "Violation amount is required." }).positive("Violation amount must be greater than zero."),
    violation_date: z
        .string()
        .min(1, "Violation date is required.")
        .refine((value) => /^\d{4}-\d{2}-\d{2}$/.test(value), {
            message: "Enter a valid violation date.",
        })
})


export type ViolationFormData = z.infer<typeof violationSchema>;