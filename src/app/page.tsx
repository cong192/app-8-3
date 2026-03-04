import LanguageSwitcher from "@/components/ui/common/LanguageSwitcher";
import { ModeToggle } from "@/components/ui/common/ModeToggle";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  const t = useTranslations("HomePage");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 bg-background text-foreground transition-colors duration-300">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">
            {t("title")}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 items-center">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Ngôn ngữ:</span>
            <LanguageSwitcher />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Giao diện:</span>
            <ModeToggle />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
