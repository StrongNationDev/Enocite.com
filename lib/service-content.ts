import type { ServiceSlug } from "@/lib/service-options";

type ServiceStep = {
  title: string;
  description: string;
};

export type ServicePageContent = {
  slug: ServiceSlug;
  title: string;
  eyebrow: string;
  metaDescription: string;
  cardDescription: string;
  intro: string;
  featuredNote: string;
  audience: readonly string[];
  problems: readonly ServiceStep[];
  work: readonly ServiceStep[];
  process: readonly ServiceStep[];
  deliverables: readonly string[];
  clientNeeds: readonly string[];
  policyTitle: string;
  policy: string;
  assessmentOutcomes?: readonly ServiceStep[];
  faqs: readonly ServiceStep[];
  relatedServices: readonly ServiceSlug[];
};

export const servicePages: readonly ServicePageContent[] = [
  {
    slug: "wikipedia-article-editing",
    title: "Wikipedia Article Editing",
    eyebrow: "Hands-on editing, grounded in sources",
    metaDescription:
      "Hire ENOCITE for neutral, source-led Wikipedia article and draft editing, including citation checks, restructuring and transparent conflict-of-interest safeguards.",
    cardDescription:
      "Substantive editing for existing articles and drafts: source checks, neutral rewrites, clearer structure and documented recommendations.",
    intro:
      "ENOCITE accepts scoped work on existing Wikipedia articles and drafts. We research, review and make substantive editorial changes—not just offer high-level advice. Depending on the assignment, we can prepare a revised draft, a documented edit request or a clear set of proposed changes.",
    featuredNote:
      "A professional deliverable can be a revised draft, a change log, source notes or a properly disclosed edit request. No consultant can promise that Wikipedia editors will accept a change.",
    audience: [
      "People or organisations with an existing article that needs careful, source-based editing.",
      "Clients with a Wikipedia draft who need neutral writing, citation verification or restructuring.",
      "Communications and legal teams looking for a documented editorial review with conflict-of-interest safeguards.",
    ],
    problems: [
      {
        title: "Promotional or uneven tone",
        description:
          "An article may rely on claims that read like marketing, give undue weight to one viewpoint or lack clear attribution.",
      },
      {
        title: "Claims that sources do not support",
        description:
          "Citations can be missing, weak, misquoted or unrelated to the statement they are meant to verify.",
      },
      {
        title: "A draft that is difficult to review",
        description:
          "Unclear structure, repeated material and unformatted citations can obscure otherwise useful, verifiable information.",
      },
      {
        title: "Material that is outdated or out of scope",
        description:
          "Old facts, unnecessary detail or unsupported additions may need to be removed, corrected or reorganised.",
      },
    ],
    work: [
      {
        title: "Review neutrality and tone",
        description:
          "Identify promotional wording, unsupported emphasis and passages that need more balanced, attributed language.",
      },
      {
        title: "Assess sources and citations",
        description:
          "Check whether cited sources are relevant to the specific claims, and flag sourcing gaps or citation-formatting problems.",
      },
      {
        title: "Verify claims against references",
        description:
          "Compare article statements with the supplied or agreed sources, correcting mismatches and removing material that cannot be supported.",
      },
      {
        title: "Restructure for encyclopedic reading",
        description:
          "Improve section order, headings, flow and concise phrasing while keeping the emphasis proportional to the evidence.",
      },
      {
        title: "Prepare and document changes",
        description:
          "Make agreed revisions in a working draft or prepare transparent, appropriately disclosed edit-request material when that is the suitable route.",
      },
    ],
    process: [
      {
        title: "Scope the article and relationship",
        description:
          "Review the article or draft URL, the requested changes and the client's relationship to the subject before agreeing the work.",
      },
      {
        title: "Audit the existing text",
        description:
          "Map key statements to their citations and note neutrality, structure, completeness and policy concerns.",
      },
      {
        title: "Research and edit",
        description:
          "Use agreed independent sources to make or propose precise, attributable changes; do not add claims simply to improve presentation.",
      },
      {
        title: "Quality-check and hand over",
        description:
          "Check the revised text against its sources and provide a change record, open questions and any required disclosure notes.",
      },
    ],
    deliverables: [
      "A revised working draft or a clearly scoped set of proposed article edits.",
      "An edit summary or change log explaining material revisions and removals.",
      "Source and citation notes identifying verification gaps or follow-up research needs.",
      "Disclosure and submission guidance appropriate to the agreed editing route.",
    ],
    clientNeeds: [
      "The public article or draft URL and the specific sections or concerns to review.",
      "Relevant source links or documents you are authorised to share, plus any known corrections.",
      "A clear statement of your relationship to the subject and any prior editing or review history.",
      "The desired scope and timing; confidential, personal or sensitive information is not needed.",
    ],
    policyTitle: "Paid editing, disclosure and independence",
    policy:
      "Paid Wikipedia editing requires appropriate disclosure of the employer, client and affiliation, and must respect Wikipedia's conflict-of-interest guidance and terms of use. ENOCITE does not disguise paid work, use undisclosed accounts or control volunteer editors. Where a direct edit is not appropriate, we can prepare a transparent draft or edit request for community consideration. Editorial decisions remain with Wikipedia's editors.",
    faqs: [
      {
        title: "Will ENOCITE edit a live Wikipedia article?",
        description:
          "We take on substantive editing work. The appropriate method depends on the article, the client's relationship to the subject and applicable disclosure requirements. Work may be prepared as a draft, proposed through an edit request or performed only when a transparent direct edit is appropriate.",
      },
      {
        title: "Can you remove a negative statement?",
        description:
          "We assess whether a statement is accurate, proportionate and supported by reliable sources. We do not remove well-sourced material simply because it is unfavourable; unsupported or misleading material can be reviewed and addressed with evidence.",
      },
      {
        title: "Can you guarantee that editors will accept your revisions?",
        description:
          "No. We can commit to agreed research, careful sourcing, neutral writing and a documented handover, but the Wikipedia community decides whether a change is accepted or retained.",
      },
      {
        title: "Can you edit a draft as well as an existing article?",
        description:
          "Yes. Draft work can include citation checks, restructuring, neutral rewriting and a review of the feedback already received. See our separate draft-review service when the primary need is diagnosis of a declined submission.",
      },
    ],
    relatedServices: [
      "wikipedia-article-improvement",
      "source-research",
      "wikipedia-draft-review",
    ],
  },
  {
    slug: "wikipedia-article-creation",
    title: "Wikipedia Article Creation",
    eyebrow: "From evidence assessment to a review-ready draft",
    metaDescription:
      "Explore ENOCITE's Wikipedia article creation service: subject assessment, independent source research, neutral drafting, citation integration and submission guidance.",
    cardDescription:
      "A complete, evidence-first workflow from an initial subject assessment and source research through a neutral, cited draft.",
    intro:
      "ENOCITE can take on the research and writing involved in developing a Wikipedia article draft. We begin by assessing whether suitable independent coverage exists, then—if the evidence supports proceeding—build a neutral structure, write from sources, integrate citations and explain the appropriate review route.",
    featuredNote:
      "Article creation is not the first step for every subject. If the independent coverage is too limited, we will explain why a viable draft may not be supportable rather than write around the gaps.",
    audience: [
      "People, businesses and organisations considering whether a sourced article can be developed.",
      "Clients who have relevant independent coverage but need professional research, drafting and citation work.",
      "Teams that want a transparent process and clear separation between supplied information and published sources.",
    ],
    problems: [
      {
        title: "Unclear whether an article is viable",
        description:
          "A subject may have extensive owned material but little independent coverage that discusses it in depth.",
      },
      {
        title: "Research spread across disconnected sources",
        description:
          "Potentially useful coverage needs to be found, assessed and organised before a draft can be written responsibly.",
      },
      {
        title: "A draft that sounds like a profile",
        description:
          "Promotional language, unsourced details and overemphasis can make a draft unsuitable for an encyclopedia.",
      },
    ],
    work: [
      {
        title: "Initial subject assessment",
        description:
          "Clarify the subject, scope and available coverage to decide whether there is a reasonable basis to continue to research and drafting.",
      },
      {
        title: "Independent source research",
        description:
          "Locate and assess potentially relevant coverage, recording source independence, reliability, depth and limitations.",
      },
      {
        title: "Evidence evaluation and outline",
        description:
          "Identify which independently sourced facts can support an article and organise them into a proportionate encyclopedic structure.",
      },
      {
        title: "Neutral draft preparation",
        description:
          "Write concise, attributable prose, integrate citations and omit claims that are unsupported, promotional or outside the agreed scope.",
      },
      {
        title: "Review and submission guidance",
        description:
          "Quality-check citations and tone, explain relevant disclosure steps and outline how the client can use the appropriate Wikipedia review process.",
      },
    ],
    process: [
      {
        title: "Define the subject and scope",
        description:
          "Confirm the subject identity, any naming ambiguity, the client's relationship and what the proposed article should cover.",
      },
      {
        title: "Test the evidence before drafting",
        description:
          "Review independent coverage first. If material gaps make a draft unviable, stop and explain the findings rather than fill gaps with supplied claims.",
      },
      {
        title: "Build the source-led draft",
        description:
          "Create a structure around what reliable independent sources actually discuss, with citations close to the statements they support.",
      },
      {
        title: "Review, disclose and hand over",
        description:
          "Check the draft, provide source notes and explain disclosure and submission steps without predicting reviewer decisions.",
      },
    ],
    deliverables: [
      "An initial written view on whether the available evidence supports continuing.",
      "A source inventory with notes on relevance, independence, reliability and coverage depth.",
      "If justified by the evidence, a neutral draft with integrated citations.",
      "A handover note covering limitations, disclosure and appropriate review steps.",
    ],
    clientNeeds: [
      "The exact subject name, relevant dates and enough context to distinguish it from similarly named subjects.",
      "Links to known independent coverage and any background material you are authorised to share.",
      "Your relationship to the subject and any intended use or timing for the draft.",
      "Corrections to factual errors in source records, with reliable references where available.",
    ],
    policyTitle: "Evidence first; no acceptance promises",
    policy:
      "Wikipedia's editors make decisions about article acceptance, changes and retention. ENOCITE can commit to thorough research, neutral writing, citation integration and agreed review standards, but cannot promise publication. A subject's own website, press releases and other material controlled by the subject do not independently establish notability. Paid work must be disclosed in line with applicable Wikipedia policies and terms.",
    faqs: [
      {
        title: "Do you draft the article or only advise us?",
        description:
          "Drafting is a substantive service we provide when the evidence supports it. The scope can include research, article structure, neutral prose, citation integration and a documented handover.",
      },
      {
        title: "What happens if the subject does not appear notable?",
        description:
          "We explain the evidence and its gaps. If independent coverage is not sufficient to support a responsible draft, we will recommend pausing rather than creating a weak article.",
      },
      {
        title: "Will you submit the draft for us?",
        description:
          "We can explain the appropriate review route and prepare the draft and disclosure information. Who submits or posts it depends on the agreed scope and the applicable conflict-of-interest safeguards; submission never guarantees acceptance.",
      },
      {
        title: "Can our website or press release be used as a source?",
        description:
          "Such material may help confirm basic details, but it is not independent coverage and cannot by itself establish notability. Article claims should rely on suitable published sources.",
      },
    ],
    relatedServices: [
      "wikipedia-notability-assessment",
      "source-research",
      "wikipedia-article-editing",
    ],
  },
  {
    slug: "wikipedia-notability-assessment",
    title: "Wikipedia Notability Assessment",
    eyebrow: "A reasoned view of the available coverage",
    metaDescription:
      "Understand how ENOCITE assesses independent source depth, reliability and coverage against relevant Wikipedia notability guidance, with clear findings and limitations.",
    cardDescription:
      "A structured review of independent coverage, source quality and material gaps before you decide whether to pursue article work.",
    intro:
      "A Wikipedia notability assessment examines whether published, independent coverage appears substantial enough to support an article under relevant guidance. ENOCITE reviews the sources and explains what they do—and do not—establish. The result is a professional assessment, not an official Wikipedia decision.",
    featuredNote:
      "The outcome may be to proceed, to address material gaps first or not to proceed on the current evidence. An honest assessment does not assume that drafting is the next step.",
    audience: [
      "Individuals and organisations considering an article or a new draft.",
      "Clients who want to understand source quality before investing in writing or submission.",
      "Teams deciding whether to pause, commission targeted research or move to a draft review.",
    ],
    problems: [
      {
        title: "Confusing visibility with notability",
        description:
          "A large online presence, awards or many short mentions do not necessarily amount to sustained independent coverage.",
      },
      {
        title: "Relying on sources that are not independent",
        description:
          "A company's website, its press releases, paid placements and other controlled material cannot independently demonstrate notability.",
      },
      {
        title: "Uncertainty about source depth",
        description:
          "A source can mention a subject without discussing it in enough detail to support meaningful article content.",
      },
    ],
    work: [
      {
        title: "Clarify the subject",
        description:
          "Set the assessment scope, identify the subject and note relevant subject-specific guidance or possible naming confusion.",
      },
      {
        title: "Inventory and classify coverage",
        description:
          "Review available sources for independence, editorial reliability, secondary coverage and meaningful discussion of the subject.",
      },
      {
        title: "Compare depth and source roles",
        description:
          "Distinguish substantial coverage from routine mentions, primary material, announcements and sources that only repeat supplied claims.",
      },
      {
        title: "State the finding and its limits",
        description:
          "Explain the evidence, gaps and uncertainty, then identify proportionate next steps without presenting the assessment as a Wikipedia ruling.",
      },
    ],
    process: [
      {
        title: "Agree what is being assessed",
        description:
          "Confirm the subject, the known source set and whether the question concerns general notability or another relevant guideline.",
      },
      {
        title: "Review sources individually",
        description:
          "Record who published each item, its relationship to the subject, its editorial context and how deeply it treats the subject.",
      },
      {
        title: "Weigh the evidence together",
        description:
          "Consider the strength and independence of the sources as a body, not simply the number of search results or citations.",
      },
      {
        title: "Deliver a written conclusion",
        description:
          "Present the finding, supporting and limiting evidence, open questions and a practical recommendation.",
      },
    ],
    deliverables: [
      "A written assessment conclusion with the reasoning behind it.",
      "An annotated source list covering independence, reliability, depth and limitations.",
      "A concise account of material evidence gaps and what additional research could clarify.",
      "A recommended next step, including a recommendation not to draft when warranted.",
    ],
    clientNeeds: [
      "The exact subject to assess and any relevant name changes or similarly named subjects.",
      "Links to known sources, including coverage you believe is strongest or most representative.",
      "A brief explanation of your relationship to the subject and the decision you need to make.",
      "Any relevant prior draft or reviewer feedback; no confidential personal details are required.",
    ],
    policyTitle: "What notability means—and what it does not",
    policy:
      "Notability is about whether suitable published sources provide enough independent, reliable and substantive coverage for encyclopedic treatment under the applicable guidance. A subject's own website and press releases are not independent secondary coverage and cannot establish notability on their own. ENOCITE's conclusion is an informed consultancy assessment; Wikipedia editors apply policies and make their own decisions.",
    assessmentOutcomes: [
      {
        title: "Evidence appears to support proceeding",
        description:
          "The reviewed independent coverage appears to provide a reasonable basis for the next step. This is not a guarantee of acceptance or a Wikipedia decision.",
      },
      {
        title: "Evidence may support proceeding, but material gaps remain",
        description:
          "Some useful coverage is present, but specific gaps, source limitations or unresolved questions should be addressed before drafting.",
      },
      {
        title: "Current evidence does not sufficiently support proceeding",
        description:
          "The sources reviewed do not currently provide a strong enough basis for article development. We explain why and whether further research is worthwhile.",
      },
    ],
    faqs: [
      {
        title: "What counts as independent coverage?",
        description:
          "Independence depends on the source's relationship to the subject and how the material was produced. Subject-controlled websites, press releases and paid placements are not independent reporting about the subject.",
      },
      {
        title: "Does one strong source prove notability?",
        description:
          "Not necessarily. The number, reliability, independence and depth of sources are considered together under the relevant guidance. The assessment explains how the reviewed evidence fits and where it is limited.",
      },
      {
        title: "Is ENOCITE's assessment binding on Wikipedia?",
        description:
          "No. It is a professional assessment to support your planning. Wikipedia editors make independent decisions using the applicable policies and discussion processes.",
      },
      {
        title: "Can an assessment lead directly to article drafting?",
        description:
          "Yes, if the evidence supports that next step and you choose to proceed. If it does not, we will say so rather than recommend drafting simply to continue a project.",
      },
    ],
    relatedServices: [
      "wikipedia-article-creation",
      "source-research",
      "wikipedia-draft-review",
    ],
  },
  {
    slug: "wikipedia-draft-review",
    title: "Wikipedia Draft Review",
    eyebrow: "Understand reviewer feedback before revising",
    metaDescription:
      "Get a detailed ENOCITE review of a declined Wikipedia draft, reviewer feedback, sourcing, neutrality and policy concerns, with practical revision recommendations.",
    cardDescription:
      "A structured diagnosis of declined drafts, reviewer comments, source weaknesses and the revisions that may be appropriate.",
    intro:
      "When a Wikipedia draft is declined, the next useful step is to understand the specific concerns before rewriting it. ENOCITE reviews the draft, its sources and the reviewer feedback, then identifies what can be corrected, what needs stronger evidence and whether another submission is sensible.",
    featuredNote:
      "A review can include substantive edits to the draft when agreed. Revision advice is based on the stated concerns and sources—not on a promise that a revised submission will be accepted.",
    audience: [
      "Authors whose draft has been declined or returned with questions.",
      "Clients who have received reviewer feedback they need help interpreting.",
      "People deciding whether to revise a draft, gather more independent coverage or pause.",
    ],
    problems: [
      {
        title: "Feedback that feels difficult to interpret",
        description:
          "A decline notice may refer to notability, sourcing, tone or policy issues without identifying a simple line-by-line fix.",
      },
      {
        title: "Repeated revisions without a clear diagnosis",
        description:
          "Changing wording alone will not solve an underlying lack of independent coverage or unsupported claims.",
      },
      {
        title: "Uncertainty about the next submission",
        description:
          "A draft may need substantial work, additional research or a pause rather than another immediate submission.",
      },
    ],
    work: [
      {
        title: "Map feedback to draft content",
        description:
          "Relate reviewer comments to the specific claims, sections and sources that may have prompted them.",
      },
      {
        title: "Check source strength and coverage",
        description:
          "Identify primary, affiliated, brief or otherwise limited sources and assess whether the draft's central claims are verifiable.",
      },
      {
        title: "Review neutrality and policy fit",
        description:
          "Flag promotional language, undue weight, original-synthesis concerns, citation gaps and other issues relevant to the decline.",
      },
      {
        title: "Recommend or make focused revisions",
        description:
          "Provide an ordered revision plan and, where included in scope, revise sections or prepare a cleaner working draft.",
      },
    ],
    process: [
      {
        title: "Collect the draft record",
        description:
          "Review the draft URL, decline notices, reviewer comments and any prior versions or discussions you can provide.",
      },
      {
        title: "Diagnose the main issues",
        description:
          "Separate evidence and notability questions from writing, structure, neutrality and technical citation problems.",
      },
      {
        title: "Develop a proportionate response",
        description:
          "Prioritise changes that address the actual feedback; do not suggest cosmetic rewrites as a substitute for missing sources.",
      },
      {
        title: "Hand over revisions and options",
        description:
          "Explain completed changes, outstanding evidence needs and suitable next steps, including when not to resubmit yet.",
      },
    ],
    deliverables: [
      "An annotated review mapping reviewer feedback to the relevant draft sections.",
      "A source and claim check identifying unsupported or weakly supported material.",
      "A prioritised revision plan with policy and neutrality observations.",
      "If agreed, a revised working draft or focused replacement sections.",
    ],
    clientNeeds: [
      "The draft URL and the exact decline notices or reviewer feedback.",
      "The sources already used and any additional published coverage you want assessed.",
      "A short history of prior submissions or changes, if available.",
      "Your relationship to the subject and whether you want diagnosis only or draft revisions too.",
    ],
    policyTitle: "Review feedback on its merits",
    policy:
      "A draft review is not an appeal to override volunteer judgment. ENOCITE evaluates the stated concerns and the underlying evidence, then recommends a constructive response. Any paid editing relationship must be disclosed appropriately. A reviewer may still decline a revised draft, and Wikipedia controls its own review process.",
    faqs: [
      {
        title: "Can you tell us exactly why the draft was declined?",
        description:
          "We can analyse the notice, discussion, sources and draft to identify the likely issues and how they relate. A reviewer may have considered factors not fully explained in the notice, so findings are reasoned assessments rather than claims to know a reviewer's intent.",
      },
      {
        title: "Will you revise the draft, or only provide comments?",
        description:
          "Either scope is possible. We can provide a diagnosis and revision plan, or include substantive revisions to the working draft where the evidence supports them.",
      },
      {
        title: "Should we resubmit immediately after revisions?",
        description:
          "Not automatically. The review may identify unresolved source gaps or broader concerns that should be addressed first. We explain what appears ready and what remains uncertain.",
      },
      {
        title: "Can you guarantee acceptance on the next review?",
        description:
          "No. We can make careful, documented revisions and explain the evidence, but acceptance is determined by Wikipedia's reviewers and community processes.",
      },
    ],
    relatedServices: [
      "wikipedia-notability-assessment",
      "source-research",
      "wikipedia-article-creation",
    ],
  },
  {
    slug: "wikipedia-article-improvement",
    title: "Wikipedia Article Improvement",
    eyebrow: "Focused maintenance for an existing article",
    metaDescription:
      "Improve an existing Wikipedia article with ENOCITE's source checks, neutrality review, citation fixes, structural editing and transparent maintenance recommendations.",
    cardDescription:
      "Targeted maintenance of existing articles: improve sourcing, neutrality, citations, structure and outdated information.",
    intro:
      "An existing Wikipedia article may need more than a quick copy edit. ENOCITE can research and carry out scoped improvements to sourcing, neutrality, structure, citation quality and outdated information, with a record of what changed and what still needs attention.",
    featuredNote:
      "We can perform substantive editorial work on an agreed scope. Changes are grounded in published sources and handled transparently; an article's editors retain control over whether proposed changes remain.",
    audience: [
      "Clients who have found outdated, unclear or poorly sourced material in an existing article.",
      "Organisations seeking a documented maintenance review rather than promotional rewriting.",
      "People with new independent sources that may support a careful update or correction.",
    ],
    problems: [
      {
        title: "Outdated or unclear statements",
        description:
          "An article may no longer reflect reliable published information or may phrase a claim in a way that is difficult to verify.",
      },
      {
        title: "Weak structure and citation maintenance",
        description:
          "Duplicated sections, dead links, citations placed poorly or inconsistent organisation can make an article harder to use.",
      },
      {
        title: "Neutrality and balance concerns",
        description:
          "An article can give disproportionate attention to a subject's own material or omit context needed to represent sources fairly.",
      },
    ],
    work: [
      {
        title: "Review article structure and scope",
        description:
          "Identify repeated, misplaced or overly detailed material and consider whether the article's organisation matches its sources.",
      },
      {
        title: "Check citations and verifiability",
        description:
          "Review whether references are accessible, correctly formatted and relevant to the statements they support.",
      },
      {
        title: "Update or correct sourced material",
        description:
          "Research and propose changes to outdated or inaccurate claims only where suitable published sources support the correction.",
      },
      {
        title: "Improve neutrality and readability",
        description:
          "Revise wording and balance, remove unsupported content and make the article easier to follow without adding promotional emphasis.",
      },
      {
        title: "Document maintenance priorities",
        description:
          "Separate completed improvements from questions that require more sources, subject-matter input or community discussion.",
      },
    ],
    process: [
      {
        title: "Agree maintenance goals",
        description:
          "Review the article URL, concerns and intended scope, including the client's connection to the subject.",
      },
      {
        title: "Audit content and references",
        description:
          "Check article claims against citations and note sourcing, date, structure, neutrality and maintenance issues.",
      },
      {
        title: "Research and prepare edits",
        description:
          "Use appropriate sources to make scoped changes in a working draft or prepare transparent edit requests where needed.",
      },
      {
        title: "Quality-check and report",
        description:
          "Verify the revised content against references and provide a prioritised record of completed work and open issues.",
      },
    ],
    deliverables: [
      "A maintenance review with issues prioritised by sourcing, neutrality and clarity.",
      "A set of verified citation corrections or a reference-quality note.",
      "Scoped revised text, a working draft or transparent edit-request wording.",
      "A change record and recommendations for any remaining maintenance.",
    ],
    clientNeeds: [
      "The article URL and the sections or maintenance issues that concern you.",
      "Published sources that may support corrections or updates, if already known.",
      "The context for any proposed changes and your relationship to the subject.",
      "Clear priorities; confidential internal material is not a substitute for public sources.",
    ],
    policyTitle: "Neutral maintenance, not reputation management",
    policy:
      "Article improvement means making verifiable, proportionate and neutral changes—not removing well-sourced criticism or inserting a client's preferred narrative. Paid contributions and affiliations require appropriate disclosure. Wikipedia editors can revise or reject proposed changes, and ENOCITE does not control that process.",
    faqs: [
      {
        title: "Can you update an article using information from our website?",
        description:
          "A website controlled by the subject may help confirm basic details, but it is not independent coverage. Substantive article claims should be supported by suitable published sources and written neutrally.",
      },
      {
        title: "Can you fix citations and outdated information?",
        description:
          "Yes. We can review citation relevance and formatting, and assess proposed updates against reliable sources. Where evidence is missing, we identify the gap rather than present an unsupported correction as fact.",
      },
      {
        title: "Will you remove criticism from an article?",
        description:
          "We assess accuracy, sourcing, weight and context. Well-sourced material is not removed merely because it is critical; demonstrably unsupported or misleading content can be addressed with evidence.",
      },
      {
        title: "Can you take on ongoing article maintenance?",
        description:
          "A recurring scope can be discussed for monitoring and periodic research or editing. Any work remains transparent, policy-aware and subject to Wikipedia's community decisions.",
      },
    ],
    relatedServices: [
      "wikipedia-article-editing",
      "source-research",
      "wikipedia-deletion-consultation",
    ],
  },
  {
    slug: "wikipedia-deletion-consultation",
    title: "Wikipedia Articles for Deletion Consultation",
    eyebrow: "Evidence-led help during a deletion discussion",
    metaDescription:
      "Get an independent review of a Wikipedia Articles for Deletion discussion, its policies and sources, with a factual assessment and constructive response options.",
    cardDescription:
      "A calm review of an Articles for Deletion discussion, relevant policy, independent sources and evidence-based response options.",
    intro:
      "An Articles for Deletion (AfD) discussion is a community process for evaluating whether an article should remain. ENOCITE can review the discussion, article, cited sources and relevant policy, then help organise a factual, proportionate response or identify improvements worth making.",
    featuredNote:
      "We can help you understand and present the evidence. We cannot stop a deletion discussion, control its participants or promise that an article will be retained.",
    audience: [
      "Article subjects, organisations or representatives whose article is at AfD.",
      "Clients who need an outside review of the arguments and sources in an active discussion.",
      "People deciding whether to improve an article, respond with evidence or accept that current sourcing is limited.",
    ],
    problems: [
      {
        title: "A fast-moving discussion",
        description:
          "Participants may raise distinct concerns about notability, sourcing, article quality or policy, which can be difficult to organise under time pressure.",
      },
      {
        title: "Arguments that do not address the evidence",
        description:
          "Assertions, promotional claims or repeated statements about importance may not answer the specific policy and source concerns.",
      },
      {
        title: "Unclear whether article changes will help",
        description:
          "A structural edit cannot substitute for independent coverage, and rushed changes can make the record harder to evaluate.",
      },
    ],
    work: [
      {
        title: "Read the discussion and article record",
        description:
          "Identify the stated deletion rationale, participant arguments, article history and any requested improvements.",
      },
      {
        title: "Assess relevant policy questions",
        description:
          "Relate the discussion to the applicable deletion criteria and subject-specific notability guidance without treating policy as a vote-counting formula.",
      },
      {
        title: "Organise independent evidence",
        description:
          "Check cited and proposed sources for independence, reliability, depth and relevance to the specific claims being made.",
      },
      {
        title: "Prepare constructive options",
        description:
          "Explain whether a concise evidence-based response, a sourced article improvement or no further argument appears most appropriate.",
      },
    ],
    process: [
      {
        title: "Confirm the discussion and timing",
        description:
          "Review the AfD page, article URL, deadlines and the client's relationship to the subject.",
      },
      {
        title: "Separate policy from rhetoric",
        description:
          "Map the principal arguments to relevant guidance and distinguish verifiable evidence from unsupported assertions.",
      },
      {
        title: "Review the source record",
        description:
          "Assess the cited coverage and any additional sources the client identifies, noting what each does and does not establish.",
      },
      {
        title: "Deliver a measured response plan",
        description:
          "Provide factual findings, options and any disclosure safeguards; do not encourage repetitive or coordinated advocacy.",
      },
    ],
    deliverables: [
      "A concise written review of the AfD rationale, discussion and applicable policy considerations.",
      "A source assessment showing relevant coverage and limitations.",
      "If appropriate, a draft of a factual, transparent response for the client to review.",
      "A recommendation about article improvements or when to avoid further argument.",
    ],
    clientNeeds: [
      "The article and AfD discussion URLs, plus any relevant prior discussion links.",
      "The deadline or timing concern and the specific questions you want answered.",
      "Links to independent sources that may not yet be included in the discussion.",
      "Your relationship to the subject and any existing editing or disclosure history.",
    ],
    policyTitle: "Community discussion stays independent",
    policy:
      "AfD outcomes are determined through Wikipedia's community processes. ENOCITE cannot control the discussion or stop deletion. Paid editing and participation must be appropriately disclosed and must not involve sockpuppetry, canvassing or misleading advocacy. Our role is to help assess policy and evidence and, where suitable, prepare a concise and accurate response.",
    faqs: [
      {
        title: "Can ENOCITE prevent an article from being deleted?",
        description:
          "No. We can review the evidence and help explain it clearly, but the discussion and outcome belong to Wikipedia's editors and community process.",
      },
      {
        title: "Will you write a response to the AfD?",
        description:
          "If appropriate and agreed, we can prepare a factual draft response grounded in sources and relevant policy. The client remains responsible for participating transparently and following applicable rules.",
      },
      {
        title: "Should we add more material to the article during AfD?",
        description:
          "Only if the material is relevant, well sourced and consistent with policy. Adding volume or promotional detail does not resolve a lack of independent coverage and may distract from the discussion.",
      },
      {
        title: "What if the available sources are weak?",
        description:
          "We will explain that clearly and discuss realistic options. An honest recommendation may be not to make further arguments that the evidence cannot support.",
      },
    ],
    relatedServices: [
      "wikipedia-article-improvement",
      "source-research",
      "wikipedia-notability-assessment",
    ],
  },
  {
    slug: "source-research",
    title: "Independent Wikipedia Source Research",
    eyebrow: "Find and assess coverage before making claims",
    metaDescription:
      "Commission ENOCITE to locate, assess and document independent published coverage for Wikipedia research, article planning, draft reviews or deletion discussions.",
    cardDescription:
      "Commissioned research that locates, evaluates and organises independent published coverage without inventing findings or overstating what sources prove.",
    intro:
      "ENOCITE conducts scoped research to locate and assess published coverage that may be relevant to Wikipedia work. We document where sources came from, how independently they cover the subject, what they discuss and where the evidence is limited. Research findings are reported only after the work has actually been conducted.",
    featuredNote:
      "This page describes a research service, not completed findings about any particular subject. We do not invent citations, imply that a search has already been done or guarantee that useful coverage exists.",
    audience: [
      "Clients who need a documented source set before deciding whether to draft or edit.",
      "Authors whose draft needs stronger or more independent citations.",
      "People responding to a draft review or deletion discussion that raises sourcing concerns.",
    ],
    problems: [
      {
        title: "Search results dominated by owned material",
        description:
          "A subject's own pages and announcements can crowd out independent reporting unless sources are evaluated deliberately.",
      },
      {
        title: "Mentions mistaken for substantial coverage",
        description:
          "Brief references and routine listings may not provide enough detail to support meaningful article content.",
      },
      {
        title: "Sources gathered without context",
        description:
          "A raw list does not explain who published an item, its reliability, independence, subject depth or appropriate use.",
      },
    ],
    work: [
      {
        title: "Define the research question",
        description:
          "Set the subject identity, time period, geographic or language scope and the question the research should answer.",
      },
      {
        title: "Search for published coverage",
        description:
          "Use agreed search strategies and accessible sources to identify potentially relevant reporting, books, journals or other publications.",
      },
      {
        title: "Assess each source",
        description:
          "Record publication context, independence, reliability indicators, depth of discussion and limitations; do not treat every result as equally useful.",
      },
      {
        title: "Organise and explain findings",
        description:
          "Provide a documented source set that distinguishes stronger leads from incidental mentions and identifies unresolved gaps.",
      },
    ],
    process: [
      {
        title: "Agree scope and terminology",
        description:
          "Confirm names, aliases, relevant dates, subject boundaries and any known sources to avoid confusing similar subjects.",
      },
      {
        title: "Search systematically",
        description:
          "Search the agreed publication types and record source links and publication details so the work can be checked.",
      },
      {
        title: "Evaluate, not just collect",
        description:
          "Assess independence, editorial reliability, secondary treatment and meaningful depth rather than relying on result counts.",
      },
      {
        title: "Present findings with limits",
        description:
          "Deliver the source log, assessment notes, search limits and any practical next step supported by the research performed.",
      },
    ],
    deliverables: [
      "A source log with publication title, outlet or publisher, date and accessible URL where available.",
      "Notes on independence, reliability indicators, coverage depth and the subject matter discussed.",
      "A distinction between substantial coverage, brief mentions, primary material and subject-controlled content.",
      "A short research summary describing search scope, limitations and unanswered questions.",
    ],
    clientNeeds: [
      "The exact subject name, aliases, relevant people or entities and any naming ambiguity.",
      "The research question, date range, language or geography constraints and intended use.",
      "Known sources or search leads, if any; we will label them as client-supplied where relevant.",
      "The client's relationship to the subject and any access restrictions or source materials to exclude.",
    ],
    policyTitle: "Research records what sources say",
    policy:
      "Source research does not turn a source into independent coverage if it is controlled by or affiliated with the subject. We report what we searched and found, avoid inventing citations or overstating findings, and note limitations such as unavailable full text. Sources are assessed for relevance to the agreed Wikipedia question; editors make their own policy decisions.",
    faqs: [
      {
        title: "Have you already researched my subject?",
        description:
          "No subject-specific findings are claimed on this page. Research begins only after a scope is agreed and the work has actually been conducted; the resulting report documents its search limits.",
      },
      {
        title: "Do you provide a list of links or evaluate the sources too?",
        description:
          "The service is designed to include evaluation, not just link collection. The source log explains relevant publication context, independence, depth and limitations within the agreed scope.",
      },
      {
        title: "Can source research guarantee notability?",
        description:
          "No. Research may identify useful independent coverage, but whether it supports an article depends on the source set, applicable guidance and Wikipedia's editorial judgment.",
      },
      {
        title: "Can you search sources in another language?",
        description:
          "Language and geography can be included in the scope. Availability and the level of review depend on the material and language expertise required, which we clarify before agreeing the work.",
      },
    ],
    relatedServices: [
      "wikipedia-notability-assessment",
      "wikipedia-article-creation",
      "wikipedia-draft-review",
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
