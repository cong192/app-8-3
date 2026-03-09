import { toast } from "sonner";

/* eslint-disable @typescript-eslint/no-explicit-any */
export const sanitizeSearchInput = (input: string): string => {
	if (!input) return "";

	const trimmed = input.slice(0, 100);

	return trimmed
		.replace(/['";\\]/g, "") // Loại bỏ dấu nháy đơn, nháy kép, dấu chấm phẩy, dấu backslash
		.replace(/--/g, "") // Loại bỏ SQL comment
		.replace(/\/\*/g, "") // Loại bỏ block comment start
		.replace(/\*\//g, "") // Loại bỏ block comment end
		.replace(/union\s+select/gi, "") // Loại bỏ UNION SELECT
		.replace(/\bdrop\b/gi, "") // Loại bỏ DROP
		.replace(/\bdelete\b/gi, "") // Loại bỏ DELETE
		.replace(/\bupdate\b/gi, "") // Loại bỏ UPDATE
		.replace(/\binsert\b/gi, ""); // Loại bỏ INSERT
};

export const fileToBase64 = (file: File): Promise<string> => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.readAsDataURL(file);
		reader.onload = () => {
			// Remove the data:application/pdf;base64, part from the base64 string
			const base64String = reader.result as string;
			const base64Content = base64String.split(",")[1];
			resolve(base64Content);
		};
		reader.onerror = (error) => reject(error);
	});
};

/**
 * Chuyển đổi chuỗi base64 thành định dạng data URL
 * @param base64String Chuỗi base64 cần chuyển đổi (không bao gồm phần prefix data:image/...)
 * @param mimeType Loại MIME của hình ảnh (mặc định là 'image/jpeg')
 * @returns Chuỗi data URL đầy đủ có dạng data:image/jpeg;base64,...
 */
export const base64ToDataUrl = (
	base64String: string,
	mimeType: string = "image/jpeg",
): string => {
	// Kiểm tra nếu chuỗi base64 đã có định dạng data URL
	if (base64String.startsWith("data:")) {
		return base64String;
	}

	// Kiểm tra và làm sạch chuỗi base64 nếu cần
	const cleanBase64 = base64String.trim();

	// Trả về chuỗi data URL hoàn chỉnh
	return `data:${mimeType};base64,${cleanBase64}`;
};

// Hàm chuyển tiếng Việt có dấu sang không dấu
export function removeVietnameseTones(str: string): string {
	return str
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.replace(/đ/g, "d")
		.replace(/Đ/g, "D")
		.replace(/[^a-zA-Z0-9 ]/g, "")
		.replace(/\s+/g, " ")
		.trim();
}
/**
 * Chuyển đổi chuỗi base64 thành File object
 * @param base64String Chuỗi base64 (có thể có hoặc không có prefix data:...)
 * @param fileName Tên file muốn tạo
 * @param mimeType Loại MIME của file (nếu không có sẽ cố gắng lấy từ prefix hoặc mặc định là 'application/octet-stream')
 * @returns File object
 */
export const base64ToFile = (
	base64String: string,
	fileName: string,
	mimeType?: string,
): File => {
	let _mimeType = mimeType || "application/octet-stream";
	let _base64 = base64String;

	// Nếu có prefix data:... thì tách mimeType và base64
	const matches = base64String.match(/^data:(.*?);base64,(.*)$/);
	if (matches) {
		_mimeType = matches[1] || _mimeType;
		_base64 = matches[2];
	}

	const byteString = atob(_base64);
	const ab = new ArrayBuffer(byteString.length);
	const ia = new Uint8Array(ab);
	for (let i = 0; i < byteString.length; i++) {
		ia[i] = byteString.charCodeAt(i);
	}
	return new File([ab], fileName, { type: _mimeType });
};

