import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactInfo } from "@/components/sections/contact-info";
import { MapEmbed } from "@/components/sections/map-embed";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "Metadata" });
	return {
		title: t("contactTitle"),
		description: t("contactDescription"),
	};
}

export default async function ContactPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<div className="pt-20">
			<section className="py-24">
				<div className="mx-auto max-w-6xl px-6">
					<div className="grid gap-12 lg:grid-cols-2">
						<ContactInfo />
						<ContactForm />
					</div>
				</div>
			</section>
			<MapEmbed />
		</div>
	);
}
