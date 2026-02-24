import {
	BuildingIcon,
	CalendarIcon,
	MapPinIcon,
	PackageIcon,
	StarIcon,
	TruckIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card, CardContent } from "@/components/ui/card";

export async function CompanyOverview() {
	const t = await getTranslations("CompanyOverview");

	const facts = [
		{
			icon: BuildingIcon,
			title: t("companyTitle"),
			description: t("companyDescription"),
		},
		{
			icon: CalendarIcon,
			title: t("foundedTitle"),
			description: t("foundedDescription"),
		},
		{
			icon: MapPinIcon,
			title: t("locationTitle"),
			description: t("locationDescription"),
		},
		{
			icon: TruckIcon,
			title: t("supplierTitle"),
			description: t("supplierDescription"),
		},
		{
			icon: PackageIcon,
			title: t("productsTitle"),
			description: t("productsDescription"),
		},
		{
			icon: StarIcon,
			title: t("characteristicsTitle"),
			description: t("characteristicsDescription"),
		},
	];

	return (
		<section className="py-24">
			<div className="mx-auto max-w-6xl px-6">
				<div className="mb-16 text-center">
					<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
						{t("heading")}
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
						{t("subheading")}
					</p>
				</div>

				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{facts.map((fact) => (
						<Card
							key={fact.title}
							className="border-0 bg-secondary/50 shadow-none"
						>
							<CardContent className="pt-6">
								<div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
									<fact.icon className="size-5" />
								</div>
								<h3 className="text-sm font-semibold">{fact.title}</h3>
								<p className="mt-1 text-sm text-muted-foreground">
									{fact.description}
								</p>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
