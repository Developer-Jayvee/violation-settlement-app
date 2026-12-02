import ViolationsTable from "./_components/violations-table";
import { Plus } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import type { ViolationModelData } from "@/src/types/models/violation-model.type";
import CreateViolation from "./_components/create-violation";

const testViolationData: ViolationModelData[] = [
	{
		user: {
			id: "sample-user-001",
			first_name: "Jordan",
			last_name: "Reyes",
			email: "jordan.reyes@example.com",
		},
		type: "TV",
		amount: 1500,
		violation_date: "2026-11-18",
	},
];

export default function ViolationsPage() {
	return (
		<section aria-labelledby="violations-heading" className="mx-auto w-full max-w-6xl">
			<div className="flex flex-col gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p className="text-sm font-medium text-[#24549a]">LTMS Portal</p>
					<h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900" id="violations-heading">
						Violations
					</h1>
					<p className="mt-2 text-sm text-slate-500">
						Review and manage your traffic violation records.
					</p>
				</div>
			<CreateViolation/>
			</div>
			<ViolationsTable violations={testViolationData} />
		</section>
	);
}