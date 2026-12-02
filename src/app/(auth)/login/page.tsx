"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { AuthFormCard } from "@/src/components/auth/auth-form-card";
import { useLoginMutation } from "@/src/hooks/mutations/auth.mutation";
import { loginSchema, type LoginFormData } from "@/src/types/auth-request.type";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/src/stores/useAuthStore";

const inputClassName = "h-full min-w-0 flex-1 bg-transparent px-2 text-sm text-[#1e3558] outline-none placeholder:text-xs placeholder:font-medium placeholder:tracking-[0.025em] placeholder:text-[#9a9a9a]";

export default function LoginPage() {
	const [showPassword, setShowPassword] = useState(false);
	const [message, setMessage] = useState("");
	const { handleSubmit, register, formState: { errors } } = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
	});
	const loginMutation = useLoginMutation();
	const router = useRouter();
	const storeAuthData = useAuthStore((state) => state.setAuthData)
	async function onSubmit(data: LoginFormData) {
		setMessage("");
		try {
			const response = await loginMutation.mutateAsync(data);
			const responseData = response.data;
			storeAuthData({ 
				access: responseData.tokens.access, 
				refresh: responseData.tokens.refresh,
				user: responseData.user
			})

			if(response.status) {
				router.replace('dashboard');
			}
			setMessage(response.message || "Signed in successfully.");
		} catch {
			setMessage("Unable to sign in. Check your email and password, then try again.");
		}
	}

	return (
		<AuthFormCard
			description="Land Transportation Management System"
			title="Sign in to LTMS Portal"
		>
			<form className="mt-6" noValidate onSubmit={handleSubmit(onSubmit)}>
				<div className="space-y-3">
					<label className="group flex h-[40px] items-center rounded-[2px] border border-[#d5d9de] bg-white transition focus-within:border-[#1b57b4] focus-within:ring-2 focus-within:ring-[#1b57b4]/15">
						<span className="flex h-full w-[36px] shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]">
							<UserRound aria-hidden="true" size={16} strokeWidth={1.8} />
						</span>
						<input
							aria-label="Email address"
							autoComplete="username"
							className={inputClassName}
							placeholder="EMAIL ADDRESS"
							type="email"
							{...register("email")}
						/>
					</label>
					{errors.email && <p className="text-xs text-red-700">{errors.email.message}</p>}

					<label className="group flex h-[40px] items-center rounded-[2px] border border-[#d5d9de] bg-white transition focus-within:border-[#1b57b4] focus-within:ring-2 focus-within:ring-[#1b57b4]/15">
						<span className="flex h-full w-[36px] shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]">
							<LockKeyhole aria-hidden="true" size={16} strokeWidth={1.8} />
						</span>
						<input
							aria-label="Password"
							autoComplete="current-password"
							className={inputClassName}
							placeholder="PASSWORD"
							type={showPassword ? "text" : "password"}
							{...register("password")}
						/>
						<button
							aria-label={showPassword ? "Hide password" : "Show password"}
							className="flex h-full w-[36px] shrink-0 items-center justify-center text-[#747d87] transition hover:text-[#174b9c] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#174b9c]"
							onClick={() => setShowPassword((visible) => !visible)}
							type="button"
						>
							{showPassword ? <EyeOff aria-hidden="true" size={17} /> : <Eye aria-hidden="true" size={17} />}
						</button>
					</label>
					{errors.password && <p className="text-xs text-red-700">{errors.password.message}</p>}
				</div>

				<div className="mt-4 flex items-center justify-end text-[12px]">
					<button
						className="font-medium text-[#24549a] transition hover:text-[#0b3b87] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174b9c]"
						onClick={() => setMessage("Password recovery is not available yet.")}
						type="button"
					>
						Forgot password?
					</button>
				</div>

				<button
					className="mt-5 flex h-[42px] w-full items-center justify-center rounded-[2px] bg-[#0844b4] px-4 text-sm font-bold text-white transition hover:bg-[#073b9c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b46a8] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70"
					disabled={loginMutation.isPending}
					type="submit"
				>
					{loginMutation.isPending ? "Signing in…" : "Sign in"}
				</button>
				<p aria-live="polite" className="mt-3 min-h-5 text-center text-sm text-[#24549a]">
					{message}
				</p>
				<p className="mt-1 text-center text-sm text-slate-600">
					New to LTMS? <Link className="font-semibold text-[#174b9c] hover:underline" href="/register">Create an account</Link>
				</p>
			</form>
		</AuthFormCard>
	);
}