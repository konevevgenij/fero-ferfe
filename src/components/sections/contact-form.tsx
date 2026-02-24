"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircleIcon, SendIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type ContactFormData = {
	name: string;
	email: string;
	message: string;
};

export function ContactForm() {
	const t = useTranslations("ContactForm");
	const [submitted, setSubmitted] = useState(false);

	const contactSchema = z.object({
		name: z.string().min(2, t("nameError")),
		email: z.email({ message: t("emailError") }),
		message: z.string().min(10, t("messageError")),
	});

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<ContactFormData>({
		resolver: zodResolver(contactSchema),
	});

	const onSubmit = async (_data: ContactFormData) => {
		// Simulate form submission
		await new Promise((resolve) => setTimeout(resolve, 1000));
		setSubmitted(true);
	};

	if (submitted) {
		return (
			<Card className="border-0 bg-secondary/50 shadow-none">
				<CardContent className="flex flex-col items-center py-16 text-center">
					<CheckCircleIcon className="mb-4 size-12 text-green-600" />
					<h3 className="text-xl font-semibold">{t("successTitle")}</h3>
					<p className="mt-2 text-muted-foreground">{t("successMessage")}</p>
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className="border-0 bg-secondary/50 shadow-none">
			<CardContent className="pt-6">
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
					<div>
						<label htmlFor="name" className="mb-1.5 block text-sm font-medium">
							{t("nameLabel")}
						</label>
						<Input
							id="name"
							placeholder={t("namePlaceholder")}
							aria-invalid={!!errors.name}
							{...register("name")}
						/>
						{errors.name && (
							<p className="mt-1 text-sm text-destructive">
								{errors.name.message}
							</p>
						)}
					</div>

					<div>
						<label htmlFor="email" className="mb-1.5 block text-sm font-medium">
							{t("emailLabel")}
						</label>
						<Input
							id="email"
							type="email"
							placeholder={t("emailPlaceholder")}
							aria-invalid={!!errors.email}
							{...register("email")}
						/>
						{errors.email && (
							<p className="mt-1 text-sm text-destructive">
								{errors.email.message}
							</p>
						)}
					</div>

					<div>
						<label
							htmlFor="message"
							className="mb-1.5 block text-sm font-medium"
						>
							{t("messageLabel")}
						</label>
						<Textarea
							id="message"
							placeholder={t("messagePlaceholder")}
							rows={5}
							aria-invalid={!!errors.message}
							{...register("message")}
						/>
						{errors.message && (
							<p className="mt-1 text-sm text-destructive">
								{errors.message.message}
							</p>
						)}
					</div>

					<Button type="submit" className="w-full" disabled={isSubmitting}>
						{isSubmitting ? (
							t("submitting")
						) : (
							<>
								<SendIcon className="size-4" />
								{t("submit")}
							</>
						)}
					</Button>
				</form>
			</CardContent>
		</Card>
	);
}
