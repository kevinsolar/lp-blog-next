import { PT_Sans_Caption } from "next/font/google"
import Image from "next/image"

const ptSans = PT_Sans_Caption({
	subsets: ["latin"],
	weight: "700",
})

const customersStories = [
	{
		content:
			"Criar minha loja com o site.set foi a melhor decisão para o meu negócio. A plataforma é super intuitiva, e consegui colocar meus produtos à venda em poucos minutos.",
		author: {
			name: "Annette Bones",
			role: "CEO na Anne Corp",
			avatar: "/assets/customers/annette-b.png",
		},
	},
	{
		content:
			"Transformar minha ideia em uma loja online foi fácil e rápido. Adorei as opções de personalização e a simplicidade para gerenciar os pedidos. Já vejo meus produtos alcançando mais pessoas!",
		author: {
			name: "Annette Bones",
			role: "CEO na Anne Corp",
			avatar: "/assets/customers/jacob-j.png",
		},
	},
]

export function CustomersStory() {
	return (
		<section className="container py-8 md:py-10">
			<div className="flex flex-col items-center gap-12">
				<h2 className={`${ptSans.className} text-heading-xl text-gray-100`}>
					Quem utiliza, aprova!
				</h2>

				<div className="grid gap-8 md:grid-cols-2">
					{customersStories.map((cs) => (
						<div key={cs.author.name} className="flex flex-col gap-6 rounded-lg bg-gray-500 p-6 md:p-12">
							<p className="text-balance text-gray-200">{cs.content}</p>

							<div className="flex items-center gap-3">
								<div className="relative w-10 h-10 overflow-hidden rounded-full">
									<Image
										src={cs.author.avatar}
										alt={cs.author.name}
										fill
										className="object-cover"
									/>
								</div>

								<div className="flex flex-col gap-1">
									<strong className="text-gray-200 text-sm">{cs.author.name}</strong>
									<span className="text-gray-300 tetx-xs">{cs.author.role}</span>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
