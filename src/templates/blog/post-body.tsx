import { Post } from 'contentlayer/generated';
import Image from 'next/image';
import Link from 'next/link';

import { Avatar } from '@/components/avatar';
import { Markdown } from '@/components/markdown';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { useShare } from '@/hooks';

export type PostBodyProps = {
  post: Post;
};

export const PostBody = ({ post }: PostBodyProps) => {
  const publishedDate = new Date(post?.date).toLocaleDateString('pt-BR');
  const postUrl = `https://site.set/blog/${post.slug}`;

  const { shareButtons } = useShare({
    url: postUrl,
    title: post?.title,
    text: post?.description,
  });

  return (
    <main className="mt-32 mb-12 text-gray-100">
      <div className="container space-y-12 px-4 md:px-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="text-action-sm">
                <Link href="/blog">Blog</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />

            <BreadcrumbItem>
              <span className="text-blue-200 text-action-sm">
                {post?.title}
              </span>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <section className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 lg:gap-12">
          <article className="bg-gray-600 rounded-lg overflow-hidden border-gray-400 border">
            <figure className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
              <Image
                src={post?.image}
                alt={post?.title}
                fill
                className="object-cover"
              />
            </figure>

            <header className="p-4 pb-0 md:p-6 lg:p-12 mt-8 md:mt-12">
              <h1 className="mb-8 text-balance text-heading-lg md:text-heading-xl">
                {post?.title}
              </h1>

              <Avatar.Container>
                <Avatar.Image
                  src={post?.author?.avatar?.trimEnd() ?? ""}
                  alt={post?.title}
                  size="sm"
                />
                <Avatar.Content>
                  <Avatar.Title>{post?.author?.name}</Avatar.Title>
                  <Avatar.Description>
                    Publicado em{" "}
                    <time dateTime={post?.date}>{publishedDate}</time>
                  </Avatar.Description>
                </Avatar.Content>
              </Avatar.Container>
            </header>

            <div className="prose prove-invert max-w-none px-4 mt-12 md:px-6 lg:px-12">
              <Markdown content={post.body.raw} />
            </div>
          </article>

          <aside className="space-y-6">
            <div className="rounded-lg bg-gray-700">
              <h2 className="hidden md:block mb-4 text-heading-xs text-gray-100">
                Compartilhe
              </h2>

              <div className="flex justify-center md:justify-between md:flex-col gap-2">
                {shareButtons.map((provider) => (
                  <Button key={provider.provider} variant="outline" onClick={() => provider.action()}>
                    {provider.icon}
                    <span className="hidden md:block">
                      {provider.name}
                    </span>
                  </Button>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  )
}