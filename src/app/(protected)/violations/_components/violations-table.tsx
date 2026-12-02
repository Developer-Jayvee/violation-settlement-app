"use client";

import { ClipboardList } from "lucide-react";
import type { ViolationModelData } from "@/src/types/models/violation-model.type";
import { useViolationQueryList } from "@/src/hooks/queries/violation.query";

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
    const violationListQuery = useViolationQueryList();
	if (violations.length === 0) {
		return (
			<div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
				<span className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
					<ClipboardList aria-hidden="true" size={22} />
				</span>
				<h2 className="mt-4 text-base font-semibold text-slate-800">No violation records to display</h2>
				<p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
					Your violation records will appear here when available.
				</p>
			</div>
		);
	}

	return (
		<div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
			<div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
				<div>
					<h2 className="text-base font-semibold text-slate-900">Violation records</h2>
					<p className="mt-1 text-sm text-slate-500">
						{violations.length} {violations.length === 1 ? "record" : "records"}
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
							<th className="px-6 py-3" scope="col">Registered to</th>
							<th className="px-6 py-3 text-right" scope="col">Amount</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-slate-100">
						{violations.map((violation) => (
							<tr
								className="text-slate-700 transition-colors hover:bg-slate-50/80"
								key={`${violation.user.id}-${violation.violation_date}-${violation.type}`}
							>
								<td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900">
									{violation.type}
								</td>
								<td className="whitespace-nowrap px-6 py-4">
									{dateFormatter.format(new Date(violation.violation_date))}
								</td>
								<td className="whitespace-nowrap px-6 py-4">
									{violation.user.first_name} {violation.user.last_name}
								</td>
								<td className="whitespace-nowrap px-6 py-4 text-right font-medium text-slate-900">
									{currencyFormatter.format(violation.amount)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}