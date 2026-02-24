import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
	const t = useTranslations("NotFound");

	return (
		<div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
			<p className="text-8xl font-bold text-primary/20">404</p>
			<h1 className="mt-4 text-2xl font-bold tracking-tight">{t("heading")}</h1>
			<p className="mt-2 text-muted-foreground">{t("description")}</p>
			<Button asChild className="mt-8">
				<Link href="/">{t("backHome")}</Link>
			</Button>
		</div>
	);
}
