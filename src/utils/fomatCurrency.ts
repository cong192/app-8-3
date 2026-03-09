/** Các mã tiền tệ được hỗ trợ */
export type CurrencyCode =
	// Tiền pháp định - không có số thập phân
	| "VND"
	| "JPY"
	| "KRW"
	| "IDR"
	| "CLP"
	| "ISK"
	| "BYR"
	| "UGX"
	| "PYG"
	| "RWF"
	| "VUV"
	// Tiền pháp định - 2 số thập phân
	| "USD"
	| "EUR"
	| "GBP"
	| "AUD"
	| "CAD"
	| "CHF"
	| "CNY"
	| "INR"
	| "BRL"
	| "RUB"
	| "SGD"
	| "THB"
	| "MXN"
	| "ZAR"
	| "NOK"
	| "SEK"
	| "DKK"
	| "PLN"
	| "TRY"
	| "HUF"
	| "CZK"
	| "ILS"
	| "PHP"
	| "MYR"
	| "NZD"
	| "HKD"
	| "TWD"
	| "AED"
	| "SAR"
	| "QAR"
	// Tiền pháp định - 3 số thập phân
	| "BHD"
	| "JOD"
	| "KWD"
	| "OMR"
	| "TND"
	| "LYD"
	// Tiền mã hóa
	| "BTC"
	| "ETH"
	| "LTC"
	| "XRP"
	| "BCH"
	| "ADA"
	| "DOT"
	| "LINK"
	| "BNB"
	| "SOL"
	| "USDT"
	| "USDC";

/** Kiểu hiển thị tiền tệ */
export type CurrencyDisplay = "symbol" | "code" | "name" | "narrowSymbol";

/** Kiểu hiển thị dấu âm */
export type CurrencySign = "standard" | "accounting";

/** Kiểu locale */
export type LocaleString = string;

/** Tùy chọn định dạng tiền tệ */
export interface FormatCurrencyOptions {
	/** Locale sử dụng (mặc định: theo tiền tệ) */
	locale?: LocaleString;
	/** Có hiển thị ký hiệu tiền hay không (mặc định: true) */
	showSymbol?: boolean;
	/** Cách hiển thị tiền tệ (mặc định: 'symbol') */
	display?: CurrencyDisplay;
	/** Dùng kiểu accounting cho số âm (mặc định: false) */
	accounting?: boolean;
	/** Có dùng phân tách hàng nghìn (mặc định: true) */
	useGrouping?: boolean;
	/** Ghi đè số thập phân tối thiểu */
	minimumFractionDigits?: number;
	/** Ghi đè số thập phân tối đa */
	maximumFractionDigits?: number;
}

/** Quy tắc tiền tệ */
export interface CurrencyRule {
	currency: CurrencyCode;
	decimals: number;
	locale: LocaleString;
	supported: boolean;
}

/** Kiểu hàm format tiền */
export type CurrencyFormatter = (
	amount: number | string,
	options?: FormatCurrencyOptions,
) => string;

// ===== CẤU HÌNH =====

/** Quy định số thập phân cho từng loại tiền */
const CURRENCY_DECIMALS: Record<CurrencyCode, number> = {
	// 0 số thập phân
	VND: 2,
	JPY: 0,
	KRW: 0,
	IDR: 0,
	CLP: 0,
	ISK: 0,
	BYR: 0,
	UGX: 0,
	PYG: 0,
	RWF: 0,
	VUV: 0,

	// 2 số thập phân (phổ biến nhất)
	USD: 2,
	EUR: 2,
	GBP: 2,
	AUD: 2,
	CAD: 2,
	CHF: 2,
	CNY: 2,
	INR: 2,
	BRL: 2,
	RUB: 2,
	SGD: 2,
	THB: 2,
	MXN: 2,
	ZAR: 2,
	NOK: 2,
	SEK: 2,
	DKK: 2,
	PLN: 2,
	TRY: 2,
	HUF: 2,
	CZK: 2,
	ILS: 2,
	PHP: 2,
	MYR: 2,
	NZD: 2,
	HKD: 2,
	TWD: 2,
	AED: 2,
	SAR: 2,
	QAR: 2,

	// 3 số thập phân
	BHD: 3,
	JOD: 3,
	KWD: 3,
	OMR: 3,
	TND: 3,
	LYD: 3,

	// Tiền mã hóa
	BTC: 8,
	ETH: 6,
	LTC: 8,
	XRP: 6,
	BCH: 8,
	ADA: 6,
	DOT: 6,
	LINK: 6,
	BNB: 6,
	SOL: 6,
	USDT: 2,
	USDC: 2,
} as const;

