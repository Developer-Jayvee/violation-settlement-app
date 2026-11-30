import type { ReactNode } from "react";
import Image from "next/image";

interface AuthFormCardProps {
	children: ReactNode;
	title: string;
	description: string;
	className?: string;
}

export function AuthFormCard({
	children,
	title,
	description,
	className = "max-w-[404px]",
}: AuthFormCardProps) {
	return (
		<section className={`w-full bg-[#8ca9df] p-[8px] shadow-[0_8px_24px_rgba(0,24,80,0.3)] ${className}`}>
			<div className="bg-white px-6 pb-7 pt-8 sm:px-[29px] sm:pb-8 sm:pt-9">
				<header className="flex flex-col items-center text-center">
					<Image
						alt="Land Transportation Office seal"
						className="size-[112px] rounded-full object-contain drop-shadow-[0_8px_12px_rgba(12,46,107,0.2)] sm:size-[124px]"
						height={195}
						priority
						src="/lto.jpg"
						width={195}
					/>
					<h1 className="mt-4 text-[28px] font-bold leading-tight tracking-[0.015em] text-[#0645b4] sm:text-[30px]">
						{title}
					</h1>
					<p className="mt-1 max-w-sm text-[13px] leading-5 text-[#456ba9]">
						{description}
					</p>
				</header>
				{children}
			</div>
		</section>
	);
}