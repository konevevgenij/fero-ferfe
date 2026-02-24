"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";

export function Header() {
	const pathname = usePathname();
	const t = useTranslations("Header");
	const [scrolled, setScrolled] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);

	const isHeroPage = pathname === "/";
	const isTransparent = isHeroPage && !scrolled;

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 10);
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const navLinks = [
		{ href: "/about" as const, label: t("about") },
		{ href: "/contact" as const, label: t("contact") },
	];

	return (
		<header
			className={cn(
				"fixed top-0 right-0 left-0 z-50 transition-all duration-300",
				isTransparent
					? "bg-transparent"
					: "bg-white/95 shadow-sm backdrop-blur-md",
			)}
		>
			<nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
				<Link href="/" className="flex items-center gap-3">
					<Image
						src="/logos/logo-2.png"
						alt={t("logoAlt")}
						width={40}
						height={40}
						className={cn(
							"h-10 w-auto",
							isTransparent && "brightness-0 invert",
						)}
					/>
					<span
						className={cn(
							"text-xl font-bold tracking-tight",
							isTransparent ? "text-white" : "text-foreground",
						)}
					>
						{t("logoAlt")}
					</span>
				</Link>

				{/* Desktop nav */}
				<div className="hidden items-center gap-8 md:flex">
					{navLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className={cn(
								"text-sm font-medium transition-colors hover:text-primary",
								pathname === link.href
									? "text-primary"
									: isTransparent
										? "text-white hover:text-white/80"
										: "text-muted-foreground",
							)}
						>
							{link.label}
						</Link>
					))}
					<LanguageSwitcher isTransparent={isTransparent} />
				</div>

				{/* Mobile toggle */}
				<button
					type="button"
					className="flex flex-col gap-1.5 md:hidden"
					onClick={() => setMobileOpen(!mobileOpen)}
					aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
					aria-expanded={mobileOpen}
				>
					<span
						className={cn(
							"h-0.5 w-6 transition-transform",
							isTransparent ? "bg-white" : "bg-foreground",
							mobileOpen && "translate-y-2 rotate-45",
						)}
					/>
					<span
						className={cn(
							"h-0.5 w-6 transition-opacity",
							isTransparent ? "bg-white" : "bg-foreground",
							mobileOpen && "opacity-0",
						)}
					/>
					<span
						className={cn(
							"h-0.5 w-6 transition-transform",
							isTransparent ? "bg-white" : "bg-foreground",
							mobileOpen && "-translate-y-2 -rotate-45",
						)}
					/>
				</button>
			</nav>

			{/* Mobile menu */}
			{mobileOpen && (
				<div className="border-t bg-white/95 backdrop-blur-md md:hidden">
					<div className="flex flex-col gap-4 px-6 py-6">
						{navLinks.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								onClick={() => setMobileOpen(false)}
								className={cn(
									"text-base font-medium transition-colors hover:text-primary",
									pathname === link.href
										? "text-primary"
										: "text-muted-foreground",
								)}
							>
								{link.label}
							</Link>
						))}
						<LanguageSwitcher isTransparent={false} />
					</div>
				</div>
			)}
		</header>
	);
}
