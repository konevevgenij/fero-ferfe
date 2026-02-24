import Image from "next/image";
import { getTranslations } from "next-intl/server";

export async function CompanyDescription() {
	const t = await getTranslations("CompanyDescription");

	return (
		<section className="bg-secondary/30 py-24">
			<div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
				<div>
					<h2 className="text-3xl font-bold tracking-tight">{t("heading")}</h2>
					<div className="mt-6 space-y-4 text-muted-foreground">
						<p>{t("paragraph1")}</p>
						<p>{t("paragraph2")}</p>
						<p>{t("paragraph3")}</p>
					</div>
				</div>

				<div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
					<Image
						src="/photos/steel-construction.jpg"
						alt={t("imageAlt")}
						fill
						className="object-cover"
						sizes="(max-width: 1024px) 100vw, 50vw"
					/>
				</div>
			</div>
		</section>
	);
}