/** Locale mặc định cho từng loại tiền */
const CURRENCY_LOCALES: Record<CurrencyCode, LocaleString> = {
	USD: "en-US",
	EUR: "de-DE",
	GBP: "en-GB",
	JPY: "ja-JP",
	VND: "vi-VN",
	KRW: "ko-KR",
	CNY: "zh-CN",
	INR: "hi-IN",
	AUD: "en-AU",
	CAD: "en-CA",
	CHF: "de-CH",
	BRL: "pt-BR",
	RUB: "ru-RU",
	SGD: "en-SG",
	THB: "th-TH",
	MXN: "es-MX",
	ZAR: "en-ZA",
	NOK: "no-NO",
	SEK: "sv-SE",
	DKK: "da-DK",
	PLN: "pl-PL",
	TRY: "tr-TR",
	HUF: "hu-HU",
	CZK: "cs-CZ",
	ILS: "he-IL",
	PHP: "en-PH",
	MYR: "ms-MY",
	NZD: "en-NZ",
	HKD: "zh-HK",
	TWD: "zh-TW",
	AED: "ar-AE",
	SAR: "ar-SA",
	QAR: "ar-QA",
	IDR: "id-ID",
	CLP: "es-CL",
	ISK: "is-IS",
	BYR: "be-BY",
	UGX: "en-UG",
	PYG: "es-PY",
	RWF: "rw-RW",
	VUV: "en-VU",
	BHD: "ar-BH",
	JOD: "ar-JO",
	KWD: "ar-KW",
	OMR: "ar-OM",
	TND: "ar-TN",
	LYD: "ar-LY",
	BTC: "en-US",
	ETH: "en-US",
	LTC: "en-US",
	XRP: "en-US",
	BCH: "en-US",
	ADA: "en-US",
	DOT: "en-US",
	LINK: "en-US",
	BNB: "en-US",
	SOL: "en-US",
	USDT: "en-US",
	USDC: "en-US",
} as const;

// ===== HÀM TIỆN ÍCH =====

/**
 * Lấy số chữ số thập phân của một loại tiền
 */
export const getCurrencyDecimals = (currency: string): number => {
	const code = currency?.toString().toUpperCase() as CurrencyCode;
	return CURRENCY_DECIMALS[code] ?? 2;
};

/**
 * Lấy locale mặc định của một loại tiền
 */
export const getCurrencyLocale = (currency: string): LocaleString => {
	const code = currency?.toString().toUpperCase() as CurrencyCode;
	return CURRENCY_LOCALES[code] || "en-US";
};

/**
 * Làm tròn số tiền theo quy định của loại tiền
 */
export const roundCurrency = (
	amount: number | string,
	currency: string,
): number => {
	const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
	if (!numAmount || isNaN(numAmount)) return 0;

	const decimals = getCurrencyDecimals(currency);
	const factor = 10 ** decimals;
	return Math.round(numAmount * factor) / factor;
};

/**
 * Kiểm tra một loại tiền có được Intl.NumberFormat hỗ trợ không
 */
export const isCurrencySupported = (currency: string): boolean => {
	if (!currency) return false;

	try {
		const currencyCode = currency.toString().toUpperCase();
		new Intl.NumberFormat("en-US", {
			style: "currency",
			currency: currencyCode,
		}).format(1);
		return true;
	} catch {
		return false;
	}
};

