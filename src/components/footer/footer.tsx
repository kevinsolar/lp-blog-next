import Image from "next/image"
import Link from "next/link"
import { Logo } from "../logo"

export function Footer() {
	return (
		<footer className="bg-gray-500 font-inter">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-80">
				<div className="flex justify-between gap-8 py-8">
					<Logo />

					<nav className="flex flex-col md:flex-row items-center gap-2 lg:gap-4 text-sm text-muted-foreground text-blue-100">
						<Link href="/termos-de-uso" className="hover:text-blue-200">
							Termos de Uso
						</Link>
						<Link
							href="/politica-de-privacidade"
							className="hover:text-blue-200"
						>
							Politica de Privacidade
						</Link>
						<Link href="/feedback" className="hover:text-blue-200">
							Enviar feedback
						</Link>
					</nav>
				</div>
			</div>
		</footer>
	)
}
