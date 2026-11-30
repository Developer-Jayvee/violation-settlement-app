export default function DashboardPage() {
	return (
		<section aria-labelledby="dashboard-heading" className="mx-auto w-full max-w-6xl">
			<div className="border-b border-slate-200 pb-6">
				<p className="text-sm font-medium text-[#24549a]">LTMS Portal</p>
				<h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900" id="dashboard-heading">
					Dashboard
				</h1>
				<p className="mt-2 text-sm text-slate-500">
					Welcome to your Land Transportation Management System workspace.
				</p>
			</div>
			<div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
				<h2 className="text-base font-semibold text-slate-800">Your dashboard is ready</h2>
				<p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
					Your account overview and updates will appear here.
				</p>
			</div>
		</section>
	);
}
