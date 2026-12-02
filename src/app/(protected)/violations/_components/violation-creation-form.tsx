"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Button } from "@/src/components/ui/button";

const violationCreationSchema = z.object({
	user_id: z.string().trim().min(1, "Enter the user ID."),
	type: z.enum(["TV", "IP"]),
	amount: z.number().positive("Enter an amount greater than zero."),
	violation_date: z.iso.date("Select a valid violation date."),
});

export type ViolationCreationValues = z.infer<typeof violationCreationSchema>;

interface ViolationCreationFormProps {
	onSubmit: (values: ViolationCreationValues) => void;
}

export default function ViolationCreationForm({ onSubmit }: ViolationCreationFormProps) {
	const {
		formState: { errors, isSubmitting },
		handleSubmit,
		register,
	} = useForm<ViolationCreationValues>({
		defaultValues: {
			amount: 0,
			type: "TV",
			user_id: "",
			violation_date: "",
		},
		resolver: zodResolver(violationCreationSchema),
	});

	return (
		<form className="space-y-5" noValidate onSubmit={handleSubmit(onSubmit)}>
			<div className="space-y-2">
				<label className="text-sm font-medium text-slate-800" htmlFor="violation-user-id">
					User ID
				</label>
				<input
					aria-describedby={errors.user_id ? "violation-user-id-error" : undefined}
					aria-invalid={Boolean(errors.user_id)}
					className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15 aria-invalid:border-red-600"
					id="violation-user-id"
					placeholder="Enter the registered user's ID"
					{...register("user_id")}
				/>
				{errors.user_id && <p className="text-sm text-red-700" id="violation-user-id-error">{errors.user_id.message}</p>}
			</div>

			<div className="grid gap-5 sm:grid-cols-2">
				<div className="space-y-2">
					<label className="text-sm font-medium text-slate-800" htmlFor="violation-type">
						Violation type
					</label>
					<select
						className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15"
						id="violation-type"
						{...register("type")}
					>
						<option value="TV">TV</option>
						<option value="IP">IP</option>
					</select>
				</div>

				<div className="space-y-2">
					<label className="text-sm font-medium text-slate-800" htmlFor="violation-amount">
						Amount (PHP)
					</label>
					<input
						aria-describedby={errors.amount ? "violation-amount-error" : undefined}
						aria-invalid={Boolean(errors.amount)}
						className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15 aria-invalid:border-red-600"
						id="violation-amount"
						min="0.01"
						placeholder="0.00"
						step="0.01"
						type="number"
						{...register("amount", { valueAsNumber: true })}
					/>
					{errors.amount && <p className="text-sm text-red-700" id="violation-amount-error">{errors.amount.message}</p>}
				</div>
			</div>

			<div className="space-y-2">
				<label className="text-sm font-medium text-slate-800" htmlFor="violation-date">
					Violation date
				</label>
				<input
					aria-describedby={errors.violation_date ? "violation-date-error" : undefined}
					aria-invalid={Boolean(errors.violation_date)}
					className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15 aria-invalid:border-red-600"
					id="violation-date"
					type="date"
					{...register("violation_date")}
				/>
				{errors.violation_date && <p className="text-sm text-red-700" id="violation-date-error">{errors.violation_date.message}</p>}
			</div>

			<div className="flex justify-end border-t border-slate-200 pt-5">
				<Button className="bg-blue-700 px-4 text-white hover:bg-blue-800" disabled={isSubmitting} type="submit">
					Create violation
				</Button>
			</div>
		</form>
	);
}