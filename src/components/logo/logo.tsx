import Image from "next/image";
import Link from "next/link";

export function Logo() {
	return (
		<Link href="/" title="Pagina Inicial">
			<Image
				src="/assets/Brand-Logo.svg"
				width={116}
				height={32}
				alt="Logo Site"
			/>
		</Link>
	)
}
