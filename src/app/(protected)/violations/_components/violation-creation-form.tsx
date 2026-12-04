"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { Button } from "@/src/components/ui/button";
import { ViolationFormData, violationSchema } from "@/src/types/violation-request.type";

interface ViolationCreationFormProps {
	onSubmit: (values: ViolationFormData) => Promise<void>;
}

interface ServerErrorData {
	data?: unknown;
	errors?: unknown;
	error?: unknown;
	message?: unknown;
	[key: string]: unknown;
}

const violationFields = ["type", "amount", "violation_date"] as const;

function getErrorMessage(value: unknown): string | null {
	if (typeof value === "string") return value;
	if (Array.isArray(value)) {
		const message = value.find((item) => typeof item === "string");
		return typeof message === "string" ? message : null;
	}
	if (value && typeof value === "object" && "message" in value) {
		return getErrorMessage((value as { message?: unknown }).message);
	}
	return null;
}

export default function ViolationCreationForm({ onSubmit }: ViolationCreationFormProps) {
	const {
		clearErrors,
		formState,
		handleSubmit,
		register,
		setError,
	} = useForm<ViolationFormData>({
		defaultValues: {
			amount: 0,
			type: "TV",
			violation_date: "",
		},
		resolver: zodResolver(violationSchema),
	});

	const submitViolation = async (values: ViolationFormData) => {
		clearErrors();
		try {
			await onSubmit(values);
		} catch (error) {
			const axiosError = error as AxiosError<ServerErrorData>;
			const responseData = axiosError.response?.data;
			const serverErrors = responseData?.errors
				?? responseData?.data
				?? responseData;

			let mappedFieldError = false;
			if (serverErrors && typeof serverErrors === "object") {
				for (const field of violationFields) {
					const fieldError = (serverErrors as Record<string, unknown>)[field];
					const message = getErrorMessage(fieldError);
					if (message) {
						setError(field, { type: "server", message });
						mappedFieldError = true;
					}
				}
			}

			if (!mappedFieldError) {
				const message = getErrorMessage(responseData?.message)
					?? getErrorMessage(responseData?.error)
					?? getErrorMessage(responseData)
					?? "Unable to create the violation. Please try again.";
				setError("root.server", { type: "server", message });
			}
		}
	};

	return (
		<form className="space-y-5" noValidate onSubmit={handleSubmit(submitViolation)}>
			{formState.errors.root?.server && (
				<p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
					{formState.errors.root.server.message}
				</p>
			)}

			<div className="grid gap-5 sm:grid-cols-2">
				<div className="space-y-2">
					<label className="text-sm font-medium text-slate-800" htmlFor="violation-type">
						Violation type
					</label>
					<select
						aria-invalid={Boolean(formState.errors.type)}
						className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15 aria-invalid:border-red-600"
						id="violation-type"
						{...register("type")}
					>
						<option value="TV">TV</option>
						<option value="IP">IP</option>
					</select>
					{formState.errors.type && <p className="text-sm text-red-700">{formState.errors.type.message}</p>}
				</div>

				<div className="space-y-2">
					<label className="text-sm font-medium text-slate-800" htmlFor="violation-amount">
						Amount (PHP)
					</label>
					<input
						aria-describedby={formState.errors.amount ? "violation-amount-error" : undefined}
						aria-invalid={Boolean(formState.errors.amount)}
						className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15 aria-invalid:border-red-600"
						id="violation-amount"
						min="0.01"
						placeholder="0.00"
						step="0.01"
						type="number"
						{...register("amount", { valueAsNumber: true })}
					/>
					{formState.errors.amount && <p className="text-sm text-red-700" id="violation-amount-error">{formState.errors.amount.message}</p>}
				</div>
			</div>

			<div className="space-y-2">
				<label className="text-sm font-medium text-slate-800" htmlFor="violation-date">
					Violation date
				</label>
				<input
					aria-describedby={formState.errors.violation_date ? "violation-date-error" : undefined}
					aria-invalid={Boolean(formState.errors.violation_date)}
					className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15 aria-invalid:border-red-600"
					id="violation-date"
					type="date"
					{...register("violation_date")}
				/>
				{formState.errors.violation_date && <p className="text-sm text-red-700" id="violation-date-error">{formState.errors.violation_date.message}</p>}
			</div>

			<div className="flex justify-end border-t border-slate-200 pt-5">
				<Button className="bg-blue-700 px-4 text-white hover:bg-blue-800" disabled={formState.isSubmitting} type="submit">
					{formState.isSubmitting ? "Creating..." : "Create violation"}
				</Button>
			</div>
		</form>
	);
}