/**
 * Truy cập an toàn vào một thuộc tính lồng nhau của một đối tượng bằng chuỗi đường dẫn.
 * Nếu bất kỳ thuộc tính nào trên đường dẫn không tồn tại, hàm sẽ trả về giá trị mặc định.
 * * @template T - Kiểu dữ liệu mong muốn của giá trị trả về. Mặc định là `any`.
 * @param {any} obj - Đối tượng gốc để truy vấn.
 * @param {string} path - Chuỗi đường dẫn đến thuộc tính (ví dụ: 'user.profile.name' hoặc 'users[0].id').
 * @param {T} [defaultValue] - Giá trị sẽ được trả về nếu không tìm thấy đường dẫn.
 * @returns {T} Giá trị tìm thấy tại đường dẫn, hoặc giá trị mặc định.
 * giống lodash
 */

export function get<T = any>(obj: any, path: string, defaultValue?: T): T {
	/**
	 * Hàm nội bộ để thực hiện việc duyệt qua đối tượng.
	 * @param {RegExp} regexp - Biểu thức chính quy để tách chuỗi đường dẫn.
	 */
	const travel = (regexp: RegExp): any =>
		String.prototype.split
			.call(path, regexp)
			.filter(Boolean) // Loại bỏ các chuỗi rỗng sau khi tách
			.reduce((res: any, key: string) => {
				// Chỉ tiếp tục truy cập nếu `res` không phải là null hoặc undefined
				if (res !== null && res !== undefined) {
					return res[key];
				}
				return res;
			}, obj);

	// Thử duyệt với 2 loại biểu thức chính quy để hỗ trợ nhiều định dạng đường dẫn
	const result = travel(/[,[\]]+?/) || travel(/[,[\].]+?/);

	// Nếu kết quả không xác định hoặc bằng đối tượng ban đầu (đường dẫn không hợp lệ),
	// trả về giá trị mặc định. Ngược lại, trả về kết quả tìm thấy.
	const finalResult =
		result === undefined || result === obj ? defaultValue : result;

	return finalResult as T;
}

/**
 * Formats a numeric value as a currency string with optional locale and fractionDigits.
 *
 * @param value - The numeric value to format. If null/NaN, returns an empty string.
 * @param currency - The ISO 4217 currency code (e.g., 'USD', 'EUR'). Defaults to 'USD'.
 * @param options - Optional config:
 *   - locale: e.g., 'en-US', 'vi-VN', 'ja-JP'. Default: 'en-US'
 *   - fractionDigits: override default fraction digits (e.g., 0, 2). Default: auto by currency
 *
 * @returns The formatted currency string, or an empty string if the input is invalid.
 *
 * @example
 * formatCurrency(1234.56, 'USD'); // "$1,234.56"
 * formatCurrency(7890, 'EUR', { locale: 'de-DE' }); // "7.890,00 €"
 * formatCurrency(1234.56, 'VND', { locale: 'vi-VN' }); // "1.235 ₫"
 * formatCurrency(1234.56, 'USD', { fractionDigits: 0 }); // "$1,235"
 */
export const formatCurrency = (
	value: number | null | undefined,
	currency: string = "USD",
	options?: {
		locale?: string;
		fractionDigits?: number;
		showCurrencySymbol?: boolean; // mặc định = false
	},
): string => {
	if (value == null || isNaN(value)) return "";

	const locale = options?.locale ?? "en-US";

	const defaultFractions: Record<string, number> = {
		USD: 2,
		EUR: 2,
		VND: 0,
		JPY: 0,
	};

	const fractionDigits =
		options?.fractionDigits ?? defaultFractions[currency] ?? 2;

	// Nếu showCurrencySymbol không được truyền → mặc định false
	const showSymbol = options?.showCurrencySymbol ?? false;

	if (showSymbol) {
		// Format có đơn vị tiền
		return new Intl.NumberFormat(locale, {
			style: "currency",
			currency,
			minimumFractionDigits: fractionDigits,
			maximumFractionDigits: fractionDigits,
		}).format(value);
	}

	// Format chỉ số, không có đơn vị
	return new Intl.NumberFormat(locale, {
		style: "decimal",
		minimumFractionDigits: fractionDigits,
		maximumFractionDigits: fractionDigits,
	}).format(value);
};
// Date helpers (dd/MM/yyyy)
export function parseDDMMYYYY(s?: string | null): Date | undefined {
	if (!s) return undefined;
	const parts = s.split("/").map((x) => parseInt(x, 10));
	if (parts.length !== 3) return undefined;
	const [dd, mm, yyyy] = parts;
	if (!dd || !mm || !yyyy) return undefined;
	const d = new Date(yyyy, mm - 1, dd);
	return Number.isNaN(d.getTime()) ? undefined : d;
}

