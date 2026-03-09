/* eslint-disable @typescript-eslint/no-explicit-any */

import envConfig from "@/utils/config";
import { decodeJwtBody } from "@/utils/jwt";

export interface ResponseErrorType<T = any> extends Error {
	response: T;
	statusCode: number;
	api: string;
}

class ResponseError<T = any> extends Error implements ResponseErrorType<T> {
	response: T;
	statusCode: number;
	api: string;

	constructor(message: string, res: T, statusCode: number, api: string) {
		super(message);
		this.response = res;
		this.statusCode = statusCode;
		this.api = api;
		Object.setPrototypeOf(this, ResponseError.prototype);
	}
}

interface NextFetchRequestConfig {
	next?:
		| {
				revalidate?: number | false;
				tags?: string[];
		  }
		| undefined;
}

export type RequestOptions = Omit<RequestInit, "body"> &
	NextFetchRequestConfig & {
		baseURL?: string;
	};

export type RequestOptionsWithUrl = RequestInit & {
	url?: string;
} & NextFetchRequestConfig & { baseURL?: string };

export function isResponseError<T>(
	error: unknown,
): error is ResponseErrorType<T> {
	return error instanceof ResponseError;
}

// Cookie functions
export function setCookie({ name, value }: { name: string; value: string }) {
	document.cookie = `${name}=${value}; path=/; HttpOnly Secure`;
}

