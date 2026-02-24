import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { Products } from "@/components/sections/products";
import { SocialProof } from "@/components/sections/social-proof";
import { ValueProps } from "@/components/sections/value-props";

export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<>
			<Hero />
			<ValueProps />
			<SocialProof />
			<Products />
		</>
	);
}
