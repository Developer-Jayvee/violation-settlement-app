import type { ReactNode } from "react";
import { AuthNavbar } from "@/src/components/auth/auth-navbar";

export default function AuthLayout({ children }: { children: ReactNode }) {
	return (
		<div className="flex min-h-screen flex-col text-slate-900" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
			<AuthNavbar />
			<main
				className="relative flex flex-1 items-center justify-center overflow-y-auto px-4 py-8"
				style={{
					backgroundImage:
						"linear-gradient(rgba(7, 61, 163, 0.78), rgba(7, 61, 163, 0.78)), url('/bg_tools.jpg')",
					backgroundPosition: "center",
					backgroundSize: "cover",
				}}
			>
				{children}
			</main>
		</div>
	);
}