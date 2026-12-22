import type { MetadataRoute } from "next";
import { personalProjects } from "@/data/personal-projects";
import { pages, person } from "@/data/portfolio";
import { productDetails } from "@/data/product-details";
import { sortedPosts } from "@/data/posts";
import { extensions } from "@/data/products";
import { absolute } from "@/lib/json-ld";
import { pageUpdatedAt } from "@/lib/lastmod";
import { contentPages } from "@/lib/pages";

/**
 * Every page of the site, for search engines. `lastmod` is when the page's
 * content last changed (its `updatedAt` in the data, see lib/lastmod.ts),
 * never the build time, and is left out when unknown. `changefreq` and `priority` are omitted:
 * Google ignores them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const portrait = absolute(person.portrait.src);
  const entry = (
    href: string,
    extra: Partial<MetadataRoute.Sitemap[number]> = {},
  ): MetadataRoute.Sitemap[number] => {
    const lastModified = pageUpdatedAt(href);
    return {
      url: absolute(href),
      ...(lastModified ? { lastModified } : {}),
      ...extra,
    };
  };
  const products = [
    ...extensions.map((item) => ({
      slug: item.slug,
      detail: item.slug ? productDetails[item.slug] : undefined,
    })),
    ...personalProjects,
  ].filter((item) => item.slug);

  return [
    entry("/", { images: [portrait] }),
    entry(pages.about.href, { images: [portrait] }),
    entry(pages.uniqueLabs.href),
    ...contentPages.map((page) => entry(page.href)),
    entry(pages.researchPaper.href),
    ...products.map(({ slug, detail }) => {
      const images = [detail?.cover, ...(detail?.screenshots ?? [])]
        .filter((image) => image !== undefined)
        .map((image) => absolute(image.src));
      return entry(`/projects/${slug}`, images.length ? { images } : {});
    }),
    entry(pages.bcsBot.href),
    ...sortedPosts.map((post) =>
      entry(`/blog/${post.slug}`, { lastModified: post.updated ?? post.published }),
    ),
    entry(pages.cv.href),
    entry(pages.now.href),
    entry(pages.contact.href),
    entry(pages.privacy.href),
    entry(pages.dmca.href),
    entry(pages.unfollowXPrivacy.href),
  ];
}
