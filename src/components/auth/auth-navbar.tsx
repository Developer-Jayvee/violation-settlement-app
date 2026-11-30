import Image from "next/image";
import Link from "next/link";

interface AuthNavbarProps {
	variant?: "public" | "protected";
}

export function AuthNavbar({ variant = "public" }: AuthNavbarProps) {
	return (
		<header className="z-10 flex min-h-15 shrink-0 items-center justify-between border-b border-white/15 bg-[#0843ad] px-3 text-white shadow-sm sm:px-4">
			<Link
				aria-label="LTMS Portal home"
				className="flex h-11 items-center gap-2 border border-white/20 px-2.5"
				href="/"
			>
				<Image
					alt=""
					className="size-7.5 rounded-full object-contain"
					height={195}
					priority
					src="/lto.jpg"
					width={195}
				/>
				<span className="text-[15px] font-bold tracking-wide sm:text-[17px]">
					LTMS PORTAL
				</span>
			</Link>
			{variant === "public" && (
				<nav aria-label="Account navigation" className="flex items-center gap-4 text-sm font-medium">
					<Link className="transition hover:text-blue-100 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="/login">
						Sign in
					</Link>
					<Link className="rounded-sm border border-white/70 px-3 py-1.5 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="/register">
						Register
					</Link>
				</nav>
			)}
		</header>
	);
}