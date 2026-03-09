export type EnvConfigType = {
	[key: string]: string | undefined;
	API_BASE_URL: string | undefined;
	AUTH_BASE_URL: string | undefined;
	ACCESS_TOKEN: string | undefined;
	WS_BASE_URL: string | undefined;
};

const envConfig: EnvConfigType = {
	API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
	AUTH_BASE_URL: process.env.NEXT_PUBLIC_API_AUTH_BASE_URL,
	ACCESS_TOKEN: process.env.NEXT_PUBLIC_ACCESS_TOKEN,
	WS_BASE_URL: process.env.NEXT_PUBLIC_WSS_BASE_URL,
};

export default envConfig;
