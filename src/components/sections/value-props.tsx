import { AnchorIcon, AwardIcon, BriefcaseIcon, RocketIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card, CardContent } from "@/components/ui/card";

export async function ValueProps() {
	const t = await getTranslations("ValueProps");

	const values = [
		{
			icon: AwardIcon,
			title: t("qualityTitle"),
			description: t("qualityDescription"),
		},
		{
			icon: AnchorIcon,
			title: t("loyaltyTitle"),
			description: t("loyaltyDescription"),
		},
		{
			icon: RocketIcon,
			title: t("reliabilityTitle"),
			description: t("reliabilityDescription"),
		},
		{
			icon: BriefcaseIcon,
			title: t("experienceTitle"),
			description: t("experienceDescription"),
		},
	];

	return (
		<section className="py-20">
			<div className="mx-auto max-w-6xl px-6">
				<div className="mb-12 text-center">
					<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
						{t("heading")}
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
						{t("subheading")}
					</p>
				</div>

				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{values.map((value) => (
						<Card
							key={value.title}
							className="border-0 bg-secondary/50 text-center shadow-none transition-colors hover:bg-secondary"
						>
							<CardContent className="pt-6">
								<div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
									<value.icon className="size-6" />
								</div>
								<h3 className="text-base font-semibold">{value.title}</h3>
								<p className="mt-2 text-sm text-muted-foreground">
									{value.description}
								</p>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