export function formatDDMMYYYY(d?: Date | null): string {
	if (!d) return "";
	const dd = String(d.getDate()).padStart(2, "0");
	const mm = String(d.getMonth() + 1).padStart(2, "0");
	const yyyy = d.getFullYear();
	return `${dd}/${mm}/${yyyy}`;
}
export const fmt = (n?: number | null) =>
	typeof n === "number"
		? new Intl.NumberFormat("vi-VN", {
				minimumFractionDigits: 2,
				maximumFractionDigits: 2,
			}).format(n)
		: "";
const getMimeTypeByExtension = (fileExtension: string): string => {
	// Chuyển extension thành chữ thường để so sánh
	const ext = fileExtension.toLowerCase().replace(".", "");

	switch (ext) {
		case "pdf":
			return "application/pdf";
		case "xlsx":
		case "xls":
			return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
		case "docx":
		case "doc":
			return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
		case "zip":
			return "application/zip";
		case "csv":
			return "text/csv";
		default:
			// Kiểu mặc định an toàn
			return "application/octet-stream";
	}
};

export const downloadFileFromBase64 = (
	base64String: string,
	tenFile: string,
	fileExtension: string = "xlsx",
) => {
	try {
		// 1. Xác định MIME Type dựa trên extension
		const mimeType = getMimeTypeByExtension(fileExtension);

		// 2. Tạo tên file hoàn chỉnh
		// Đảm bảo tên file chứa extension chính xác
		const fileName = `${tenFile}.${fileExtension.replace(".", "")}`;

		// 3. Chuyển Base64 thành File/Blob
		// Giả định base64ToFile(base64String, fileName, mimeType) đã được định nghĩa ở ngoài scope
		// Note: Dù bạn truyền fileName vào đây, MIME type mới là quan trọng nhất.
		// Tuy nhiên, để tránh lỗi, ta truyền fileName đã chuẩn hóa.
		const file = base64ToFile(base64String, fileName, mimeType);

		// 4. Tạo Object URL và kích hoạt tải xuống
		const blobUrl = URL.createObjectURL(file);

		const link = document.createElement("a");
		link.href = blobUrl;
		link.download = fileName; // Sử dụng tên file đã chuẩn hóa
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);

		// Giải phóng Object URL
		URL.revokeObjectURL(blobUrl);
	} catch (error) {
		console.error("Error downloading file:", error);
		toast.error("Lỗi khi xử lý và tải file xuống.");
	}
};

// quy đổi tiền của tour sản phẩm
export type TyGiaItem = {
	id: number;
	maNgoaiTeId: number;
	maNgoaiTe: string;
	maQuyDoiId: number;
	maQuyDoi: string;
	tyGiaChia: number;
	tyGiaNhan: number;
	tyGiaQuyDoi: number;
	moTa: string;
	hieuLuc: boolean;
	dateUpdated: string;
};

// 1 cạnh trong đồ thị tỷ giá: from -> to với hệ số nhân
export type RateEdge = {
	toId: number;
	factor: number; // amount_to = amount_from * factor
};

// Đồ thị tỷ giá: mỗi currencyId có list cạnh đi ra
export type RateGraph = Record<number, RateEdge[]>;

/**
 * Xây đồ thị tỷ giá từ danh sách TyGiaItem.
 *
 * Với mỗi bản ghi:
 * - Chiều maNgoaiTe -> maQuyDoi dùng tyGiaChia: amount_to = amount_from / tyGiaChia
 *   => factor = 1 / tyGiaChia
 * - Chiều maQuyDoi -> maNgoaiTe dùng tyGiaNhan: amount_to = amount_from * tyGiaNhan
 *   => factor = tyGiaNhan
 */
