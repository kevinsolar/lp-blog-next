"use client"

import { PostCard } from "@/components/post-card"
import { PostGrid } from "@/components/post-grid"
import { Search } from "@/components/search"
import { Post } from "contentlayer/generated"
import { Inbox } from "lucide-react"
import { useSearchParams } from "next/navigation"


export type BlogListProps = {
  posts: Post[]
}

export function BlogList({posts}: BlogListProps) {
	const searchParams = useSearchParams()
	const query = searchParams?.get("q") ?? ""
	const pageTitle = "Dicas e estratégias para impulsionar seu negócio"

	const postsList = query
		? posts.filter((post) =>
				post.title.toLowerCase()?.includes(query.toLowerCase()),
			)
		: posts

	const hasPosts = postsList?.length > 0

	return (
		<div className="flex flex-col py-24 flex-grow h-full">
			<header className="pb-14">
				<div className="container space-y-6 flex flex-col items-start justify-between md:flex-row md:items-end">
					<div className="flex flex-col gap-4">
						<span className="text-cyan-100 text-body-tag w-fit rounded-md text-center md:text-left py-2 px-3 bg-cyan-300">
							BLOG
						</span>

						<h1 className="text-balance text-start md:text-left text-heading-lg md:text-heading-xl max-w-2xl text-gray-100">
							{query ? (
								<>
									Resultados para:{" "}
									<strong className="text-cyan-100 underline">{query}</strong>
								</>
							) : (
								pageTitle
							)}
						</h1>
					</div>

					<div className="search w-full md:w-fit">
						<Search />
					</div>
				</div>
			</header>

			{hasPosts && (
				<PostGrid>
					{postsList.map((post) => (
						<PostCard key={post._id} data={post} />
					))}
				</PostGrid>
			)}
      {!hasPosts && (
        <div className="container flex flex-col items-center justify-center gap-8 border-dashed border-2 border-gray-100 p-8 md:p-12 rounded-lg">
          <Inbox className="h-12 w-12 text-cyan-100" />

          <p className="text-gray-100 text-center">Nada por aqui ainda...</p>
        </div>
      )}
		</div>
	)
}
