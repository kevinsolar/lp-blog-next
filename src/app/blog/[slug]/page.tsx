import type { Metadata } from "next"
import { PostBody } from "@/templates/blog"
import { allPosts } from "contentlayer/generated"
import { notFound } from "next/navigation"

type InternalPostProps = {
	params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: InternalPostProps): Promise<Metadata> {
  const { slug } = await params

  const post = allPosts.find((post) => post.slug === slug)

  if(!post) {
    return {}
  }

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author?.name }],
    robots: 'index, follow',
    openGraph: {
      images: [post.image]
    }
  }
}



export const revalidate = 60

export async function generateStaticParams() {
	return allPosts.map((post) => ({
		slug: post.slug,
	}))
}

export default async function InternalPost({ params }: InternalPostProps) {
	const { slug } = await params
	const post = allPosts.find((post) => post.slug === slug)

	if (!post) {
		notFound()
	}

	return <PostBody post={post} />
}
