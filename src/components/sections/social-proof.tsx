import { HandshakeIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function SocialProof() {
	const t = await getTranslations("SocialProof");

	return (
		<section className="py-20">
			<div className="mx-auto max-w-3xl px-6 text-center">
				<div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
					<HandshakeIcon className="size-8" />
				</div>
				<p className="text-2xl font-semibold tracking-tight sm:text-3xl">
					{t("heading")}
				</p>
				<p className="mx-auto mt-4 max-w-lg text-muted-foreground">
					{t("description")}
				</p>
			</div>
		</section>
	);
}
