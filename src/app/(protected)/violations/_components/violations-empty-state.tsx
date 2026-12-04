import { ClipboardList } from "lucide-react";

export default function ViolationsEmptyState() {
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