/**
 * Chuyển chuỗi tiền tệ sang số
 */
export const parseCurrency = (
	currencyString: string | null | undefined,
): number => {
	if (!currencyString) return 0;

	// Xóa tất cả ký tự không phải số, trừ dấu chấm và phẩy
	const cleaned = currencyString
		.toString()
		.replace(/[^\d.,-]/g, "")
		.replace(",", ".");

	return parseFloat(cleaned) || 0;
};

// ===== HÀM FORMAT CHÍNH =====

/**
 * Hàm format tiền tệ chính
 */
export const formatCurrency = (
	amount: number | string,
	currency: string,
	options: FormatCurrencyOptions = {},
): string => {
	// Kiểm tra input
	const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
	if (isNaN(numAmount)) return "0";

	if (!currency) {
		console.warn("Cần truyền mã tiền tệ");
		return numAmount.toString();
	}

	const currencyCode = currency.toString().toUpperCase();
	const {
		locale = getCurrencyLocale(currencyCode),
		showSymbol = true,
		display = "symbol",
		accounting = false,
		useGrouping = true,
		minimumFractionDigits,
		maximumFractionDigits,
	} = options;

	// Làm tròn theo quy định tiền tệ
	const roundedAmount = roundCurrency(numAmount, currencyCode);
	const decimals = getCurrencyDecimals(currencyCode);

	const finalMinDecimals = minimumFractionDigits ?? decimals;
	const finalMaxDecimals = maximumFractionDigits ?? decimals;

	try {
		if (!showSymbol) {
			// Chỉ format số, không có ký hiệu tiền
			return new Intl.NumberFormat(locale, {
				minimumFractionDigits: finalMinDecimals,
				maximumFractionDigits: finalMaxDecimals,
				useGrouping,
			}).format(roundedAmount);
		}

		// Format kèm ký hiệu tiền
		const formatter = new Intl.NumberFormat(locale, {
			style: "currency",
			currency: currencyCode,
			currencyDisplay: display,
			currencySign: accounting ? "accounting" : "standard",
			minimumFractionDigits: finalMinDecimals,
			maximumFractionDigits: finalMaxDecimals,
			useGrouping,
		});

		return formatter.format(roundedAmount);
	} catch (error) {
		// Trường hợp không được hỗ trợ
		console.warn(
			`Tiền tệ ${currencyCode} không được hỗ trợ:`,
			(error as Error).message,
		);

		const formatted = new Intl.NumberFormat(locale, {
			minimumFractionDigits: finalMinDecimals,
			maximumFractionDigits: finalMaxDecimals,
			useGrouping,
		}).format(roundedAmount);

		return showSymbol ? `${currencyCode} ${formatted}` : formatted;
	}
};

// ===== HELPER CHO TỪNG LOẠI TIỀN =====

/** Format tiền Việt Nam Đồng */
export const formatVND = (
	amount: number | string,
	options: Omit<FormatCurrencyOptions, "locale"> = {},
): string => {
	return formatCurrency(amount, "VND", {
		locale: "vi-VN",
		...options,
	});
};

/** Format Đô la Mỹ */
export const formatUSD = (
	amount: number | string,
	options: Omit<FormatCurrencyOptions, "locale"> = {},
): string => {
	return formatCurrency(amount, "USD", {
		locale: "en-US",
		...options,
	});
};

/** Format Euro */
export const formatEUR = (
	amount: number | string,
	options: Omit<FormatCurrencyOptions, "locale"> = {},
): string => {
	return formatCurrency(amount, "EUR", {
		locale: "de-DE",
		...options,
	});
};

/** Format Bảng Anh */
export const formatGBP = (
	amount: number | string,
	options: Omit<FormatCurrencyOptions, "locale"> = {},
): string => {
	return formatCurrency(amount, "GBP", {
		locale: "en-GB",
		...options,
	});
};

