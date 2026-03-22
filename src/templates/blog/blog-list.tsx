import { PostCard } from "@/components/post-card"
import { PostGrid } from "@/components/post-grid"
import { Search } from "@/components/search"
import { allPosts } from "contentlayer/generated"
import { useRouter } from "next/router"

export function BlogList() {
	const router = useRouter()
	const query = router.query.q as string
	const pageTitle = "Dicas e estratégias para impulsionar seu negócio"

	const posts = allPosts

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

			<PostGrid>
				{posts.map((post) => (
					<PostCard key={post._id} data={post} />
				))}
			</PostGrid>
		</div>
	)
}
