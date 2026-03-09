import envConfig, { type EnvConfigType } from "@/utils/config";

import FetchApi, { type DefaultAPIConfig, isUrl } from "./base-service";

const PREFIX_PUBLIC_ENV = "NEXT_PUBLIC_";

export default class HttpService extends FetchApi {
	private constructor(config: DefaultAPIConfig, initialToken?: string) {
		super(
			{
				...config,
				headers: {
					...config.headers,
				},
			},
			initialToken,
		);

		this.baseURL = envConfig.API_BASE_URL ?? "";
	}

	static getInstance(
		config?: DefaultAPIConfig,
		initialToken?: string,
	): HttpService {
		const defaultBaseURL: string = envConfig.API_BASE_URL ?? "";
		config = config ?? ({ baseURL: defaultBaseURL } as DefaultAPIConfig);
		return new HttpService(config, initialToken);
	}

	async setBaseURL(newBaseURL: string, endpoint?: string): Promise<void> {
		this.baseURL = this.getHostname(newBaseURL, endpoint);
	}

	private getHostname(host: string, endpoint?: string): string {
		if (isUrl(host) || ["/"].includes(host)) return host;

		const prefixPublicEnv = this.isClient ? PREFIX_PUBLIC_ENV : "";

		const fullHost = `${prefixPublicEnv}${host}`;
		const hostname =
			envConfig[fullHost as keyof EnvConfigType] || process.env[fullHost] || "";

		if (!hostname && endpoint) {
			throw new Error(
				`The baseURL '${host}' isn't a URL or a defined environment variable in the endpoint '${endpoint}'.\nPlease check the baseURL argument.`,
			);
		}
		return hostname;
	}
}

export const API = HttpService.getInstance();
