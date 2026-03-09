"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { LoginSchemaType } from "@/app/(auth)/login/page";
import { isResponseError } from "@/config/base-service";
import { LoginService } from "@/service/auth/AuthService";
import { ACCESS_TOKEN } from "./auth";

export async function login(data: LoginSchemaType) {
	const cookieStore = await cookies();
	try {
		const { username, password } = data;
		if (!username || !password) {
			return {
				status: "error",
				message: "Username and password are required",
			};
		}

		const response = await LoginService(data);

		// Save access token in a non-HTTP-only cookie
		if (response && response?.accessToken) {
			cookieStore.set({
				name: ACCESS_TOKEN,
				value: response.accessToken,
				httpOnly: false,
				path: "/",
				maxAge: 60 * 60 * 24,
				sameSite: "lax",
			});
		}

		return {
			status: "success",
			data: response,
		};
	} catch (error) {
		if (isResponseError(error)) {
			return {
				status: "error",
				message: error.message,
				statusCode: error.statusCode,
				response: error.response,
				api: error.api,
			};
		}

		return {
			status: "error",
			message:
				error instanceof Error ? error.message : "Đăng nhập không thành công",
		};
	}
}

export async function logout() {
	const cookiesStore = await cookies();
	cookiesStore.delete(ACCESS_TOKEN);
	// NOTE:**call to logout api if be required
	redirect("/login");
}
