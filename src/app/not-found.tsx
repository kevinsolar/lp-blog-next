import { Button } from "@/components/ui/button"
import { FileQuestion, Home, Search } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
	return (
		<div className="min-h-screen flex flex-col gap-4 items-center justify-center px-4">
			<div className="max-w-md w-full text-center">
				<FileQuestion size={64} className="text-gray-100 mx-auto mb-6" />
			</div>

			<h1 className="text-8xl font-bold text-white inline-block">404</h1>
			<p className="text-white text-xl">Pagina nao encontrada</p>

			<div className="flex mt-6 justify-center gap-4">
				<Button asChild>
					<Link href="/">
						<Home size={16} />
						Inicio
					</Link>
				</Button>

				<Button variant="secondary" asChild>
					<Link href="/blog?q=">
						<Search size={16} />
						Pesquisar posts
					</Link>
				</Button>
			</div>
		</div>
	)
}
