import Image from "next/image"
import Link from "next/link"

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
			<div className="p-2 rounded-md overflow-hidden">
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
						className="w-full h-40 object-cover object-center rounded-t-[8px]"
					/>
				</div>

				{/* Post Content */}
				<div className="text-gray-300 px-2 mt-4 space-y-2">
					<h2 className="text-heading-sm text-gray-100 line-clamp-3">
						{data.title}
					</h2>

					<p className="text-body-sm line-clamp-3">{data.description}</p>

					<div className="flex items-center gap-3 border-t border-gray-400 py-4">
						<div className="relative h-5 w-5 md:h-6 md:w-6 overflow-hidden rounded-full border border-blue-200">
							<Image
								src={data.author?.avatar || ""}
								alt={data.author?.name || ""}
								fill
								className="object-cover"
							/>
						</div>

						<span className="text-body-xs">{data.author?.name}</span>
					</div>
				</div>
			</div>
		</Link>
	)
}
