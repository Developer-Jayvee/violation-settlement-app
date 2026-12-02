"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
	ChevronDown,
	ChevronLeft,
	ChevronRight,
	LayoutDashboard,
	LogOut,
	Settings2,
	TriangleAlert,
	UserRound,
} from "lucide-react";
import { AuthNavbar } from "@/src/components/auth/auth-navbar";
import { Button } from "../ui/button";
import { useAuthStore } from "@/src/stores/useAuthStore";

interface ProtectedAppShellProps {
	children: ReactNode;
}

export function ProtectedAppShell({ children }: ProtectedAppShellProps) {
	const pathname = usePathname();
	const [isCollapsed, setIsCollapsed] = useState(false);
	const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
	const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
	const authStoreLogout = useAuthStore((state) => state.clearStore);
	const router = useRouter()
	const logout = () => {
		try {
			authStoreLogout();
		} finally {
			router.replace('login')
		}
	}
	return (
		<div className="flex min-h-screen flex-col bg-white text-slate-900">
			<AuthNavbar variant="protected" />
			<div className="flex min-h-0 flex-1">
				<aside
					aria-label="Main sidebar"
					className="relative flex shrink-0 flex-col border-r border-slate-200 bg-white transition-[width] duration-200"
					style={{ width: isCollapsed ? 76 : "min(248px, 42vw)" }}
				>
					<div className="flex items-center justify-between px-4 pb-3 pt-6">
						{!isCollapsed && (
							<p className="hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:block">
								Workspace
							</p>
						)}
						<button
							aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
							className="ml-auto flex size-8 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
							onClick={() => setIsCollapsed((collapsed) => !collapsed)}
							type="button"
						>
							{isCollapsed ? <ChevronRight aria-hidden="true" size={17} /> : <ChevronLeft aria-hidden="true" size={17} />}
						</button>
					</div>

					<nav aria-label="Primary navigation" className="px-3">
						<Link
							aria-current={pathname === "/dashboard" ? "page" : undefined}
							aria-label="Dashboard"
							className={`flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${pathname === "/dashboard" ? "bg-blue-50 text-[#0843ad]" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
							href="/dashboard"
						>
							<LayoutDashboard aria-hidden="true" className="shrink-0" size={18} />
							{!isCollapsed && <span className="hidden sm:inline">Dashboard</span>}
						</Link>
						<Link
							aria-current={pathname === "/violations" ? "page" : undefined}
							aria-label="Violations"
							className={`mt-1 flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${pathname === "/violations" ? "bg-blue-50 text-[#0843ad]" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
							href="/violations"
						>
							<TriangleAlert aria-hidden="true" className="shrink-0" size={18} />
							{!isCollapsed && <span className="hidden sm:inline">Violations</span>}
						</Link>
					</nav>

					<div className="mt-auto space-y-3 px-3 pb-4">
						<div className="relative">
							{isPreferencesOpen && (
								<div
									aria-label="Preferences"
									className={`absolute bottom-[calc(100%+10px)] z-20 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-xl ${isCollapsed ? "left-[calc(100%+10px)]" : "left-0"}`}
									role="dialog"
								>
									<div className="flex items-start gap-3">
										<span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0843ad]">
											<Settings2 aria-hidden="true" size={18} />
										</span>
										<div>
											<h2 className="text-sm font-semibold text-slate-900">Preferences</h2>
											<p className="mt-0.5 text-xs leading-5 text-slate-500">Customize your workspace navigation.</p>
										</div>
									</div>
									<button
										aria-checked={isCollapsed}
										className="mt-4 flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
										onClick={() => setIsCollapsed((collapsed) => !collapsed)}
										role="switch"
										type="button"
									>
										<span className="flex items-center gap-2">
											<Settings2 aria-hidden="true" size={16} />
												Compact navigation
										</span>
										<span className="text-xs text-slate-500">{isCollapsed ? "Compact" : "Full"}</span>
									</button>
								</div>
							)}
                            {/* Temporary hide it */}
							{/* <button
								aria-expanded={isPreferencesOpen}
								aria-label="Preferences"
								className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
								onClick={() => {
									setIsPreferencesOpen((open) => !open);
									setIsAccountMenuOpen(false);
								}}
								type="button"
							>
								<Settings2 aria-hidden="true" className="shrink-0" size={18} />
								{!isCollapsed && <><span className="hidden sm:inline">Preferences</span><ChevronDown aria-hidden="true" className={`ml-auto hidden transition-transform sm:block ${isPreferencesOpen ? "rotate-180" : ""}`} size={15} /></>}
							</button> */}
						</div>

						<div className="relative border-t border-slate-200 pt-3">
							{isAccountMenuOpen && (
								<div
									className={`absolute bottom-[calc(100%+10px)] z-20 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl ${isCollapsed ? "left-[calc(100%+10px)]" : "left-0"}`}
									role="menu"
								>
									<div className="border-b border-slate-100 px-3 py-2">
										<p className="truncate text-sm font-medium text-slate-800">Portal User</p>
										<p className="truncate text-xs text-slate-500">LTMS account</p>
									</div>
									<Button
										onClick={() => logout()}
										className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-red-600"
										role="menuitem"
									>
										<LogOut aria-hidden="true" size={16} />
										Log out
									</Button>
								</div>
							)}
							<button
								aria-expanded={isAccountMenuOpen}
								aria-haspopup="menu"
								aria-label="Portal User account menu"
								className={`flex h-12 w-full items-center gap-3 rounded-lg px-2 text-left transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${isCollapsed ? "justify-center" : ""}`}
								onClick={() => {
									setIsAccountMenuOpen((open) => !open);
									setIsPreferencesOpen(false);
								}}
								type="button"
							>
								<span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-[#0843ad]">
									<UserRound aria-hidden="true" size={17} />
								</span>
								{!isCollapsed && (
									<>
										<span className="hidden min-w-0 flex-1 sm:block">
											<span className="block truncate text-sm font-medium text-slate-800">Portal User</span>
											<span className="block truncate text-xs text-slate-500">LTMS account</span>
										</span>
										<ChevronDown aria-hidden="true" className={`hidden shrink-0 text-slate-400 transition-transform sm:block ${isAccountMenuOpen ? "rotate-180" : ""}`} size={15} />
									</>
								)}
							</button>
						</div>
					</div>
				</aside>

				<main className="min-w-0 flex-1 bg-white px-6 py-8 sm:px-10">
					{children}
				</main>
			</div>
		</div>
	);
}