import {
	BadgeDollarSignIcon,
	ShieldCheckIcon,
	TargetIcon,
	ZapIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card, CardContent } from "@/components/ui/card";

export async function Mission() {
	const t = await getTranslations("Mission");

	const missions = [
		{
			icon: ShieldCheckIcon,
			title: t("qualityTitle"),
			description: t("qualityDescription"),
		},
		{
			icon: BadgeDollarSignIcon,
			title: t("pricesTitle"),
			description: t("pricesDescription"),
		},
		{
			icon: ZapIcon,
			title: t("deliveryTitle"),
			description: t("deliveryDescription"),
		},
		{
			icon: TargetIcon,
			title: t("partnershipTitle"),
			description: t("partnershipDescription"),
		},
	];

	return (
		<section className="py-24">
			<div className="mx-auto max-w-6xl px-6">
				<div className="mb-16 text-center">
					<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
						{t("heading")}
					</h2>
				</div>

				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{missions.map((mission) => (
						<Card
							key={mission.title}
							className="border-0 bg-secondary/50 text-center shadow-none transition-colors hover:bg-secondary"
						>
							<CardContent className="pt-6">
								<div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
									<mission.icon className="size-6" />
								</div>
								<h3 className="text-sm font-semibold">{mission.title}</h3>
								<p className="mt-2 text-sm text-muted-foreground">
									{mission.description}
								</p>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
