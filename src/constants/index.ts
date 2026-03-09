export const STALE_TIME_DATA_CACHE_SHORT = 1000 * 60 * 20; // 20 minutes
export const STALE_TIME_DATA_CACHE_LONG = 1000 * 60 * 60; // 1 hour

export const VAT_ID_MAP: Record<
	1 | 2 | 3 | 4,
	{ label: string; rate: number; isVat: boolean }
> = {
	1: { label: "0%", rate: 0, isVat: false },
	2: { label: "5%", rate: 5, isVat: true },
	3: { label: "8%", rate: 8, isVat: true },
	4: { label: "10%", rate: 10, isVat: true },
};
