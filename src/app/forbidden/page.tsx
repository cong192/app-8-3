import { ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function ForbiddenPage() {
	const t = useTranslations("403");

	return (
		<div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
			<div className="bg-red-100 p-6 rounded-full dark:bg-red-900/20">
				<ShieldAlert className="h-16 w-16 text-red-600" />
			</div>
			<h1 className="text-4xl font-bold mt-6 text-slate-900 dark:text-slate-100">
				403 - Forbidden
			</h1>
			<p className="text-slate-500 mt-2 max-w-sm">
				{t("forbiddenDescription") ||
					"Bạn không có quyền truy cập vào tài nguyên này."}
			</p>
			<Button asChild className="mt-8">
				<Link href="/">{t("backHome") || "Quay về trang chủ"}</Link>
			</Button>
		</div>
	);
}