export function clearCookie(name: string = envConfig.ACCESS_TOKEN || "a_tk") {
	document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

export function getCookie(name: string = envConfig.ACCESS_TOKEN || "a_tk") {
	return document.cookie
		.split("; ")
		.find((row) => row.startsWith(`${name}=`))
		?.split("=")[1];
}
export function getUserCurrent() {
	return decodeJwtBody(
		(getCookie(envConfig.ACCESS_TOKEN ?? "a_tk") || "") ?? "",
	);
}
export type RequestInterceptor = (
	options: RequestOptionsWithUrl,
) => Promise<void>;
export type ResponseInterceptor = (data: any) => Promise<any>;

export type DefaultAPIConfig = {
	baseURL: string;
	headers?: HeadersInit;
};

export default class FetchApi {
	private static instance: FetchApi;
	protected baseURL: string;
	private headers: HeadersInit;
	private requestInterceptors: RequestInterceptor[];
	private responseInterceptors: ResponseInterceptor[];

	constructor(config: DefaultAPIConfig, initialToken?: string) {
		this.baseURL = config.baseURL;
		this.headers = config.headers || {};
		this.requestInterceptors = [];
		this.responseInterceptors = [];

		this.setAuthorizationToken(initialToken || this.getCookieToken);
	}

	static getInstance(
		defaultConfig?: DefaultAPIConfig,
		initialToken?: string,
	): FetchApi {
		if (!FetchApi.instance) {
			if (!defaultConfig) {
				throw new Error(
					"Default API config is required when creating an instance",
				);
			}
			FetchApi.instance = new FetchApi(defaultConfig, initialToken);
		}
		return FetchApi.instance;
	}

	protected get isClient(): boolean {
		return typeof window !== "undefined";
	}

	private get getCookieToken(): string {
		if (this.isClient) {
			const token = getCookie(envConfig.ACCESS_TOKEN ?? "a_tk");
			if (token) return token;
		}
		return "";
	}

	setAuthorizationToken(token: string): void {
		if (!token) return;
		token = `Bearer ${token.replace(/[Bb]earer /, "")}`; // Remove bearer token text if it exists

		if (this.isClient)
			setCookie({ name: envConfig.ACCESS_TOKEN ?? "a_tk", value: token }); // Set token to cookie if in client-side environment
	}

	async delAuthorizationToken(): Promise<void> {
		if (this.isClient) clearCookie(envConfig.ACCESS_TOKEN ?? "a_tk");
	}

	addRequestInterceptor(interceptor: RequestInterceptor): void {
		this.requestInterceptors.push(interceptor);
	}

	addResponseInterceptor(interceptor: ResponseInterceptor): void {
		this.responseInterceptors.push(interceptor);
	}

	async setBaseURL(newBaseURL: string, _endpoint?: string): Promise<void> {
		this.baseURL = newBaseURL;
	}

	async get<T>(
		endpoint: string,
		params:
			| { [key: string]: string | string[] | number | undefined }
			| string
			| null = null,
		options: RequestOptions = {},
	): Promise<T> {
		if (params) {
			endpoint +=
				typeof params === "string"
					? `?${params}`
					: `?${encodeQueryUrl(params)}`;
		}
		return this.fetchData<T>(endpoint, { ...options, method: "GET" });
	}

	async post<T>(
		endpoint: string,
		data: any = {},
		options: RequestOptions = {},
	): Promise<T> {
		return this.fetchData(endpoint, {
			...options,
			method: "POST",
			body: data,
		});
	}

	async patch<T>(
		endpoint: string,
		data: any = {},
		options: RequestOptions = {},
	): Promise<T> {
		return this.fetchData(endpoint, {
			...options,
			method: "PATCH",
			body: data,
		});
	}

	async put<T>(
		endpoint: string,
		data: any = {},
		options: RequestOptions = {},
	): Promise<T> {
		return this.fetchData(endpoint, {
			...options,
			method: "PUT",
			body: data,
		});
	}

	async delete<T>(
		endpoint: string,
		data: any = {},
		options: RequestOptions = {},
	): Promise<T> {
		return this.fetchData(endpoint, {
			...options,
			method: "DELETE",
			body: data,
		});
	}

	async fetchData<T>(
		endpoint: string,
		options: RequestOptionsWithUrl = {},
	): Promise<T> {
		try {
			const isFormData = options.body instanceof FormData;
			const accessToken = this.isClient
				? getCookie(envConfig.ACCESS_TOKEN)
				: undefined;
			const requestOptions: RequestOptionsWithUrl = {
				...options,
				headers: {
					...this.headers,
					...(options?.headers || {}),
					...(isFormData ? {} : { "Content-Type": "application/json" }),
					Accept: "application/json",
					...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
				},
				body: isFormData
					? options.body
					: options?.body
						? JSON.stringify(options.body)
						: undefined,
				next: {
					revalidate: false,
					...options?.next,
				},
				cache: "no-cache",
			};

			if (options.baseURL) await this.setBaseURL(options.baseURL, endpoint);

			const api = isUrl(endpoint)
				? `${endpoint}`
				: `${this.baseURL.replace(/\/$/, "") + "/" + endpoint.replace(/^\//, "")}`;

			requestOptions.url = api;

			for (const interceptor of this.requestInterceptors) {
				await interceptor(requestOptions);
			}
			const response = await fetch(requestOptions.url, requestOptions);

			await this.handleErrors(response, options);

			if (response.status === 204) {
				return null as T;
			}

			const contentType = response.headers.get("Content-Type");
			if (!contentType || !contentType.includes("application/json")) {
				throw new ResponseError(
					`Invalid response format: Expected JSON but received ${
						contentType || "unknown format"
					}`,
					null,
					response.status,
					requestOptions.url,
				);
			}

			let responseData = await response.json();

			for (const interceptor of this.responseInterceptors) {
				responseData = await interceptor(responseData);
			}

			return responseData;
		} catch (error) {
			console.error(error);
			throw error;
		}
	}

	private async handleErrors(
		response: Response,
		_options: RequestOptionsWithUrl = {},
	): Promise<void> {
		if (!response.ok) {
			if (response.status === 401) {
				await this.delAuthorizationToken();
				if (this.isClient && window.location.pathname !== "/login") {
					window.location.replace("/login");
				}
			}

			const contentType = response.headers.get("Content-Type");

			// If not JSON response, throw error server error
			if (!contentType || !contentType.includes("application/json")) {
				throw new ResponseError(
					`Invalid response format: Expected JSON but received ${
						contentType || "unknown format"
					}`,
					null,
					response.status,
					response.url,
				);
			}

			// If JSON response, parse and throw error
			const errorData = await response.json();
			const api = response.url;
			const status =
				errorData.status || errorData.statusCode || response.status;
			const errorCode =
				errorData?.error?.code || errorData?.errorCode || "Response Error";
			const errorMessage =
				errorData?.error?.message ||
				errorData?.message ||
				response?.statusText ||
				errorData?.data ||
				"Unknown error";

			const message = `Status: ${status}\nCode: ${errorCode}\nMessage: ${errorMessage}\nAPI: ${api}`;

			throw new ResponseError(message, errorData, status, api);
		}
	}
}

export function isUrl(url: string): boolean {
	try {
		const parsedUrl = new URL(url);
		return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
	} catch (error) {
		console.warn(`Invalid URL: ${url}`);
		return false;
	}
}

function encodeQueryUrl(params: {
	[key: string]: string | number | string[] | undefined;
}): string {
	const queryString = Object.keys(params)
		.map((key) => {
			const value = params[key];
			if (value === undefined) return "";
			if (Array.isArray(value)) {
				return value
					.map((val) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
					.join("&");
			}
			return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
		})
		.filter((param) => param.length > 0)
		.join("&");
	return queryString;
}
