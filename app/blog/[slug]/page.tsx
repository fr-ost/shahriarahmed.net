import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuthorBox } from "@/components/sections/author-box";
import { JsonLd } from "@/components/seo/json-ld";
import { Markdown } from "@/components/ui/markdown";
import { PageHeader } from "@/components/ui/page-header";
import { SmartLink } from "@/components/ui/smart-link";
import { pages, person } from "@/data/portfolio";
import { formatPostDate, posts, sortedPosts, type Post } from "@/data/posts";
import { absolute, buildPageJsonLd, dateTime, ids } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import type { PageMeta } from "@/lib/types";

interface Params {
  slug: string;
}

function pageFor(post: Post): PageMeta {
  return {
    href: `/blog/${post.slug}`,
    label: post.title,
    title: post.title,
    description: post.description,
    seoTitle:
      post.seoTitle ??
      (`${post.title} | ${person.name}`.length <= 60
        ? `${post.title} | ${person.name}`
        : post.title),
    seoDescription: post.description,
  };
}

export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return {};
  const base = pageMetadata(pageFor(post));
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.published,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      authors: [absolute(pages.about.href)],
    },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const page = pageFor(post);
  const url = absolute(page.href);
  const related = sortedPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          parents: [pages.blog],
          mainEntity: { "@id": `${url}#post` },
          nodes: [
            {
              "@type": "BlogPosting",
              "@id": `${url}#post`,
              headline: post.title,
              description: post.description,
              url,
              inLanguage: "en",
              datePublished: dateTime(post.published),
              dateModified: dateTime(post.updated ?? post.published),
              author: { "@id": ids.person },
              publisher: { "@id": ids.person },
              mainEntityOfPage: { "@id": `${url}#webpage` },
              isPartOf: { "@id": `${absolute(pages.blog.href)}#blog` },
              ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
            },
          ],
        })}
      />
      <PageHeader page={page} parents={[pages.blog]} />
      <div className="band">
        <div className="wrap grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="self-start text-muted lg:sticky lg:top-28 lg:col-span-4">
            <p>
              By{" "}
              <SmartLink href={pages.about.href} className="link">
                {person.name}
              </SmartLink>
            </p>
            <p>
              <time dateTime={post.published}>{formatPostDate(post.published)}</time>
            </p>
            {post.updated ? (
              <p>
                Updated <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
              </p>
            ) : null}
          </div>
          <div className="min-w-0 lg:col-span-8">
            <article>
              <Markdown text={post.body} headingLevel="h2" />
            </article>
            <div className="mt-20">
              <AuthorBox />
            </div>
          </div>
        </div>
      </div>
      {related.length ? (
        <nav aria-labelledby="related-title" className="band on-soft">
          <div className="wrap grid gap-x-12 gap-y-6 lg:grid-cols-12">
            <h2 id="related-title" className="display-3 lg:col-span-4">
              More posts
            </h2>
            <ul className="rows lg:col-span-8">
              {related.map((item) => (
                <li key={item.slug}>
                  <SmartLink href={`/blog/${item.slug}`} className="title block py-5">
                    <span className="link-quiet">{item.title}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      ) : null}
    </>
  );
}
