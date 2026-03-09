import {
	type NextFetchEvent,
	type NextRequest,
	NextResponse,
} from "next/server";
import { getSession } from "@/actions/auth/auth";
import type { CustomMiddleware } from "./chain";

// Các route cần được bảo vệ (yêu cầu đăng nhập)
const protectedRoutes = ["/profile", "/dashboard", "/settings", "/user"];

// Các route chỉ dành cho khách chưa đăng nhập
const onlyGuestRoutes = ["/login", "/signup", "/forgot-password"];

export function withAuthMiddleware(
	middleware: CustomMiddleware,
): CustomMiddleware {
	return async (
		req: NextRequest,
		event: NextFetchEvent,
		response: NextResponse,
	) => {
		const session = (await getSession())?.data;
		const path = req.nextUrl.pathname;

		// Kiểm tra xem route hiện tại có phải là route protected không
		const isProtectedRoute = protectedRoutes.some(
			(route) => path === route || path.startsWith(`${route}/`),
		);

		// Nếu route cần bảo vệ và không có session, chuyển hướng đến trang đăng nhập
		if (isProtectedRoute && !session) {
			// chỉ lấy path và query string làm callbackUrl, không bao gồm hostname
			const callbackPath = `${req.nextUrl.pathname}${req.nextUrl.search}`;
			return NextResponse.redirect(
				new URL(
					`/login?callbackUrl=${encodeURIComponent(callbackPath)}`,
					req.nextUrl,
				),
			);
		}

		// Nếu có session (đã đăng nhập) và đang truy cập route chỉ dành cho khách
		if (session && onlyGuestRoutes.some((route) => path === route)) {
			const callbackUrl = req.nextUrl.searchParams.get("callbackUrl");
			if (callbackUrl) {
				return NextResponse.redirect(callbackUrl);
			}
			return NextResponse.redirect(new URL("/", req.nextUrl));
		}

		return middleware(req, event, response);
	};
}
