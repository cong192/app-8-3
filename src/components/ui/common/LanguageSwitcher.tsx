"use client";

import { Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCookies } from "next-client-cookies";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function LanguageSwitcher() {
	const locale = useLocale();
	const router = useRouter();
	const cookies = useCookies();

	// Handle language change
	const handleLanguageChange = (newLocale: string) => {
		// Set the locale in cookies
		cookies.set("NEXT_LOCALE", newLocale);

		// Refresh the page to apply the new language
		router.refresh();
	};

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size="icon">
					<Globe className="h-5 w-5" />
					<span className="sr-only">Switch language</span>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuItem
					onClick={() => handleLanguageChange("en")}
					disabled={locale === "en"}
				>
					English
				</DropdownMenuItem>
				<DropdownMenuItem
					onClick={() => handleLanguageChange("vi")}
					disabled={locale === "vi"}
				>
					Tiếng Việt
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
