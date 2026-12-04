import { z } from "zod";

export const violationSchema = z.object({
    type: z.enum(["TV","IP"]),
    amount: z.number(),
    violation_date: z.string()
})


export type ViolationFormData = z.infer<typeof violationSchema>;