export function buildRateGraph(list: TyGiaItem[]): RateGraph {
	const graph: RateGraph = {};

	const addEdge = (from: number, to: number, factor: number): void => {
		if (!graph[from]) {
			graph[from] = [];
		}
		graph[from].push({ toId: to, factor });
	};

	list.forEach((item) => {
		const { maNgoaiTeId, maQuyDoiId, tyGiaChia, tyGiaNhan } = item;

		// maNgoaiTe -> maQuyDoi (CHIA)
		if (Number.isFinite(tyGiaChia) && tyGiaChia !== 0) {
			const factor = 1 / tyGiaChia;
			addEdge(maNgoaiTeId, maQuyDoiId, factor);
		}

		// maQuyDoi -> maNgoaiTe (NHÂN)
		if (Number.isFinite(tyGiaNhan) && tyGiaNhan !== 0) {
			const factor = tyGiaNhan;
			addEdge(maQuyDoiId, maNgoaiTeId, factor);
		}
	});

	return graph;
}

/**
 * Tìm hệ số quy đổi từ fromId -> toId bằng BFS trên đồ thị tỷ giá.
 * Kết quả là 1 factor sao cho: amount_to = amount_from * factor.
 *
 * Nếu không tìm được đường quy đổi, trả về null.
 */
export function findRate(
	graph: RateGraph,
	fromId: number,
	toId: number,
): number | null {
	if (fromId === toId) return 1;

	const visited = new Set<number>();
	const queue: Array<{ id: number; rate: number }> = [{ id: fromId, rate: 1 }];

	while (queue.length > 0) {
		const current = queue.shift();
		if (!current) break;

		const { id, rate } = current;

		if (id === toId) {
			return rate;
		}

		if (visited.has(id)) continue;
		visited.add(id);

		const edges = graph[id] ?? [];
		for (const edge of edges) {
			if (!visited.has(edge.toId)) {
				queue.push({
					id: edge.toId,
					rate: rate * edge.factor,
				});
			}
		}
	}

	return null;
}

/**
 * Quy đổi tiền với đồ thị đã build sẵn.
 * Nếu không tìm được đường, trả về amount gốc (không convert).
 */
export function convertByGraph(
	amount: number,
	fromCurrencyId: number,
	toCurrencyId: number,
	graph: RateGraph,
): number {
	if (!amount || fromCurrencyId === toCurrencyId) return amount;

	const rate = findRate(graph, fromCurrencyId, toCurrencyId);
	if (rate === null) return amount;

	return amount * rate;
}

/**
 * Quy đổi tiền chỉ với danh sách TyGiaItem (tự build graph bên trong).
 * Hợp cho những chỗ dùng 1 lần, không cần tối ưu.
 */
export function convertAmount(
	amount: number,
	fromCurrencyId: number,
	toCurrencyId: number,
	list: TyGiaItem[],
): number {
	if (!amount || fromCurrencyId === toCurrencyId) return amount;
	if (!list.length) return amount;

	const graph = buildRateGraph(list);
	return convertByGraph(amount, fromCurrencyId, toCurrencyId, graph);
}

/**
 * Quy đổi tiền về 1 loại tiền gốc (baseCurrencyId) với danh sách TyGiaItem.
 */
export function convertToBaseCurrency(
	amount: number,
	fromCurrencyId: number,
	baseCurrencyId: number,
	list: TyGiaItem[],
): number {
	return convertAmount(amount, fromCurrencyId, baseCurrencyId, list);
}

/**
 * Factory tiện dụng: tạo converter dùng chung graph cho nhiều lần convert.
 * Hợp để dùng trong hook (useMemo) hoặc service long-lived.
 */
export function createTyGiaConverter(list: TyGiaItem[]) {
	const graph = buildRateGraph(list);

	return {
		graph,
		/**
		 * Quy đổi từ fromCurrencyId sang toCurrencyId dùng graph đã cache.
		 */
		convert(
			amount: number,
			fromCurrencyId: number,
			toCurrencyId: number,
		): number {
			return convertByGraph(amount, fromCurrencyId, toCurrencyId, graph);
		},

		/**
		 * Quy đổi từ fromCurrencyId về baseCurrencyId dùng graph đã cache.
		 */
		convertToBase(
			amount: number,
			fromCurrencyId: number,
			baseCurrencyId: number,
		): number {
			return convertByGraph(amount, fromCurrencyId, baseCurrencyId, graph);
		},
	};
}
