import { DownloadIcon } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export async function Products() {
	const t = await getTranslations("Products");

	const products = [
		{
			name: t("rebarCoilName"),
			nameEn: t("rebarCoilNameEn"),
			image: "/images/venus-wire-brochure3.png",
			catalog: "/pdfs/Rebar-in-coil.pdf",
		},
		{
			name: t("rebarName"),
			nameEn: t("rebarNameEn"),
			image: "/images/bars.png",
			catalog: "/pdfs/Rebar.pdf",
		},
		{
			name: t("wireRodName"),
			nameEn: t("wireRodNameEn"),
			image: "/images/Untitled.png",
			catalog: "/pdfs/Wire-rod.pdf",
		},
		{
			name: t("wireMeshName"),
			nameEn: t("wireMeshNameEn"),
			image: "/images/wire.png",
			catalog: "/pdfs/Wire-products.pdf",
		},
	];

	return (
		<section className="bg-secondary/30 py-24">
			<div className="mx-auto max-w-6xl px-6">
				<div className="mb-16 text-center">
					<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
						{t("heading")}
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
						{t("subheading")}
					</p>
				</div>

				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{products.map((product) => (
						<Card
							key={product.nameEn}
							className="group overflow-hidden border-0 shadow-none transition-shadow hover:shadow-md"
						>
							<div className="relative aspect-square overflow-hidden bg-muted">
								<Image
									src={product.image}
									alt={product.name}
									fill
									className="object-cover transition-transform duration-300 group-hover:scale-105"
									sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
								/>
							</div>
							<CardContent className="pt-4">
								<h3 className="text-sm font-semibold">{product.name}</h3>
								<p className="mt-1 text-xs text-muted-foreground">
									{product.nameEn}
								</p>
								<Button
									asChild
									variant="ghost"
									size="sm"
									className="mt-3 w-full text-primary"
								>
									<a href={product.catalog} download>
										<DownloadIcon className="size-4" />
										{t("downloadCatalog")}
									</a>
								</Button>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
