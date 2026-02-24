import { getTranslations } from "next-intl/server";

export async function MapEmbed() {
	const t = await getTranslations("MapEmbed");

	return (
		<section className="bg-secondary/30 py-24">
			<div className="mx-auto max-w-6xl px-6">
				<div className="overflow-hidden rounded-2xl">
					<iframe
						title={t("title")}
						src="https://maps.google.com/maps?q=Orce+Nikolov+182,+Skopje,+North+Macedonia&t=&z=16&ie=UTF8&iwloc=&output=embed"
						width="100%"
						height="400"
						style={{ border: 0 }}
						allowFullScreen
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
					/>
				</div>
			</div>
		</section>
	);
}
