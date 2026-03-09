"use client";

import {
	AlertCircle,
	FileQuestion,
	RefreshCcw,
	ShieldAlert,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import LanguageSwitcher from "@/components/ui/common/LanguageSwitcher";
import { ModeToggle } from "@/components/ui/common/ModeToggle";

export default function HomePage() {
	const t = useTranslations("error");
	const router = useRouter();
	const [isTriggeringError, setIsTriggeringError] = useState(false);

	// Hàm test trang Error (error.tsx) bằng cách ném ra một lỗi runtime
	if (isTriggeringError) {
		throw new Error(
			"Test Error: Đây là lỗi giả lập để kiểm tra trang error.tsx",
		);
	}

	return (
		<div className="flex flex-col items-center justify-center min-h-screen gap-6 bg-background text-foreground transition-colors duration-300 p-4">
			<Card className="w-full max-w-md shadow-xl">
				<CardHeader>
					<CardTitle className="text-center text-2xl font-bold">
						{t("title")}
					</CardTitle>
				</CardHeader>
				<CardContent className="flex flex-col gap-6 items-center">
					{/* Cấu hình hệ thống */}
					<div className="grid grid-cols-2 gap-4 w-full">
						<div className="flex flex-col gap-2 items-center p-3 rounded-lg bg-muted/50">
							<span className="text-xs font-semibold uppercase opacity-60">
								Ngôn ngữ
							</span>
							<LanguageSwitcher />
						</div>
						<div className="flex flex-col gap-2 items-center p-3 rounded-lg bg-muted/50">
							<span className="text-xs font-semibold uppercase opacity-60">
								Giao diện
							</span>
							<ModeToggle />
						</div>
					</div>

					<div className="w-full h-px bg-border" />

					{/* Khu vực Test các trang lỗi */}
					<div className="grid grid-cols-1 gap-3 w-full">
						<span className="text-sm font-bold text-center opacity-70">
							Debug & Test Pages
						</span>

						{/* Test 404: Điều hướng đến một path không tồn tại */}
						<Button
							variant="outline"
							className="justify-start gap-2"
							onClick={() => router.push("/path-khong-ton-tai")}
						>
							<FileQuestion className="h-4 w-4 text-orange-500" />
							Test Trang 404 (Not Found)
						</Button>

						{/* Test 403: Điều hướng đến trang Forbidden đã tạo */}
						<Button
							variant="outline"
							className="justify-start gap-2"
							onClick={() => router.push("/forbidden")}
						>
							<ShieldAlert className="h-4 w-4 text-red-500" />
							Test Trang 403 (Forbidden)
						</Button>

						{/* Test Error: Kích hoạt throw error để bắt bởi error.tsx */}
						<Button
							variant="destructive"
							className="justify-start gap-2"
							onClick={() => setIsTriggeringError(true)}
						>
							<AlertCircle className="h-4 w-4" />
							Trigger System Error (error.tsx)
						</Button>

						{/* Test Loading: Reload trang để thấy loading.tsx (nếu có dữ liệu fetch) */}
						<Button
							variant="secondary"
							className="justify-start gap-2"
							onClick={() => window.location.reload()}
						>
							<RefreshCcw className="h-4 w-4 animate-spin-slow" />
							Test Trang Loading
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
