import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function NotFound() {
	const t = useTranslations("404");
	return (
		<div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
			<h1 className="text-9xl font-bold text-primary">404</h1>
			<h2 className="text-2xl font-semibold mt-4">{t("title")}</h2>
			<p className="text-muted-foreground mt-2 max-w-md">
				{t("notFoundDescription")}
			</p>
			<Button asChild className="mt-8">
				<Link href="/">{t("backHome")}</Link>
			</Button>
		</div>
	);
}
