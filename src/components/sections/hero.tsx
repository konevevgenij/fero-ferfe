import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export async function Hero() {
	const t = await getTranslations("Hero");

	return (
		<section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
			{/* Background */}
			<Image
				src="/photos/city-skyline.jpg"
				alt=""
				fill
				className="object-cover"
				priority
				sizes="100vw"
			/>
			<div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

			{/* Content */}
			<div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
				<p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-white/70">
					{t("label")}
				</p>
				<h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
					{t("title")}
				</h1>
				<p className="mx-auto mt-6 max-w-xl text-lg text-white/80 sm:text-xl">
					{t("description")}
				</p>

				<div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
					<Button asChild size="lg" className="min-w-[160px]">
						<Link href="/about">{t("aboutButton")}</Link>
					</Button>
					<Button
						asChild
						variant="outline"
						size="lg"
						className="min-w-[160px] border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
					>
						<Link href="/contact">{t("contactButton")}</Link>
					</Button>
				</div>
			</div>
		</section>
	);
}
