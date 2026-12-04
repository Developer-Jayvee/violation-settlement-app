"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { ViolationModelData } from "@/src/types/models/violation-model.type";
import { useViolationQueryList } from "@/src/hooks/queries/violation.query";
import ViolationActionDialog, { type ViolationDialogView } from "./violation-action-dialog";
import ViolationsEmptyState from "./violations-empty-state";
import ViolationTableRow from "./violation-table-row";
import { usePayViolationMutation } from "@/src/hooks/mutations/violation.mutation";

const dateFormatter = new Intl.DateTimeFormat("en-PH", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});

const currencyFormatter = new Intl.NumberFormat("en-PH", {
	currency: "PHP",
	style: "currency",
});

export default function ViolationsTable({ violations }: { violations: ViolationModelData[] }) {
	const [selectedViolation, setSelectedViolation] = useState<ViolationModelData | null>(null);
	const [dialogView, setDialogView] = useState<ViolationDialogView>("details");
	const [paymentError, setPaymentError] = useState<string | null>(null);
	const [actionMessage, setActionMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
	const queryClient = useQueryClient();
	const violationListQuery = useViolationQueryList();
	const violationList = violationListQuery.data?.data ?? [];
	const payViolationMutation = usePayViolationMutation();

	const openDialog = (violation: ViolationModelData, view: ViolationDialogView) => {
		setPaymentError(null);
		setSelectedViolation(violation);
		setDialogView(view);
	};

	const handlePayment = async () => {
		if (!selectedViolation?.id) {
			setPaymentError("This violation cannot be paid because it has no record ID.");
			return;
		}

		setPaymentError(null);
		try {
			const response = await payViolationMutation.mutateAsync(selectedViolation.id);
			await queryClient.invalidateQueries({ queryKey: ["violation-list"] });
			setSelectedViolation(null);
			setActionMessage({
				type: "success",
				text: response.message || "Violation paid successfully.",
			});
		} catch (error) {
			const axiosError = error as AxiosError<{ message?: string; error?: string }>;
			setPaymentError(
				axiosError.response?.data?.message
				|| axiosError.response?.data?.error
				|| "Unable to process the payment. Please try again.",
			);
		}
	};

	if (violations.length === 0) {
		return <ViolationsEmptyState />;
	}

	return (
		<>
			{actionMessage && (
				<div
					className={actionMessage.type === "success"
					? "mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
					: "mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"}
					role="alert"
				>
					{actionMessage.text}
				</div>
			)}
			<div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
				<div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
					<div>
						<h2 className="text-base font-semibold text-slate-900">Violation records</h2>
						<p className="mt-1 text-sm text-slate-500">
							{violationList.length} {violationList.length === 1 ? "record" : "records"}
						</p>
					</div>
				</div>
				<div className="overflow-x-auto">
					<table className="w-full min-w-160 divide-y divide-slate-200 text-left text-sm">
						<caption className="sr-only">Traffic violation records</caption>
						<thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
							<tr>
								<th className="px-6 py-3" scope="col">Violation type</th>
								<th className="px-6 py-3" scope="col">Date recorded</th>
								<th className="px-6 py-3 text-right" scope="col">Amount</th>
								<th className="px-6 py-3" scope="col">Status</th>
								<th className="w-16 px-4 py-3" scope="col"><span className="sr-only">Actions</span></th>
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-100">
							{violationList.map((violation) => (
								<ViolationTableRow
									key={`${violation.id}-${violation.violation_date}-${violation.type}`}
									violation={violation}
									dateFormatter={dateFormatter}
									currencyFormatter={currencyFormatter}
									onPay={(item) => openDialog(item, "pay")}
									onViewDetails={(item) => openDialog(item, "details")}
								/>
							))}
						</tbody>
					</table>
				</div>
			</div>

			<ViolationActionDialog
				violation={selectedViolation}
				view={dialogView}
				dateFormatter={dateFormatter}
				currencyFormatter={currencyFormatter}
				paymentError={paymentError}
				isPaying={payViolationMutation.isPending}
				onConfirmPayment={handlePayment}
				onOpenChange={(open) => {
					if (!open) {
						setSelectedViolation(null);
						setPaymentError(null);
					}
				}}
			/>
		</>
	);
}