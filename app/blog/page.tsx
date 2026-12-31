import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { NextPage } from "@/components/ui/next-page";
import { PageHeader } from "@/components/ui/page-header";
import { SmartLink } from "@/components/ui/smart-link";
import { pages } from "@/data/portfolio";
import { formatPostDate, sortedPosts } from "@/data/posts";
import { absolute, buildPageJsonLd, ids } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.blog;

export const metadata: Metadata = {
  ...pageMetadata(page),
  alternates: {
    canonical: page.href,
    types: { "application/rss+xml": `${page.href}/rss.xml` },
  },
};

export default function BlogPage() {
  // Hidden until there is something to read (see data/posts.ts).
  if (sortedPosts.length === 0) notFound();

  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          type: "CollectionPage",
          nodes: [
            {
              "@type": "Blog",
              "@id": `${absolute(page.href)}#blog`,
              name: page.seoTitle,
              url: absolute(page.href),
              author: { "@id": ids.person },
              blogPost: sortedPosts.map((post) => ({
                "@id": `${absolute(`/blog/${post.slug}`)}#post`,
              })),
            },
          ],
        })}
      />
      <PageHeader page={page} />
      <div className="band">
        <div className="wrap">
          <ol className="rows">
            {sortedPosts.map((post) => (
              <li key={post.slug}>
                <SmartLink
                  href={`/blog/${post.slug}`}
                  className="grid gap-x-12 gap-y-2 py-9 lg:grid-cols-12"
                >
                  <time dateTime={post.published} className="text-faint lg:col-span-4 lg:pt-1.5">
                    {formatPostDate(post.published)}
                  </time>
                  <span className="block lg:col-span-8">
                    <h2 className="heading link-quiet">{post.title}</h2>
                    <span className="mt-2.5 block max-w-3xl text-muted">{post.description}</span>
                  </span>
                </SmartLink>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <a href={`${page.href}/rss.xml`} className="link">
              RSS feed
            </a>
          </p>
        </div>
      </div>
      <NextPage page={pages.research} />
    </>
  );
}
