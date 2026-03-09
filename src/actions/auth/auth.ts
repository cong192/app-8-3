//! This is not action - This is function helper to get session data from cookies

import { cookies } from "next/headers";
import "server-only";

export const ACCESS_TOKEN = "a_tk";
export async function getSession() {
	const cookieStore = await cookies();
	const accessToken = cookieStore.get(ACCESS_TOKEN)?.value || null;
	if (!accessToken) {
		return {
			status: "error",
			message: "No access token found",
			data: null,
		};
	}

	return {
		status: "success",
		data: {
			accessToken,
			source: ACCESS_TOKEN,
		},
	};
}
