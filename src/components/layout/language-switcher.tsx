"use client";

import { GlobeIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const localeLabels: Record<Locale, string> = {
	mk: "Македонски",
	en: "English",
};

const localeShort: Record<Locale, string> = {
	mk: "МК",
	en: "EN",
};

export function LanguageSwitcher({
	isTransparent,
}: {
	isTransparent: boolean;
}) {
	const t = useTranslations("LanguageSwitcher");
	const locale = useLocale() as Locale;
	const router = useRouter();
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				setOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	function switchTo(newLocale: Locale) {
		router.replace(pathname, { locale: newLocale });
		setOpen(false);
	}

	return (
		<div ref={ref} className="relative">
			<button
				type="button"
				onClick={() => setOpen(!open)}
				aria-expanded={open}
				aria-label={t("label")}
				className={cn(
					"flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold tracking-wide transition-colors",
					isTransparent
						? "border border-white/60 text-white hover:bg-white/10"
						: "border border-border text-foreground hover:bg-secondary",
				)}
			>
				<GlobeIcon className="size-3.5" />
				{localeShort[locale]}
			</button>

			{open && (
				<div className="absolute right-0 z-50 mt-1.5 min-w-[140px] overflow-hidden rounded-md border bg-white shadow-lg">
					{routing.locales.map((l) => (
						<button
							key={l}
							type="button"
							onClick={() => switchTo(l)}
							className={cn(
								"flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-secondary",
								l === locale
									? "font-semibold text-primary"
									: "text-muted-foreground",
							)}
						>
							{localeLabels[l]}
						</button>
					))}
				</div>
			)}
		</div>
	);
}
