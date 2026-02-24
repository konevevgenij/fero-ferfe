import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function ContactInfo() {
	const t = await getTranslations("ContactInfo");

	const contactDetails = [
		{
			icon: MapPinIcon,
			label: t("addressLabel"),
			value: t("addressValue"),
			href: "https://maps.google.com/?q=Orce+Nikolov+182+Skopje",
		},
		{
			icon: PhoneIcon,
			label: t("phoneLabel"),
			value: t("phoneValue"),
			href: "tel:+38970266375",
		},
		{
			icon: MailIcon,
			label: t("emailLabel"),
			value: t("emailValue"),
			href: "mailto:info@feroferfe.com",
		},
		{
			icon: ClockIcon,
			label: t("hoursLabel"),
			value: t("hoursValue"),
			href: undefined,
		},
	];

	return (
		<div className="space-y-6">
			<div>
				<h2 className="text-3xl font-bold tracking-tight">{t("heading")}</h2>
				<p className="mt-3 text-muted-foreground">{t("subheading")}</p>
			</div>

			<div className="space-y-5">
				{contactDetails.map((detail) => (
					<div key={detail.label} className="flex gap-4">
						<div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
							<detail.icon className="size-5" />
						</div>
						<div>
							<p className="text-sm font-medium">{detail.label}</p>
							{detail.href ? (
								<a
									href={detail.href}
									target={detail.href.startsWith("http") ? "_blank" : undefined}
									rel={
										detail.href.startsWith("http")
											? "noopener noreferrer"
											: undefined
									}
									className="mt-0.5 text-sm whitespace-pre-line text-muted-foreground transition-colors hover:text-primary"
								>
									{detail.value}
								</a>
							) : (
								<p className="mt-0.5 text-sm whitespace-pre-line text-muted-foreground">
									{detail.value}
								</p>
							)}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
