import type { Metadata } from "next"
import { LandingPage } from "@/templates/landing-page"

export const metadata: Metadata = {
	title: "Site.set",
	description: "Venda seus produtos como afiliado em um único lugar",
	robots: "index, follow",
	openGraph: {
		title: "Site.set",
		description: "Venda seus produtos como afiliado em um único lugar",
		siteName: "Site.set",
		locale: "pt_BR",
		type: "website",
	},
}

export default function Home() {
	return (
		<section className="flex flex-col">
			<LandingPage />
		</section>
	)
}
