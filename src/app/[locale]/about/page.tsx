import { getTranslations, setRequestLocale } from "next-intl/server";
import { CompanyDescription } from "@/components/sections/company-description";
import { CompanyOverview } from "@/components/sections/company-overview";
import { Mission } from "@/components/sections/mission";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "Metadata" });
	return {
		title: t("aboutTitle"),
		description: t("aboutDescription"),
	};
}

export default async function AboutPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<div className="pt-20">
			<CompanyOverview />
			<CompanyDescription />
			<Mission />
		</div>
	);
}