/** Format Yên Nhật */
export const formatJPY = (
	amount: number | string,
	options: Omit<FormatCurrencyOptions, "locale"> = {},
): string => {
	return formatCurrency(amount, "JPY", {
		locale: "ja-JP",
		...options,
	});
};

/** Format Bitcoin */
export const formatBTC = (
	amount: number | string,
	options: FormatCurrencyOptions = {},
): string => {
	return formatCurrency(amount, "BTC", options);
};

/** Format Ethereum */
export const formatETH = (
	amount: number | string,
	options: FormatCurrencyOptions = {},
): string => {
	return formatCurrency(amount, "ETH", options);
};

// ===== HELPER NÂNG CAO =====

/** Format số tiền không có ký hiệu tiền */
export const formatAmount = (
	amount: number | string,
	currency: string = "USD",
	locale: LocaleString = "en-US",
): string => {
	return formatCurrency(amount, currency, {
		locale,
		showSymbol: false,
	});
};

/** Tạo formatter tái sử dụng */
export const createFormatter = (
	currency: string,
	defaultOptions: FormatCurrencyOptions = {},
): CurrencyFormatter => {
	return (
		amount: number | string,
		options: FormatCurrencyOptions = {},
	): string => {
		return formatCurrency(amount, currency, {
			...defaultOptions,
			...options,
		});
	};
};

/** Lấy thông tin quy tắc của một loại tiền */
export const getCurrencyRule = (currency: string): CurrencyRule => {
	const currencyCode = currency?.toString().toUpperCase() as CurrencyCode;
	const isSupported = currencyCode in CURRENCY_DECIMALS;

	return {
		currency: currencyCode,
		decimals: isSupported ? CURRENCY_DECIMALS[currencyCode] : 2,
		locale: isSupported ? CURRENCY_LOCALES[currencyCode] : "en-US",
		supported: isSupported && isCurrencySupported(currencyCode),
	};
};

/** Lấy danh sách tất cả các mã tiền được hỗ trợ */
export const getSupportedCurrencies = (): CurrencyCode[] => {
	return Object.keys(CURRENCY_DECIMALS) as CurrencyCode[];
};

/** Kiểm tra xem chuỗi có phải mã tiền hợp lệ hay không */
export const isValidCurrencyCode = (
	currency: string,
): currency is CurrencyCode => {
	const code = currency?.toString().toUpperCase() as CurrencyCode;
	return code in CURRENCY_DECIMALS;
};

// ===== VÍ DỤ & TEST =====
/**
 * 
 * if (typeof console !== 'undefined') {
    console.log('=== HELPER TIỀN TỆ TYPESCRIPT ===');

    console.log('Ví dụ cơ bản:');
    console.log('formatVND:', formatVND(1234567.89)); // ₫1.234.568
    console.log('formatUSD:', formatUSD(1234.56)); // $1,234.56
    console.log('formatEUR:', formatEUR(1234.56)); // 1.234,56 €
    console.log('formatBTC:', formatBTC(0.12345678)); // ₿0.12345678

    console.log('\nTùy chọn nâng cao:');
    console.log('Không có ký hiệu:', formatCurrency(1000, 'USD', { showSymbol: false }));
    console.log('Hiển thị code:', formatCurrency(1000, 'USD', { display: 'code' }));
    console.log('Kế toán:', formatCurrency(-500, 'USD', { accounting: true }));

    console.log('\nHàm tiện ích:');
    console.log('formatAmount:', formatAmount(1234.56, 'USD'));
    console.log('parseCurrency:', parseCurrency('$1,234.56'));
    console.log('roundCurrency:', roundCurrency(1234.567, 'USD'));
    console.log('getCurrencyRule:', getCurrencyRule('VND'));

    console.log('\nFormatter tái sử dụng:');
    const vndFormatter = createFormatter('VND', { locale: 'vi-VN' });
    const usdFormatter = createFormatter('USD', { accounting: true });

    console.log('VND Formatter:', vndFormatter(25000)); // ₫25.000
    console.log('USD Formatter:', usdFormatter(-100)); // ($100.00)
}
 */
