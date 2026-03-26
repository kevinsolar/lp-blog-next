"use client"

import { Button } from "@/components/ui/button"
import { useShare } from "@/hooks"

type PostShareProps = {
	url: string
	title: string
	description: string
}

export const PostShare = ({ url, title, description }: PostShareProps) => {
	const { shareButtons } = useShare({
		url,
		title,
		text: description,
	})

	return (
		<aside className="space-y-6">
			<div className="rounded-lg bg-gray-700">
				<h2 className="hidden md:block mb-4 text-heading-xs text-gray-100">
					Compartilhe
				</h2>

				<div className="flex justify-center md:justify-between md:flex-col gap-2">
					{shareButtons.map((provider) => (
						<Button
							key={provider.provider}
							variant="outline"
							onClick={() => provider.action()}
						>
							{provider.icon}
							<span className="hidden md:block">{provider.name}</span>
						</Button>
					))}
				</div>
			</div>
		</aside>
	)
}
