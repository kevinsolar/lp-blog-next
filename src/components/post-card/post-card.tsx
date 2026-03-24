import Image from "next/image"
import Link from "next/link"
import { Avatar } from "../avatar"
import { AvatarContent } from "../avatar/avatar-content"

type Author = {
	name?: string
	avatar?: string
}

type Post = {
	slug: string
	title: string
	description: string
	image: string
	date: string
	author?: Author
}

type PostCardProps = {
	data: Post
}

export function PostCard({ data }: PostCardProps) {
	return (
		<Link
			href={`/blog/${data.slug}`}
			className="w-full max-w-2xl rounded-[12px] border border-gray-400 bg-gray-600 overflow-hidden transition-all duration-300 hover:border-blue-300"
		>
			{/* Content */}
			<div className="p-2 rounded-md overflow-hidden h-full flex flex-col justify-between">
				{/* Image container */}
				<div className="relative">
					<div className="absolute top-0 right-0 px-3 py-1 bg-gray-600 rounded-bl-[10px] backdrop-blur-sm">
						<span className="text-gray-300 text-body-xs">
							{new Date(data.date).toLocaleDateString("pt-br")}
						</span>
					</div>
					<Image
						src={data.image.trimEnd()}
						alt={data.title}
						width={288}
						height={144}
						className="w-full h-40 object-cover object-center rounded-lg"
					/>
				</div>

				{/* Post Content */}
				<div className="text-gray-300 px-2 mt-4 space-y-2 flex-1">
					<h2 className="text-heading-sm text-gray-100 line-clamp-3">
						{data.title}
					</h2>

					<p className="text-body-sm line-clamp-3">{data.description}</p>
				</div>

				<div className="flex items-center gap-3 border-t border-gray-400 py-4 mt-2">
					<Avatar.Container>
						<Avatar.Image
							src={data.author?.avatar ?? ""}
							alt={data.author?.name ?? ""}
							size="xs"
						/>
						<Avatar.Title>{data.author?.name}</Avatar.Title>
					</Avatar.Container>
				</div>
			</div>
		</Link>
	)
}
