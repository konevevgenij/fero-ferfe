import {
	FacebookIcon,
	InstagramIcon,
	LinkedinIcon,
	MailIcon,
	MapPinIcon,
	PhoneIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/i18n/navigation";

export async function Footer() {
	const t = await getTranslations("Footer");

	return (
		<footer className="bg-foreground text-primary-foreground">
			<div className="mx-auto max-w-6xl px-6 py-16">
				<div className="grid gap-12 md:grid-cols-3">
					{/* Brand */}
					<div>
						<h3 className="text-lg font-semibold">{t("brand")}</h3>
						<p className="mt-3 text-sm whitespace-pre-line text-primary-foreground/70">
							{t("tagline")}
						</p>
					</div>

					{/* Links */}
					<div>
						<h4 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/50">
							{t("navigation")}
						</h4>
						<nav className="mt-4 flex flex-col gap-3">
							<Link
								href="/"
								className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
							>
								{t("home")}
							</Link>
							<Link
								href="/about"
								className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
							>
								{t("about")}
							</Link>
							<Link
								href="/contact"
								className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
							>
								{t("contact")}
							</Link>
						</nav>
					</div>

					{/* Contact */}
					<div>
						<h4 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/50">
							{t("contactHeading")}
						</h4>
						<div className="mt-4 flex flex-col gap-3">
							<a
								href="tel:+38970266375"
								className="flex items-center gap-2 text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
							>
								<PhoneIcon className="size-4" />
								{t("phone")}
							</a>
							<a
								href="mailto:info@feroferfe.com"
								className="flex items-center gap-2 text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
							>
								<MailIcon className="size-4" />
								{t("email")}
							</a>
							<span className="flex items-center gap-2 text-sm text-primary-foreground/70">
								<MapPinIcon className="size-4 shrink-0" />
								{t("address")}
							</span>
						</div>
					</div>
				</div>

				<Separator className="my-10 bg-primary-foreground/10" />

				<div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
					<div className="flex flex-col items-center gap-1 sm:items-start">
						<p className="text-xs text-primary-foreground/50">
							{t("copyright", { year: new Date().getFullYear() })}
						</p>
						<p className="text-xs text-primary-foreground/50">
							{t("madeBy")}{" "}
							<a
								href="https://www.doozyx.com"
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary-foreground/70 transition-colors hover:text-primary-foreground"
							>
								DoozyX
							</a>
						</p>
					</div>

					{/* Social */}
					<div className="flex items-center gap-4">
						<a
							href="https://facebook.com"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Facebook"
							className="text-primary-foreground/50 transition-colors hover:text-primary-foreground"
						>
							<FacebookIcon className="size-5" />
						</a>
						<a
							href="https://instagram.com"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Instagram"
							className="text-primary-foreground/50 transition-colors hover:text-primary-foreground"
						>
							<InstagramIcon className="size-5" />
						</a>
						<a
							href="https://linkedin.com"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="LinkedIn"
							className="text-primary-foreground/50 transition-colors hover:text-primary-foreground"
						>
							<LinkedinIcon className="size-5" />
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
}
