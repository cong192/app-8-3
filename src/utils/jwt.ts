export function decodeJwtBody(token: string) {
	try {
		// 1. Cấu trúc JWT là header.payload.signature -> Lấy phần giữa (index 1)
		const base64Url = token.split(".")[1];

		// 2. Nếu không có token hoặc sai định dạng
		if (!base64Url) return null;

		// 3. Chuẩn hóa Base64Url sang Base64 thường
		// (Thay '-' thành '+', '_' thành '/')
		const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");

		// 4. Giải mã Base64 và xử lý vấn đề hiển thị Tiếng Việt (Unicode)
		const jsonPayload = decodeURIComponent(
			window
				.atob(base64)
				.split("")
				.map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
				.join(""),
		);

		// 5. Chuyển chuỗi JSON thành Object
		return JSON.parse(jsonPayload);
	} catch (error) {
		console.error("Lỗi decode JWT:", error);
		return null;
	}
}
