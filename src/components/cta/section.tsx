import { ArrowRight, Store } from "lucide-react"
import { Button } from "../ui/button"
import Link from "next/link"

export function CTA() {
	return (
		<section className="relative py-24 bg-gradient-to-b from-cyan-950/20 to-gray-700">
      <div className="absolute inset-0 bg-[url('/assets/bg-cta.svg')] bg-cover bg-center bg-no-repeat opacity-90"></div>

			<div className="container relative">
				<div className="flex flex-col items-center gap-6 text-center">
					<div className="p-4 bg-cyan-300 w-fit rounded-full">
						<Store className="text-cyan-100" />
					</div>

					<h2 className="text-gray-100 text-balance text-heading-xl font-sans">
						Crie uma loja online e inicie suas vendas ainda hoje
					</h2>

					<Button asChild className="mt-6">
						<Link href="/criar-loja">
							Criar loja gratis
							<ArrowRight />
						</Link>
					</Button>
				</div>
			</div>
		</section>
	)
}
