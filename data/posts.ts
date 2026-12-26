/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Blog posts.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  The blog stays hidden — /blog and /blog/rss.xml return 404, and nothing
 *  links to them — until the first post is added here. Then it appears in
 *  the footer, the sitemap and llms.txt by itself.
 *
 *  `body` takes the Markdown subset of components/ui/markdown.tsx:
 *  paragraphs, "## " headings (all rendered as h2), "- " and "1. " lists, **bold**
 *  and [links](/research). Dates are ISO (YYYY-MM-DD). Write only what is
 *  true; cite sources with links.
 *
 *  Example:
 *  {
 *    slug: "koc-marketing-web3",
 *    title: "What is KOC marketing in Web3 (and how it differs from KOL)",
 *    description: "…about 150 characters for search results…",
 *    published: "2026-12-01",
 *    tags: ["Web3", "Marketing"],
 *    body: `First paragraph…\n\n## A heading\n\nMore text…`,
 *  }
 */

export interface Post {
  slug: string;
  title: string;
  /** Title for search results, up to 60 characters, if `title` is too long. */
  seoTitle?: string;
  /** For search results and the feed: about 150 characters. */
  description: string;
  published: string;
  /** When the post last changed meaningfully, if after `published`. */
  updated?: string;
  tags?: string[];
  body: string;
}

export const posts: Post[] = [
  {
    slug: "what-is-mcl-1",
    title: "What is the Mcl-1 protein, and why do cancer researchers target it?",
    seoTitle: "What Is Mcl-1? The Cancer Survival Protein Explained",
    description:
      "Mcl-1 keeps cells alive, and many cancers depend on it. Learn what this protein does, why researchers want to block it, and why that is hard to do safely.",
    published: "2026-12-27",
    tags: ["Research", "Cancer biology", "Mcl-1"],
    body: `Mcl-1 is a protein that keeps cells alive. Healthy cells need it. But many cancers make too much of it and use it to avoid dying. That is why researchers want to block it, and it is also why blocking it safely is hard.

I am a co-author of a 2026 paper that studied a new compound against Mcl-1 on the computer. This article explains the protein itself, in plain words.

## How a cell decides to die

Your body removes old and badly damaged cells on purpose. This process is called apoptosis, or programmed cell death. When it is blocked, cells can keep dividing when they should not, and a tumor can form [1].

A group of proteins called the BCL-2 family helps control this decision. Some members push the cell towards death. Others hold it back.

## What Mcl-1 does

Mcl-1 is one of the members that hold death back. It grabs proteins such as BAK and BIM, which would otherwise help start the cell’s death. While Mcl-1 holds them, the cell survives [2].

Mcl-1 also breaks down fast. Half of it is usually gone in less than an hour [2]. So a cell that depends on Mcl-1 has to keep making more of it.

The name is short for myeloid cell leukemia 1. Researchers first reported the gene in 1993, in a human leukemia cell line called ML-1 [3].

## Why many cancers depend on it

- **Extra copies of the gene.** A study of 3,131 cancer samples found that the part of the genome around the MCL1 gene was copied extra times in 10.9% of cancers [4].
- **Cancer cells can need it to grow.** In the same study, lowering Mcl-1 slowed the growth of cancer cells that had extra copies more than it slowed cells that did not [4].
- **It can help cancers resist treatment.** Venetoclax is a cancer drug that blocks BCL-2, a close relative of Mcl-1. Several studies have linked Mcl-1 to venetoclax resistance [2].

## Why it is so hard to block

**The shape is difficult.** Drugs need a good place to hold on to a protein. The binding groove on Mcl-1 is large and open, which makes it hard to design a small molecule that fits well and leaves similar proteins alone [2].

**Healthy cells need it too.** Heart muscle cells, liver cells and blood stem cells all rely on Mcl-1 [2]. When researchers removed it from the hearts of adult mice, the mice quickly developed fatal heart failure [5].

This has been a real problem in human trials. Trials of some Mcl-1 blockers were paused or stopped over heart safety concerns [6]. A review published in November 2026 reported that no drug designed to target Mcl-1 has been approved so far [7].

## What researchers are trying now

One newer idea is to destroy Mcl-1 instead of only blocking it. These molecules are called degraders. They mark the protein so that the cell’s own recycling system removes it. According to the same review, none of them had reached a registered human trial yet [7].

Other ideas include giving the drug with breaks between doses, combining it with other cancer drugs, and delivering it in ways that keep it away from the heart [6, 7].

## Where our paper fits in

In our 2026 paper in the Journal of Molecular Structure, we made a new compound called PDPMP. We then used molecular docking, a computer method that predicts how a small molecule may fit into a protein. The docking predicted that PDPMP binds Mcl-1 more strongly than obatoclax, an older compound that also targets Mcl-1.

This is a prediction, not proof. Docking does not show that a compound works in cells, in animals or in people. It only gives a reason to test it further. I explain the full study here: [Our Mcl-1 paper, in plain language](/research/mcl-1-azo-hydrazone-paper).

## Short answers

**Is Mcl-1 always bad?** No. Healthy cells in the heart, liver and blood need it. The problem starts when cancer cells use it to stay alive.

**Is there an approved drug that targets Mcl-1?** Not as of November 2026 [7].

**Is Mcl-1 the same as BCL-2?** No. They belong to the same protein family and do a similar job, but they are different proteins. A drug made for one may not block the other.

This article is for learning only. It is not medical advice.

## Sources

1. [Apoptosis, Genetics Glossary](https://www.genome.gov/genetics-glossary/Apoptosis), National Human Genome Research Institute
2. [MCL-1 inhibitors, fast-lane development of a new class of anti-cancer agents](https://pmc.ncbi.nlm.nih.gov/articles/PMC7731749), Bolomsky et al., 2020
3. [MCL1, a gene expressed in programmed myeloid cell differentiation, has sequence similarity to BCL2](https://pmc.ncbi.nlm.nih.gov/articles/PMC46331), Kozopas et al., 1993
4. [The landscape of somatic copy-number alteration across human cancers](https://pmc.ncbi.nlm.nih.gov/articles/PMC2826709), Beroukhim et al., 2010
5. [Deletion of MCL-1 causes lethal cardiac failure and mitochondrial dysfunction](https://pmc.ncbi.nlm.nih.gov/articles/PMC3701191), Wang et al., 2013
6. [Saga of MCL1 inhibitors in multiple myeloma](https://pmc.ncbi.nlm.nih.gov/articles/PMC13484931/), Nelson et al., 2025
7. [From direct inhibition to induced degradation: clinical progress of MCL-1-targeted interventions in cancer](https://www.frontiersin.org/journals/pharmacology/articles/10.3389/fphar.2026.2010618/full), Liu et al., 2026`,
  },
];

/** Newest first. */
export const sortedPosts = [...posts].sort((a, b) => b.published.localeCompare(a.published));

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
