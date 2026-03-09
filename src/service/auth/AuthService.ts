import type { LoginSchemaType } from "@/app/(auth)/login/page";
import { API } from "@/config/http-service";
import { AUTH_LOGIN } from "@/constants/endpoint";
import envConfig from "@/utils/config";

// login service
export interface LoginServiceResponse {
	menus: {
		id: number;
		code: string;
		name: string;
		permission: string[];
	}[];
	accessToken: string;
	tokenType: string;
}
export const AUTH_BASE_URL = envConfig.AUTH_BASE_URL || envConfig.API_BASE_URL;
export async function LoginService(
	data: LoginSchemaType,
): Promise<LoginServiceResponse> {
	const response = await API.post<LoginServiceResponse>(AUTH_LOGIN, data, {
		baseURL: AUTH_BASE_URL,
	});
	return response;
}
