"use client";

import { Button } from "@/src/components/ui/button";
import { useGlobalDialog } from "@/src/providers/GlobalDialogProvider";
import { Plus } from "lucide-react";
import ViolationCreationForm from "./violation-creation-form";
import { ViolationFormData } from "@/src/types/violation-request.type";
import { useCreateViolationMutation } from "@/src/hooks/mutations/violation.mutation";

export default function CreateViolation() {
	const { openDialog, closeDialog } = useGlobalDialog();
	const createViolationMutation = useCreateViolationMutation();

	const onSubmit = async (data: ViolationFormData) => {
		const response = await createViolationMutation.mutateAsync(data);
		if (!response.status) {
			throw Object.assign(new Error(response.message || "Validation failed"), {
				response: { data: response },
			});
		}
		closeDialog();
	};

	return (
		<Button
			onClick={() =>
				openDialog({
					title: "Create Violation",
					description: "Enter the violation details",
					content: <ViolationCreationForm onSubmit={onSubmit} />,
				})
			}
			className="h-10 gap-2 bg-blue-700 px-4 text-white hover:bg-blue-800"
			type="button"
		>
			<Plus aria-hidden="true" size={16} />
			Create violation
		</Button>
	);
}
