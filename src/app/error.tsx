"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		// Log lỗi ra hệ thống giám sát nếu có
		console.error(error);
	}, [error]);

	return (
		<div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
			<h2 className="text-2xl font-bold text-destructive">
				Đã xảy ra lỗi hệ thống!
			</h2>
			<p className="text-muted-foreground mt-2">
				Chúng tôi rất tiếc về sự cố này.
			</p>
			<div className="flex gap-4 mt-8">
				<Button onClick={() => reset()} variant="default">
					Thử lại
				</Button>
				<Button onClick={() => (window.location.href = "/")} variant="outline">
					Về trang chủ
				</Button>
			</div>
		</div>
	);
}
