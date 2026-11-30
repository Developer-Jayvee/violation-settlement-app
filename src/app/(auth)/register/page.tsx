"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LockKeyhole, Mail, MapPin, Phone, UserRound, VenetianMask } from "lucide-react";
import { useForm } from "react-hook-form";
import { AuthFormCard } from "@/src/components/auth/auth-form-card";
import { useRegisterMutation } from "@/src/hooks/mutations/register.mutation";
import { registerSchema, type RegisterFormData } from "@/src/types/auth-request.type";

const inputClassName = "h-full min-w-0 flex-1 bg-transparent px-2 text-sm text-[#1e3558] outline-none placeholder:text-[11px] placeholder:font-medium placeholder:tracking-[0.025em] placeholder:text-[#9a9a9a]";
const fieldClassName = "group flex h-10 items-center rounded-xs border border-[#d5d9de] bg-white transition focus-within:border-[#1b57b4] focus-within:ring-2 focus-within:ring-[#1b57b4]/15";

export default function RegisterPage() {
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [message, setMessage] = useState("");
	const { handleSubmit, register, formState: { errors } } = useForm<RegisterFormData>({
		resolver: zodResolver(registerSchema),
	});
	const registerMutation = useRegisterMutation();

	async function onSubmit(data: RegisterFormData) {
		setMessage("");
		try {
			const { confirmPassword, ...requestData } = data;
			void confirmPassword;
			const response = await registerMutation.mutateAsync(requestData);
			setMessage(response.message || "Your account has been created. You can now sign in.");
		} catch {
			setMessage("Unable to create your account. Check your details and try again.");
		}
	}

	return (
		<AuthFormCard
			className="max-w-140"
			description="Enter your details to create an LTMS Portal account."
			title="Create your account"
		>
			<form className="mt-5" noValidate onSubmit={handleSubmit(onSubmit)}>
				<div className="grid gap-3 sm:grid-cols-2">
					<div>
						<label className="sr-only" htmlFor="first_name">First name</label>
						<div className={fieldClassName}>
							<span className="flex h-full w-9 shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]"><UserRound aria-hidden="true" size={16} /></span>
							<input className={inputClassName} id="first_name" autoComplete="given-name" placeholder="FIRST NAME" {...register("first_name")} />
						</div>
						{errors.first_name && <p className="mt-1 text-xs text-red-700">{errors.first_name.message}</p>}
					</div>
					<div>
						<label className="sr-only" htmlFor="last_name">Last name</label>
						<div className={fieldClassName}>
							<span className="flex h-full w-9 shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]"><UserRound aria-hidden="true" size={16} /></span>
							<input className={inputClassName} id="last_name" autoComplete="family-name" placeholder="LAST NAME" {...register("last_name")} />
						</div>
						{errors.last_name && <p className="mt-1 text-xs text-red-700">{errors.last_name.message}</p>}
					</div>
					<div>
						<label className="sr-only" htmlFor="contact_number">Contact number</label>
						<div className={fieldClassName}>
							<span className="flex h-full w-9 shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]"><Phone aria-hidden="true" size={16} /></span>
							<input className={inputClassName} id="contact_number" autoComplete="tel" inputMode="tel" maxLength={12} placeholder="CONTACT NUMBER" {...register("contact_number")} />
						</div>
						{errors.contact_number && <p className="mt-1 text-xs text-red-700">{errors.contact_number.message}</p>}
					</div>
					<div>
						<label className="sr-only" htmlFor="email">Email address</label>
						<div className={fieldClassName}>
							<span className="flex h-full w-9 shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]"><Mail aria-hidden="true" size={16} /></span>
							<input className={inputClassName} id="email" autoComplete="email" placeholder="EMAIL ADDRESS" type="email" {...register("email")} />
						</div>
						{errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
					</div>
					<div className="sm:col-span-2">
						<label className="sr-only" htmlFor="address">Home address</label>
						<div className={fieldClassName}>
							<span className="flex h-full w-9 shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]"><MapPin aria-hidden="true" size={16} /></span>
							<input className={inputClassName} id="address" autoComplete="street-address" maxLength={255} placeholder="HOME ADDRESS" {...register("address")} />
						</div>
						{errors.address && <p className="mt-1 text-xs text-red-700">{errors.address.message}</p>}
					</div>
					<div className="sm:col-span-2">
						<label className="sr-only" htmlFor="license_number">Driver&apos;s license number</label>
						<div className={fieldClassName}>
							<span className="flex h-full w-9 shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]"><VenetianMask aria-hidden="true" size={16} /></span>
							<input className={inputClassName} id="license_number" maxLength={50} placeholder="DRIVER'S LICENSE NUMBER" {...register("license_number")} />
						</div>
						{errors.license_number && <p className="mt-1 text-xs text-red-700">{errors.license_number.message}</p>}
					</div>
					<div>
						<label className="sr-only" htmlFor="password">Password</label>
						<div className={fieldClassName}>
							<span className="flex h-full w-9 shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]"><LockKeyhole aria-hidden="true" size={16} /></span>
							<input className={inputClassName} id="password" autoComplete="new-password" placeholder="PASSWORD" type={showPassword ? "text" : "password"} {...register("password")} />
							<button aria-label={showPassword ? "Hide password" : "Show password"} className="flex h-full w-9 items-center justify-center text-[#747d87]" onClick={() => setShowPassword((visible) => !visible)} type="button">{showPassword ? <EyeOff aria-hidden="true" size={17} /> : <Eye aria-hidden="true" size={17} />}</button>
						</div>
						{errors.password && <p className="mt-1 text-xs text-red-700">{errors.password.message}</p>}
					</div>
					<div>
						<label className="sr-only" htmlFor="confirmPassword">Confirm password</label>
						<div className={fieldClassName}>
							<span className="flex h-full w-9 shrink-0 items-center justify-center border-r border-[#dfe2e6] text-[#7e8997] group-focus-within:text-[#1b57b4]"><LockKeyhole aria-hidden="true" size={16} /></span>
							<input className={inputClassName} id="confirmPassword" autoComplete="new-password" placeholder="CONFIRM PASSWORD" type={showConfirmPassword ? "text" : "password"} {...register("confirmPassword")} />
							<button aria-label={showConfirmPassword ? "Hide password confirmation" : "Show password confirmation"} className="flex h-full w-9 items-center justify-center text-[#747d87]" onClick={() => setShowConfirmPassword((visible) => !visible)} type="button">{showConfirmPassword ? <EyeOff aria-hidden="true" size={17} /> : <Eye aria-hidden="true" size={17} />}</button>
						</div>
						{errors.confirmPassword && <p className="mt-1 text-xs text-red-700">{errors.confirmPassword.message}</p>}
					</div>
				</div>

				<button
					className="mt-5 flex h-10.5 w-full items-center justify-center rounded-xs bg-[#0844b4] px-4 text-sm font-bold text-white transition hover:bg-[#073b9c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b46a8] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70"
					disabled={registerMutation.isPending}
					type="submit"
				>
					{registerMutation.isPending ? "Creating account…" : "Create account"}
				</button>
				<p aria-live="polite" className="mt-3 min-h-5 text-center text-sm text-[#24549a]">{message}</p>
				<p className="mt-1 text-center text-sm text-slate-600">
					Already have an account? <Link className="font-semibold text-[#174b9c] hover:underline" href="/login">Sign in</Link>
				</p>
			</form>
		</AuthFormCard>
	);
}