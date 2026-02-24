import { Geist } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
	getMessages,
	getTranslations,
	setRequestLocale,
} from "next-intl/server";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { routing } from "@/i18n/routing";
import "../globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin", "latin-ext"],
});

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "Metadata" });

	return {
		title: {
			default: t("title"),
			template: t("titleTemplate"),
		},
		description: t("description"),
		openGraph: {
			type: "website",
			locale: locale === "mk" ? "mk_MK" : "en_US",
			siteName: locale === "mk" ? "Феро-Ферфе" : "Fero-Ferfe",
			title: t("ogTitle"),
			description: t("ogDescription"),
		},
	};
}

export default async function LocaleLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;

	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	setRequestLocale(locale);

	const messages = await getMessages();

	return (
		<html lang={locale}>
			<body className={`${geistSans.variable} font-sans antialiased`}>
				<NextIntlClientProvider messages={messages}>
					<Header />
					<main className="min-h-screen">{children}</main>
					<Footer />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
