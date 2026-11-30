"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
	Eye,
	EyeOff,
	LockKeyhole,
	UserRound,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { LoginFormData, loginSchema } from "@/src/types/auth-request.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { error } from "next/dist/build/output/log";
import { useLoginMutation } from "@/src/hooks/mutations/auth.mutation";

function PortalSeal() {
	return (
		<Image
			alt="Land Transportation Office seal"
			className="size-[140px] rounded-full object-contain drop-shadow-[0_8px_12px_rgba(12,46,107,0.2)] sm:size-[150px]"
			height={195}
			priority
			src="/lto.jpg"
			width={195}
		/>
	);
}

export default function LoginPage() {
	const [showPassword, setShowPassword] = useState(false);
	const [message, setMessage] = useState("");
	const { handleSubmit , register, formState: { errors } } = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema)
	})
	const loginMutation = useLoginMutation()
	async function onSubmit(data: LoginFormData) {
		try {
			const response = await loginMutation.mutateAsync(data);
			console.log(response);
			
		} catch (error) {
			
		}
		setMessage("Sign-in is not connected yet. Please check back soon.");
	}
	console.log(errors);
	
	return (
		<main
			className="flex min-h-screen flex-col text-slate-900"
			style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
		>
			<header className="z-10 flex h-[60px] shrink-0 items-center border-b border-white/15 bg-[#0843ad] px-3 text-white shadow-sm sm:px-4">
				<div className="flex h-[44px] items-center gap-2 border border-white/20 px-2.5">
					<Image
						alt=""
						className="size-[30px] rounded-full object-contain"
						height={195}
						priority
						src="/lto.jpg"
						width={195}
					/>
					<span className="text-[15px] font-bold tracking-wide sm:text-[17px]">
						LTMS PORTAL
					</span>
				</div>
			</header>

			<div
				className="relative flex min-h-[calc(100svh-60px)] flex-1 items-center justify-center overflow-y-auto px-4 py-8"
				style={{
					backgroundImage:
						"linear-gradient(rgba(7, 61, 163, 0.78), rgba(7, 61, 163, 0.78)), url('/bg_tools.jpg')",
					backgroundPosition: "center",
					backgroundSize: "cover",
				}}
			>
				<section className="w-full max-w-[404px] bg-[#8ca9df] p-[8px] shadow-[0_8px_24px_rgba(0,24,80,0.3)]">
					<div className="bg-white px-7 pb-[31px] pt-10 sm:px-[29px] sm:pt-12">
						<header className="flex flex-col items-center text-center">
							<PortalSeal />
							<h1 className="mt-6 text-[34px] font-bold leading-[1.15] tracking-[0.015em] text-[#0645b4] sm:text-[36px]">
								LTMS PORTAL
							</h1>
							<p className="mt-1 text-[14px] leading-5 text-[#456ba9]">
								Land Transportation Management System
							</p>
						</header>

						<form className="mt-5" onSubmit={handleSubmit(onSubmit)}>
							<div className="space-y-3">
								<label className="group flex h-[36px] items-center rounded-[2px] border border-[#d5d9de] bg-white transition focus-within:border-[#1b57b4] focus-within:ring-2 focus-within:ring-[#1b57b4]/15">
									<span className="flex h-full w-[34px] shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]">
										<UserRound aria-hidden="true" size={15} strokeWidth={1.8} />
									</span>
									<input
										autoComplete="username"
										className="h-full min-w-0 flex-1 bg-transparent px-2 text-sm text-[#1e3558] outline-none placeholder:text-[11px] placeholder:font-medium placeholder:tracking-[0.025em] placeholder:text-[#9a9a9a] sm:placeholder:text-xs"
										placeholder="EMAIL OR LTO CLIENT NUMBER"
										required
										type="text"
										{...register('email')}
									/>
								</label>

								<label className="group flex h-[36px] items-center rounded-[2px] border border-[#d5d9de] bg-white transition focus-within:border-[#1b57b4] focus-within:ring-2 focus-within:ring-[#1b57b4]/15">
									<span className="flex h-full w-[34px] shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]">
										<LockKeyhole aria-hidden="true" size={15} strokeWidth={1.8} />
									</span>
									<input
										autoComplete="current-password"
										className="h-full min-w-0 flex-1 bg-transparent px-2 text-sm text-[#1e3558] outline-none placeholder:text-xs placeholder:font-medium placeholder:tracking-[0.025em] placeholder:text-[#9a9a9a]"
										placeholder="PASSWORD"
										required
										type={showPassword ? "text" : "password"}
										{...register('password')}
									/>
									<button
										aria-label={showPassword ? "Hide password" : "Show password"}
										className="flex h-full w-[34px] shrink-0 items-center justify-center text-[#747d87] transition hover:text-[#174b9c] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#174b9c]"
										onClick={() => setShowPassword((visible) => !visible)}
										type="button"
									>
										{showPassword ? (
											<EyeOff aria-hidden="true" size={17} />
										) : (
											<Eye aria-hidden="true" size={17} />
										)}
									</button>
								</label>
							</div>

							<div className="mt-5 flex items-center justify-between gap-3 text-[11px] text-[#777]">
								<label className="flex cursor-pointer items-center gap-1.5">
									<input
										className="size-[14px] accent-[#174b9c]"
										name="remember"
										type="checkbox"
									/>
									Remember Username
								</label>
								<a
									className="font-medium text-[#24549a] transition hover:text-[#0b3b87] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174b9c]"
									href="#forgot-password"
									onClick={(event) => {
										event.preventDefault();
										setMessage("Password recovery is not available yet.");
									}}
								>
									Forgot Password
								</a>
							</div>

							<button
								className="mt-6 flex h-[42px] w-full items-center justify-center rounded-[2px] bg-[#0844b4] px-4 text-sm font-bold text-white transition hover:bg-[#073b9c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b46a8] active:translate-y-px"
								type="submit"
							>
								Sign In
							</button>

							<p aria-live="polite" className="sr-only">
								{message || ""}
							</p>
						</form>
					</div>
				</section>
			</div>
		</main>
	);
}
