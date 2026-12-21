<!--
DRAFT. Not published. Nothing on the live site reads this file.

To publish: fill in every [OWNER INPUT: …], add the citations, read it once
more for accuracy, then add it to `posts` in data/posts.ts with these
fields. /blog, the RSS feed, the sitemap and llms.txt pick it up by
themselves.

slug: what-is-mcl-1
title: What is the Mcl-1 protein, and why do cancer researchers target it?
description: A plain guide to Mcl-1, the protein that helps many cancer cells avoid dying, why researchers try to block it, and where our 2026 paper fits in.
published: [OWNER INPUT: YYYY-MM-DD, the day you publish]
tags: Research, Cancer biology, Mcl-1

The general science below is standard textbook material, but every claim
needs a citation before it goes live. Do not mention the details of the
Master's research, which stay confidential until publication.
-->

# What is the Mcl-1 protein, and why do cancer researchers target it?

Mcl-1 is a protein that helps cells stay alive. Many cancer cells use it to avoid dying, which is why it is a target in cancer drug research. Our 2026 paper in the Journal of Molecular Structure looked at a new compound and its predicted grip on Mcl-1. This post explains the background in plain language.

## What is Mcl-1?

Mcl-1 stands for myeloid cell leukemia 1. It was named after the type of cell in which it was first found. [OWNER INPUT: cite the original report.]

Mcl-1 belongs to the BCL-2 family. This is a group of proteins that decide whether a cell lives or dies. Some members of the family push a cell towards death. Others, like Mcl-1, hold it back. [OWNER INPUT: cite a review of the BCL-2 family.]

## What is apoptosis, and why does it matter for cancer?

Apoptosis is programmed cell death: the cell's own, orderly way of dying. The body uses it every day to remove cells that are damaged, old or no longer needed.

Cancer cells often switch this program off. A cell with damaged DNA should die, but a cancer cell keeps going. Avoiding cell death is one of the hallmarks of cancer described by Hanahan and Weinberg. [OWNER INPUT: cite Hanahan and Weinberg.]

## How does Mcl-1 stop a cell from dying?

Inside a cell, mitochondria hold proteins that start the final steps of apoptosis. Two proteins, BAK and BAX, can open the outer membrane of the mitochondria. Once that happens, the cell is committed to die.

Mcl-1 stands in the way. It binds BAK, and it binds "BH3-only" proteins such as BIM and NOXA, which carry the signal to die. While Mcl-1 holds on to them, the signal does not get through. When a cell has a lot of Mcl-1, it can survive stress that would kill a normal cell. [OWNER INPUT: cite.]

## Why do cancer researchers target Mcl-1?

There are two main reasons.

- **Many cancers depend on it.** The gene for Mcl-1 is one of the most often amplified genes in human cancers, so many tumours make extra Mcl-1. [OWNER INPUT: cite, for example Beroukhim et al., 2010, Nature.]
- **It helps cancers resist treatment.** High levels of Mcl-1 are linked to resistance to chemotherapy and to venetoclax, a drug that blocks BCL-2, a related protein. [OWNER INPUT: cite.]

So the idea is simple. If you block Mcl-1, the death signal can get through again, and the cancer cell may die.

## How do you block a protein like Mcl-1?

Mcl-1 grips the death signals in a groove on its surface. Drug designers make small molecules that fit into that groove and push the signals out. Because they copy the BH3 part of the death-signal proteins, these molecules are called BH3 mimetics. [OWNER INPUT: cite.]

Obatoclax is an earlier compound that blocks several BCL-2 family proteins, including Mcl-1. [OWNER INPUT: cite, and say whether you describe it as preclinical or clinical. The explainer on this site calls it "a preclinical drug".] Newer compounds aim at Mcl-1 alone.

[OWNER INPUT: one or two sentences on where selective Mcl-1 inhibitors stand today in clinical trials, with citations. Include any safety concerns reported in those trials.]

## Where does our paper fit in?

Our paper studied a new azo-hydrazone compound called PDPMP. Most of the work was about its optical properties. One part asked a different question: could PDPMP also bind Mcl-1?

We used molecular docking to answer it. We docked PDPMP into two published structures of Mcl-1, with Protein Data Bank IDs 4HW3 and 6GL8. The docking suggested that PDPMP binds Mcl-1 more strongly than obatoclax.

That is a promising first step, and it is only a first step. Docking is a computer prediction. It is a reason to study PDPMP further as a possible anticancer agent. It is not evidence that PDPMP treats cancer.

You can read [the plain-language explainer of the paper](/research/mcl-1-azo-hydrazone-paper), or the paper itself through its DOI: [10.1016/j.molstruc.2026.146299](https://doi.org/10.1016/j.molstruc.2026.146299).

## What is molecular docking, and what can it not tell you?

Molecular docking is a computer method. It takes the 3D structure of a protein and a small molecule, places the molecule in the protein's binding site in many positions, and scores how well each one fits.

It is fast and cheap, so it helps researchers choose which molecules to test. But it has limits:

- A docking score is an estimate, not a measurement.
- It does not show whether the molecule reaches the protein inside a living cell.
- It does not show whether the molecule is safe.

To learn those things, a molecule needs lab tests: binding assays, then studies in cells, and much later, studies in animals and people. [OWNER INPUT: if you want, name the next experiments that would test PDPMP's binding to Mcl-1.]

## What should you take away?

- Mcl-1 is a protein that helps cells avoid programmed cell death.
- Many cancers make extra Mcl-1, and it helps some of them resist treatment.
- Researchers try to block it with small molecules that fit its binding groove.
- Our paper predicted, by docking, that a new compound may bind Mcl-1. That needs lab tests before anyone can say more.

[OWNER INPUT: a closing line in your own voice, for example why this question interests you.]

More about my work is on the [research page](/research).
