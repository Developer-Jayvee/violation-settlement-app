import type { ViolationModelData } from "@/src/types/models/violation-model.type";
import ViolationRowActions from "./violation-row-actions";

interface ViolationTableRowProps {
	violation: ViolationModelData;
	dateFormatter: Intl.DateTimeFormat;
	currencyFormatter: Intl.NumberFormat;
	onPay: (violation: ViolationModelData) => void;
	onViewDetails: (violation: ViolationModelData) => void;
}

export default function ViolationTableRow({
	violation,
	dateFormatter,
	currencyFormatter,
	onPay,
	onViewDetails,
}: ViolationTableRowProps) {
	return (
		<tr className="text-slate-700 transition-colors hover:bg-slate-50/80">
			<td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900">{violation.type}</td>
			<td className="whitespace-nowrap px-6 py-4">
				{dateFormatter.format(new Date(violation.violation_date))}
			</td>
			<td className="whitespace-nowrap px-6 py-4 text-right font-medium text-slate-900">
				{currencyFormatter.format(violation.amount)}
			</td>
			<td className="px-4 py-4 text-center">
				<ViolationRowActions
					violation={violation}
					onPay={onPay}
					onViewDetails={onViewDetails}
				/>
			</td>
		</tr>
	);
}
