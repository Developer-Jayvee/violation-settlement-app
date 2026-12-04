"use client";

import type { ViolationModelData } from "@/src/types/models/violation-model.type";
import { Button } from "@/src/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/src/components/ui/dialog";

export type ViolationDialogView = "details" | "pay";

interface ViolationActionDialogProps {
	violation: ViolationModelData | null;
	view: ViolationDialogView;
	dateFormatter: Intl.DateTimeFormat;
	currencyFormatter: Intl.NumberFormat;
	paymentError?: string | null;
	isPaying?: boolean;
	onConfirmPayment?: () => void | Promise<void>;
	onOpenChange: (open: boolean) => void;
}

export default function ViolationActionDialog({
	violation,
	view,
	dateFormatter,
	currencyFormatter,
	paymentError,
	isPaying = false,
	onConfirmPayment,
	onOpenChange,
}: ViolationActionDialogProps) {
	return (
		<Dialog open={violation !== null} onOpenChange={onOpenChange}>
			<DialogContent>
				{violation && view === "details" && (
					<>
						<DialogHeader>
							<DialogTitle>Violation details</DialogTitle>
							<DialogDescription>Record information.</DialogDescription>
						</DialogHeader>
						<dl className="divide-y divide-slate-200 rounded-lg border border-slate-200">
							<div className="flex justify-between gap-4 px-4 py-3">
								<dt className="text-slate-500">Type</dt>
								<dd className="font-medium text-slate-900">{violation.type}</dd>
							</div>
							<div className="flex justify-between gap-4 px-4 py-3">
								<dt className="text-slate-500">Date recorded</dt>
								<dd className="font-medium text-slate-900">{dateFormatter.format(new Date(violation.violation_date))}</dd>
							</div>
							<div className="flex justify-between gap-4 px-4 py-3">
								<dt className="text-slate-500">Amount</dt>
								<dd className="font-medium text-slate-900">{currencyFormatter.format(violation.amount)}</dd>
							</div>
						</dl>
						<DialogFooter>
							<DialogClose><Button variant="outline">Close</Button></DialogClose>
						</DialogFooter>
					</>
				)}

				{violation && view === "pay" && (
					<>
						<DialogHeader>
							<DialogTitle>Pay violation</DialogTitle>
							<DialogDescription>
								Pay {currencyFormatter.format(violation.amount)} for this {violation.type} violation.
							</DialogDescription>
						</DialogHeader>
						{paymentError && (
							<p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
								{paymentError}
							</p>
						)}
						<DialogFooter>
							<DialogClose>
								<Button disabled={isPaying} variant="outline">Cancel</Button>
							</DialogClose>
							<Button
								className="bg-blue-700 text-white hover:bg-blue-800"
								disabled={isPaying}
								onClick={onConfirmPayment}
							>
								{isPaying ? "Processing..." : "Confirm payment"}
							</Button>
						</DialogFooter>
					</>
				)}
			</DialogContent>
		</Dialog>
	);
}
