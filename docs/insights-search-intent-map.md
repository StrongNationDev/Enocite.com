# ENOCITE Insights Search-Intent Map

This editorial map keeps the Insights library focused on distinct questions
and connects educational pages to the service that can address the relevant
work. It is an internal content-planning and review reference, not a public
landing page.

## Library audit and count

The request described four existing articles, but the repository contained
**five** Markdown articles before this expansion. All five are preserved.
Twelve additional articles have been added, bringing the library to **17**
articles rather than 16.

The existing files are:

| Existing article | URL | Primary intent | Service connection |
|---|---|---|---|
| What Makes a Subject Eligible for a Wikipedia Article? | `/insights/what-makes-a-subject-eligible-for-wikipedia/` | General informational: Wikipedia article eligibility and notability | Notability assessment; article creation |
| What Counts as a Reliable and Independent Source on Wikipedia? | `/insights/reliable-independent-sources-wikipedia/` | Informational: evaluate source reliability, independence, depth, and claim fit | Source research; article editing |
| Why Wikipedia Drafts Get Declined | `/insights/wikipedia-draft-declined/` | Informational: understand common draft feedback and possible next steps | Draft review; notability assessment |
| Wikipedia Editing, Conflicts of Interest, and Paid Disclosure | `/insights/wikipedia-conflict-of-interest-editing/` | Informational: understand connected editing and disclosure at a general level | Article editing; article improvement |
| What Happens in a Wikipedia Articles for Deletion Discussion? | `/insights/wikipedia-articles-for-deletion-explained/` | Informational: understand AfD purpose, process, and possible outcomes | Deletion consultation; source research |

## Added articles and target intent

| New article | URL | Primary search intent and example queries | Service connection |
|---|---|---|---|
| Wikipedia Article Editing Services: What Professional Editing Involves | `/insights/wikipedia-article-editing-services/` | Commercial investigation: “Wikipedia article editing service”, “professional Wikipedia editing” | Article editing |
| How to Hire a Wikipedia Editor: What to Check Before Choosing a Service | `/insights/hire-wikipedia-editor/` | Commercial investigation: “hire a Wikipedia editor”, “Wikipedia editing company” | Article editing; article creation |
| Can Someone Create a Wikipedia Page for My Company? | `/insights/create-wikipedia-page-company/` | Commercial investigation: “create Wikipedia page for company”, “company Wikipedia article” | Article creation; notability assessment |
| How a Wikipedia Draft Review Turns Decline Feedback into a Work Plan | `/insights/wikipedia-draft-review-workflow/` | Service evaluation: “Wikipedia draft review”, “Wikipedia draft declined review” | Draft review; notability assessment |
| How to Assess Whether a Company Meets Wikipedia's Notability Standard | `/insights/company-wikipedia-notability-assessment/` | Informational/commercial: “company Wikipedia notability”, “is my company notable enough” | Notability assessment; source research |
| Wikipedia Article Editing vs Article Creation: Understanding the Difference | `/insights/wikipedia-article-editing-vs-creation/` | Comparison: “Wikipedia editing versus creation”, “article improvement vs new page” | Article editing; article creation |
| How to Improve an Existing Wikipedia Article Without Making It Promotional | `/insights/improve-wikipedia-article-neutrally/` | Informational/service: “improve Wikipedia article”, “edit existing Wikipedia page” | Article improvement; article editing |
| Responding to a Wikipedia Articles for Deletion Nomination: An Evidence Guide | `/insights/responding-to-wikipedia-afd-nomination/` | Informational/service: “Wikipedia article nominated for deletion”, “AfD consultation” | Deletion consultation; source research |
| How to Find Independent Sources for a Wikipedia Article | `/insights/find-independent-sources-wikipedia/` | Informational/service: “Wikipedia independent sources”, “Wikipedia source research” | Source research; notability assessment |
| Why Press Releases Alone Cannot Establish Wikipedia Notability | `/insights/press-releases-wikipedia-notability/` | Informational: “Wikipedia press releases”, “company Wikipedia sources” | Notability assessment; source research |
| Paid Wikipedia Editing Disclosure: A Practical Checklist for Businesses | `/insights/paid-wikipedia-editing-disclosure-checklist/` | Informational/commercial: “paid Wikipedia editing disclosure”, “company editing Wikipedia” | Article editing; article creation |
| What Happens Before a Wikipedia Article Is Submitted for Review? | `/insights/before-wikipedia-draft-submission/` | Informational: “Wikipedia article submission”, “Wikipedia draft preparation” | Article creation; draft review |

## Distinct-intent safeguards

Several topics sit near existing material, so the new pages deliberately use a
narrower purpose:

- The existing draft-decline article explains common feedback; the new draft
  review page explains the scope and output of a structured review.
- The existing AfD article explains the discussion; the new response guide
  focuses on organizing evidence and participating transparently.
- The existing source article evaluates reliability and independence; the new
  source-research article covers discovery and documentation.
- The existing conflict article is a broad overview; the new disclosure
  checklist is aimed at businesses commissioning paid work.
- The existing notability explainer is general; the company assessment page
  focuses on organizational coverage and evidence.
- The company-page article addresses the “can someone create it?” service
  question; the company assessment article focuses on evaluating evidence.

These pages link to each other where a reader's next question is relevant.
They should not be expanded into near-identical pages for minor keyword
variations.

## Service-cluster connections

| Service page | Supporting Insights pages |
|---|---|
| `/services/wikipedia-article-editing/` | Editing services; hiring an editor; editing vs creation; neutral article improvement; paid disclosure; source evaluation |
| `/services/wikipedia-article-creation/` | Company page creation; editing vs creation; pre-submission workflow; hiring an editor |
| `/services/wikipedia-notability-assessment/` | General eligibility; company notability; press releases; company page creation; independent-source research |
| `/services/wikipedia-draft-review/` | Drafts declined; draft review workflow; pre-submission checklist |
| `/services/wikipedia-article-improvement/` | Neutral existing-article improvement; editing services; conflict-of-interest guidance |
| `/services/wikipedia-deletion-consultation/` | AfD process explainer; evidence-based response guide |
| `/services/source-research/` | Source evaluation; finding independent sources; company coverage; press releases; AfD evidence |

## Publication, metadata, and indexing status

The content system intentionally marks an article as a draft until editorial
review is complete. All five pre-existing articles were drafts, and the twelve
new articles are also drafts. New articles therefore have no publication or
modification dates and are not included in the XML sitemap or indexed; adding
invented dates or exposing unverified copy as published content would be
misleading.

The article route generates a unique title, description, canonical URL, Open
Graph and Twitter metadata, Article structured data, and BreadcrumbList
structured data from each article's frontmatter. It includes a reading-time
estimate, topic labels, official reference links, service links, and related
article links. The listing provides crawlable cards, search, topic filters,
featured content, and latest content. The sitemap includes published articles
only; the route sets draft pages to `noindex`.

Before publication, an editor should verify the current official English
Wikipedia and Wikimedia Foundation pages linked in each article, clear the
frontmatter `reviewNote`, change status to `published`, and enter the actual
publication date. Add an `updatedAt` date only when a substantive update is
made. The sitemap and indexability then follow the existing publication
workflow. No author or reviewer is named unless that information is verified.

Live page retrieval was unavailable in the authoring environment because DNS
resolution for `en.wikipedia.org` failed. The articles link to the relevant
official pages and remain flagged for editorial verification; this work does
not claim those pages were checked live or that policy wording is current.
