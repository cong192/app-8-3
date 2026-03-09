"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, Lock, User } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { login } from "@/actions/auth/actions";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/common/form";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/authStore";

const LoginSchema = z.object({
	username: z.string().min(1, {
		message: "Username cannot be empty",
	}),
	password: z.string().min(1, {
		message: "Password cannot be empty",
	}),
	remember: z.boolean().optional(),
});

export type LoginSchemaType = z.infer<typeof LoginSchema>;

export default function Login() {
	const t = useTranslations("Login");
	const searchParams = useSearchParams();
	const router = useRouter();

	const callbackUrl = searchParams.get("callbackUrl") || "/";

	const form = useForm<LoginSchemaType>({
		resolver: zodResolver(LoginSchema),
		defaultValues: {
			username: "",
			password: "",
			remember: false,
		},
	});

	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [showPassword, setShowPassword] = useState(false);

	const onSubmit = async (data: LoginSchemaType) => {
		setIsLoading(true);
		setError(null);

		try {
			const response = await login(data);

			if (response?.status === "error") {
				setError(t("messageFail"));
				return;
			}

			if (response?.data) {
				const { setMenus } = useAuthStore.getState();
				setMenus(response.data.menus);
			}

			if (data.remember) {
				localStorage.setItem("rememberMe", "true");
			} else {
				localStorage.removeItem("rememberMe");
			}

			router.push(callbackUrl);
		} catch (error) {
			console.error("Lỗi client khi đăng nhập:", error);
			setError("Có lỗi xảy ra, vui lòng thử lại sau.");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen w-full flex items-center justify-center bg-primary-500 relative overflow-hidden p-4">
			{/* Decorative background elements */}
			<div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary-700 opacity-50 -mr-20 -mt-20 blur-2xl" />
			<div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary-700 opacity-50 -ml-32 -mb-32 blur-2xl" />

			<div className="w-full max-w-sm z-10 space-y-6">
				<h1 className="text-5xl font-extrabold text-primary text-center tracking-tight">
					SMART TOUR
				</h1>

				<Card className="border-none bg-white/90 backdrop-blur-sm shadow-2xl overflow-hidden">
					<CardHeader className="pb-2">
						<h2 className="text-lg font-semibold text-slate-900 text-center">
							{t("subtitle")}
						</h2>
					</CardHeader>

					<CardContent className="px-6 py-4">
						<Form {...form}>
							<form
								onSubmit={form.handleSubmit(onSubmit)}
								className="space-y-4"
							>
								<FormField
									control={form.control}
									name="username"
									render={({ field }) => (
										<FormItem>
											<FormControl>
												<div className="relative">
													<User className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
													<Input
														placeholder="Nhập tên đăng nhập"
														className="pl-10 h-11 border-slate-200 bg-white"
														{...field}
													/>
												</div>
											</FormControl>
											<FormMessage className="text-xs" />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="password"
									render={({ field }) => (
										<FormItem>
											<FormControl>
												<div className="relative">
													<Lock className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
													<Input
														type={showPassword ? "text" : "password"}
														placeholder="********"
														className="pl-10 pr-10 h-11 border-slate-200 bg-white"
														{...field}
													/>
													<button
														type="button"
														className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 transition-colors"
														onClick={() => setShowPassword(!showPassword)}
													>
														{showPassword ? (
															<EyeOff size={18} />
														) : (
															<Eye size={18} />
														)}
													</button>
												</div>
											</FormControl>
											<FormMessage className="text-xs" />
										</FormItem>
									)}
								/>

								<div className="flex items-center justify-between">
									<FormField
										control={form.control}
										name="remember"
										render={({ field }) => (
											<FormItem className="flex flex-row items-center space-x-2 space-y-0">
												<FormControl>
													<Checkbox
														checked={field.value}
														onCheckedChange={field.onChange}
														className="border-primary-500 data-[state=checked]:bg-primary-500"
													/>
												</FormControl>
												<FormLabel className="text-xs text-slate-600 font-medium cursor-pointer">
													{t("rememberMe")}
												</FormLabel>
											</FormItem>
										)}
									/>
									<Link
										href="/forgot-password"
										className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold"
									>
										{t("forgotPassword")}
									</Link>
								</div>

								{error && (
									<div className="p-3 rounded bg-red-50 text-red-500 text-xs font-medium border border-red-100">
										{error}
									</div>
								)}

								<Button
									type="submit"
									className="w-full h-11 text-white font-bold text-sm bg-primary-500 hover:bg-primary-600 transition-all shadow-md active:scale-[0.98] bg-primary disabled:bg-primary-300 disabled:cursor-not-allowed"
									disabled={isLoading}
								>
									{isLoading ? (
										<span className="flex items-center gap-2">
											<Loader2 className="h-4 w-4 animate-spin" />
											{t("loadingButton")}
										</span>
									) : (
										t("loginButton")
									)}
								</Button>
							</form>
						</Form>
					</CardContent>

					<CardFooter className="bg-slate-50/50 border-t border-slate-100 flex items-center justify-center py-4 gap-2">
						<span className="text-xs text-slate-500">{t("noAccount")}</span>
						<Link
							href="/signup"
							className="text-xs text-emerald-600 hover:text-emerald-700 font-bold underline-offset-4 hover:underline"
						>
							{t("signUpNow")}
						</Link>
					</CardFooter>
				</Card>
			</div>
		</div>
	);
}
