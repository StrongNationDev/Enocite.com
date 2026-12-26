import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export type InformationPageSlug =
  | "about"
  | "our-approach"
  | "editorial-standards"
  | "how-it-works"
  | "transparency"
  | "privacy-policy"
  | "terms-of-service";

export type InformationLink = {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
};

export type InformationSection = {
  eyebrow?: string;
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  cards?: readonly {
    title: string;
    description: string;
  }[];
  cardLayout?: "principles" | "steps";
  links?: readonly InformationLink[];
  note?: string;
};

export type InformationPageContent = {
  slug: InformationPageSlug;
  title: string;
  heading: string;
  eyebrow: string;
  description: string;
  intro: string;
  sections: readonly InformationSection[];
  relatedLinks: readonly InformationLink[];
  cta: {
    label: string;
    href: string;
    description: string;
  };
  reviewNotice?: {
    heading: string;
    description: string;
    items: readonly string[];
  };
};

export const informationPages: Record<
  InformationPageSlug,
  InformationPageContent
> = {
  about: {
    slug: "about",
    title: "About",
    heading: "About ENOCITE",
    eyebrow: "Independent research and editorial consultancy",
    description:
      "Learn about ENOCITE, an independent consultancy for Wikipedia research, article editing, notability assessment and editorial guidance.",
    intro:
      "ENOCITE is an independent research and editorial consultancy specialising in Wikipedia-related research, article editing, notability assessment and editorial guidance. The work begins with sources and a clear understanding of what the evidence can support.",
    sections: [
      {
        eyebrow: "Our purpose",
        heading: "Make complex editorial questions easier to assess.",
        paragraphs: [
          "People and organisations often come to Wikipedia work with a practical problem: an article needs substantial editing, a draft has been declined, source coverage is unclear or a deletion discussion has raised questions. ENOCITE helps investigate those questions and undertake scoped editorial work grounded in published evidence.",
          "The purpose is not to secure a preferred outcome. It is to provide careful research, neutral writing and clear recommendations so clients can make informed choices about what to do next.",
        ],
        bullets: [
          "Find and assess relevant independent coverage.",
          "Prepare or improve article drafts and existing articles when the evidence supports it.",
          "Explain notability, sourcing, neutrality and disclosure concerns in plain language.",
        ],
      },
      {
        eyebrow: "Editorial philosophy",
        heading: "Evidence first, with a candid view of its limits.",
        paragraphs: [
          "A subject's own materials can help establish basic context, but they do not replace independent published coverage. We distinguish what a source actually says from what a client hopes it will establish, and we identify gaps rather than writing around them.",
          "Good editorial work is accurate, proportionate and transparent about uncertainty. Sometimes the most useful conclusion is that current evidence does not support drafting or further advocacy.",
        ],
      },
      {
        eyebrow: "How we work",
        heading: "Hands-on work and consultancy, scoped to the need.",
        cards: [
          {
            title: "Research and assessment",
            description:
              "Locate and evaluate sources, assess the available evidence and explain whether a proposed next step appears supportable.",
          },
          {
            title: "Drafting and editing",
            description:
              "Prepare neutral, cited drafts or make agreed improvements to existing articles and drafts with transparent change records.",
          },
          {
            title: "Editorial guidance",
            description:
              "Review draft feedback, deletion discussions, policy questions and disclosure responsibilities without claiming control over community decisions.",
          },
        ],
      },
      {
        eyebrow: "Who we work with",
        heading: "A considered international client focus.",
        paragraphs: [
          "ENOCITE works with individuals, businesses, organisations and their representatives in different locations. The appropriate research scope depends on the subject, the sources available, language and geographic requirements, and the agreed deliverables.",
          "This does not imply local offices, a particular staffing footprint or the ability to research every language or jurisdiction. Those practical limits are discussed before work is accepted.",
        ],
      },
      {
        eyebrow: "Independence",
        heading: "A consultancy, not a Wikipedia authority.",
        paragraphs: [
          "ENOCITE is not affiliated with or endorsed by Wikipedia or the Wikimedia Foundation. We do not speak for editors, own client articles or decide whether content is accepted, retained or deleted.",
        ],
        links: [
          {
            label: "Read our transparency commitments",
            href: "/transparency/",
          },
          {
            label: "Explore our services",
            href: "/services/",
          },
        ],
      },
    ],
    relatedLinks: [
      { label: "Our approach", href: "/our-approach/" },
      { label: "How it works", href: "/how-it-works/" },
      { label: "Editorial standards", href: "/editorial-standards/" },
      { label: "Transparency", href: "/transparency/" },
    ],
    cta: {
      label: "Explore ENOCITE services",
      href: "/services/",
      description:
        "See the research, assessment, drafting and editing work available.",
    },
  },
  "our-approach": {
    slug: "our-approach",
    title: "Our Approach to Wikipedia Research and Editing",
    heading: "Our approach",
    eyebrow: "Principles behind the work",
    description:
      "See how ENOCITE approaches Wikipedia research, assessment, article drafting and editing with evidence, neutrality and transparency.",
    intro:
      "The right work depends on the evidence and the client's question. ENOCITE may research sources, assess notability, edit a draft or existing article, or provide focused consultation. We agree the scope before work begins and do not assume every project should lead to publication.",
    sections: [
      {
        eyebrow: "Operating principles",
        heading: "The standards that guide each engagement.",
        cardLayout: "principles",
        cards: [
          {
            title: "Evidence before recommendations",
            description:
              "We make recommendations from sources and documented findings, not from assumptions about what an article should say.",
          },
          {
            title: "Research before drafting",
            description:
              "We assess whether suitable coverage exists before committing to article development. A weak evidence base is a reason to pause.",
          },
          {
            title: "Neutrality before persuasion",
            description:
              "We aim for balanced, attributable writing rather than promotional language or advocacy for a client's preferred version.",
          },
          {
            title: "Transparency before promises",
            description:
              "We explain paid-work disclosure, conflicts of interest, research limits and editorial uncertainty before agreeing next steps.",
          },
          {
            title: "Editorial quality before publication attempts",
            description:
              "We prioritise verifiability, clear citations and agreed quality checks. Submission volume is not a measure of a sound result.",
          },
        ],
      },
      {
        eyebrow: "Choosing the work",
        heading: "A service should match the question.",
        paragraphs: [
          "An existing article may need substantive editing; a draft may need diagnosis before revision; a proposed article may need a notability assessment; or the main task may simply be locating and evaluating sources.",
          "We discuss the likely work product and its limits. A client may commission research, editing, assessment or consultation independently. There is no automatic progression from enquiry to draft, or from draft to submission.",
        ],
        cards: [
          {
            title: "Editing",
            description:
              "Source-check, restructure and neutrally revise an agreed draft or existing article.",
          },
          {
            title: "Research",
            description:
              "Locate, evaluate and document independent published coverage within an agreed scope.",
          },
          {
            title: "Assessment or consultation",
            description:
              "Evaluate available evidence or explain an editorial question without presuming an article is viable.",
          },
        ],
      },
      {
        eyebrow: "Commitment and limits",
        heading: "Clear work products, no control over community outcomes.",
        paragraphs: [
          "ENOCITE can commit to the agreed research tasks, editorial process, deliverables and quality review. Wikipedia contributors remain free to question, change or remove content, and Wikipedia processes determine article and draft outcomes.",
        ],
        links: [
          {
            label: "See the client journey",
            href: "/how-it-works/",
          },
          {
            label: "Read our editorial standards",
            href: "/editorial-standards/",
          },
          {
            label: "Understand our transparency commitments",
            href: "/transparency/",
          },
        ],
      },
    ],
    relatedLinks: [
      { label: "About ENOCITE", href: "/about/" },
      { label: "How it works", href: "/how-it-works/" },
      { label: "All services", href: "/services/" },
    ],
    cta: {
      label: "Find the right service",
      href: "/services/",
      description:
        "Compare editing, research, assessment and consultation options.",
    },
  },
  "editorial-standards": {
    slug: "editorial-standards",
    title: "Editorial Standards for Wikipedia Work",
    heading: "Editorial standards",
    eyebrow: "How evidence informs editorial work",
    description:
      "Read ENOCITE's plain-language standards for notability, reliable sourcing, verifiability, neutrality, original research and disclosure.",
    intro:
      "These standards explain the editorial principles ENOCITE uses when researching, assessing, drafting or editing Wikipedia-related work. They draw on published Wikipedia guidance but are not an official interpretation, substitute for current policy pages or a decision on behalf of Wikipedia editors.",
    sections: [
      {
        eyebrow: "Notability",
        heading: "Notability is about source coverage, not general importance.",
        paragraphs: [
          "Wikipedia's notability guidance asks whether a subject has received significant coverage in reliable sources that are independent of the subject. It is not a measure of personal worth, business success, public interest or a client's view of importance.",
          "The relevant subject-specific guidance can matter. ENOCITE assesses the actual source record and explains whether it appears to support moving forward, whether material gaps remain or whether current evidence is insufficient.",
        ],
        links: [
          {
            label: "Wikipedia: Notability",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Notability",
            external: true,
          },
        ],
      },
      {
        eyebrow: "Independent secondary sources",
        heading: "Independence and depth both matter.",
        paragraphs: [
          "Independent sources are not controlled by, written by or materially connected to the subject. Secondary coverage discusses or analyses the subject rather than simply reproducing the subject's own statements. A source may be reliable for one fact yet still be primary, affiliated or too brief to demonstrate significant coverage.",
          "A company's website, press release, paid placement or other subject-controlled material cannot independently establish notability. Such sources may sometimes confirm straightforward details, but they do not replace independent reporting.",
        ],
        links: [
          {
            label: "Wikipedia: Reliable sources",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Reliable_sources",
            external: true,
          },
        ],
      },
      {
        eyebrow: "Reliability",
        heading: "Consider the publication and the claim.",
        paragraphs: [
          "Reliability depends on editorial oversight, reputation for accuracy, the type of publication and the claim being supported. No source category is automatically suitable for every statement. We assess sources in context and do not treat search-result counts or citations as proof of quality.",
        ],
        links: [
          {
            label: "Wikipedia: Reliable sources",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Reliable_sources",
            external: true,
          },
        ],
      },
      {
        eyebrow: "Verifiability",
        heading: "Readers should be able to check article claims.",
        paragraphs: [
          "Material should be attributable to published sources, with citations that clearly support the statement beside them. A citation that merely mentions a subject, links to a homepage or does not substantiate the claim is not a sufficient verification check.",
          "ENOCITE checks source-to-claim fit within the agreed scope and flags missing, inaccessible or ambiguous references rather than implying that a claim has been verified when it has not.",
        ],
        links: [
          {
            label: "Wikipedia: Verifiability",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Verifiability",
            external: true,
          },
        ],
      },
      {
        eyebrow: "Neutral point of view",
        heading: "Describe significant viewpoints fairly and proportionately.",
        paragraphs: [
          "Neutral writing avoids promotional framing and does not present a client's preferred interpretation as fact. It reflects significant viewpoints in proportion to their coverage in reliable sources and gives claims clear attribution where needed.",
          "Neutrality does not mean removing well-sourced criticism or giving every viewpoint identical weight. We assess wording, context and emphasis against the available coverage.",
        ],
        links: [
          {
            label: "Wikipedia: Neutral point of view",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Neutral_point_of_view",
            external: true,
          },
        ],
      },
      {
        eyebrow: "No original research",
        heading: "Do not turn private knowledge into article facts.",
        paragraphs: [
          "Wikipedia articles should not introduce unpublished analysis, original conclusions or a synthesis that is not stated by the cited sources. A consultant's own research notes can help locate or assess sources, but they do not become a substitute for published references.",
        ],
        links: [
          {
            label: "Wikipedia: No original research",
            href: "https://en.wikipedia.org/wiki/Wikipedia:No_original_research",
            external: true,
          },
        ],
      },
      {
        eyebrow: "Tone and primary sources",
        heading: "Use an encyclopedic voice and handle primary material carefully.",
        paragraphs: [
          "Writing should be clear, concise and descriptive rather than sales-oriented. Claims should be proportionate to the coverage, and unnecessary detail should not crowd out what reliable independent sources discuss.",
          "Primary sources may support simple, directly stated facts when used carefully, but they do not normally establish notability or support broad interpretive claims. The source's relationship to the subject and the claim's complexity matter.",
        ],
        links: [
          {
            label: "Wikipedia: Primary sources",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Primary_sources",
            external: true,
          },
        ],
      },
      {
        eyebrow: "Conflicts and paid contributions",
        heading: "Disclose relationships and paid work appropriately.",
        paragraphs: [
          "A financial, employment, family or other close connection can create a conflict of interest or the appearance of one. Clients should tell ENOCITE about relevant relationships and prior editing so the work can be scoped transparently.",
          "Wikipedia and Wikimedia Foundation rules require disclosure for paid contributions. Paid contributors must disclose the employer, client and affiliation in a manner allowed by the Wikimedia Foundation Terms of Use and follow applicable Wikipedia policies. ENOCITE does not use undisclosed paid accounts or promise that a disclosed edit will be accepted.",
        ],
        links: [
          {
            label: "Wikipedia: Conflict of interest",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Conflict_of_interest",
            external: true,
          },
          {
            label: "Wikipedia: Paid-contribution disclosure",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Paid-contribution_disclosure",
            external: true,
          },
          {
            label: "Wikimedia Foundation Terms of Use",
            href: "https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use",
            external: true,
          },
        ],
      },
      {
        eyebrow: "Our quality control",
        heading: "ENOCITE's review is not Wikipedia's review.",
        paragraphs: [
          "Our internal checks may include source-to-claim verification, citation formatting, neutral language, structure, scope and a documented handover. The checks are professional work practices for the agreed deliverable; they do not certify compliance, confer approval or make ENOCITE an official Wikipedia authority.",
          "Wikipedia contributors apply their own policies and processes. They may disagree with our analysis, request changes or decide not to retain content.",
        ],
        links: [
          {
            label: "Learn about our independence",
            href: "/transparency/",
          },
          {
            label: "See how an engagement works",
            href: "/how-it-works/",
          },
        ],
      },
    ],
    relatedLinks: [
      { label: "Notability assessment", href: "/services/wikipedia-notability-assessment/" },
      { label: "Article editing", href: "/services/wikipedia-article-editing/" },
      { label: "Source research", href: "/services/source-research/" },
      { label: "Transparency", href: "/transparency/" },
    ],
    cta: {
      label: "Explore research and editorial services",
      href: "/services/",
      description:
        "See the work ENOCITE can undertake within these editorial principles.",
    },
  },
  "how-it-works": {
    slug: "how-it-works",
    title: "How ENOCITE's Wikipedia Consultancy Works",
    heading: "How it works",
    eyebrow: "A clear client journey",
    description:
      "Learn how ENOCITE scopes Wikipedia research, assessments, drafting and editing from the first enquiry through review and delivery.",
    intro:
      "Every engagement begins by clarifying the question and the client's relationship to the subject. The steps below describe a typical journey; the exact work, sequence and deliverables depend on the service requested and the evidence available.",
    sections: [
      {
        eyebrow: "From enquiry to handover",
        heading: "Eight steps, adapted to the project.",
        cardLayout: "steps",
        cards: [
          {
            title: "Initial enquiry",
            description:
              "Use the enquiry form to share the subject, requested service, relevant public article or draft links and the question you need addressed. The form confirms receipt only after the email service accepts both the internal notification and acknowledgement.",
          },
          {
            title: "Understand the project",
            description:
              "Clarify the subject, intended scope, existing Wikipedia history, client relationship and any time or language constraints.",
          },
          {
            title: "Research sources and evidence",
            description:
              "For research-led work, locate and assess published coverage within the agreed scope. No findings are assumed before research is performed.",
          },
          {
            title: "Assess relevant standards",
            description:
              "Consider how the sources and requested work relate to relevant Wikipedia guidance, including sourcing, notability, neutrality and disclosure.",
          },
          {
            title: "Confirm scope and deliverables",
            description:
              "Agree the work product, boundaries, timing and commercial terms before substantive research, drafting or editing begins.",
          },
          {
            title: "Do the agreed work",
            description:
              "Conduct the scoped research, assessment, draft preparation, article editing or consultation using the evidence available.",
          },
          {
            title: "Quality review",
            description:
              "Check the deliverable against its sources, agreed scope, clarity, citation needs and neutral editorial standards.",
          },
          {
            title: "Deliver and explain next steps",
            description:
              "Provide the agreed work product, its limitations and suitable next steps. Submission or publication is not automatic and is never guaranteed.",
          },
        ],
      },
      {
        eyebrow: "Where the path can change",
        heading: "Not every enquiry leads to a draft.",
        paragraphs: [
          "An engagement can finish with an assessment, a source report, an edited working draft, proposed changes or policy guidance. If the evidence is inadequate for a responsible article, ENOCITE may recommend pausing or not proceeding with article development.",
          "Any submission, edit request or later community review is a separate choice and remains subject to Wikipedia's processes.",
        ],
        links: [
          {
            label: "Compare service options",
            href: "/services/",
          },
          {
            label: "Read what we mean by editorial standards",
            href: "/editorial-standards/",
          },
        ],
      },
    ],
    relatedLinks: [
      { label: "Our approach", href: "/our-approach/" },
      { label: "Contact ENOCITE", href: "/contact/" },
      { label: "Transparency", href: "/transparency/" },
    ],
    cta: {
      label: "Start an enquiry",
      href: "/contact/",
      description:
        "Tell us whether you need research, editing, an assessment or guidance.",
    },
  },
  transparency: {
    slug: "transparency",
    title: "ENOCITE Transparency and Editorial Independence",
    heading: "Transparency and editorial independence",
    eyebrow: "What clients and readers should expect",
    description:
      "Understand ENOCITE's independence, paid-work disclosure, editorial limits and commitment to evidence-based Wikipedia research and editing.",
    intro:
      "Transparency is part of the work, not a promise of influence. ENOCITE explains its role, relevant client relationships, source limitations and the boundaries between a professional deliverable and Wikipedia's independent editorial decisions.",
    sections: [
      {
        eyebrow: "Independence",
        heading: "ENOCITE is not affiliated with Wikipedia.",
        paragraphs: [
          "ENOCITE is an independent research and editorial consultancy. It is not affiliated with, endorsed by or officially connected to Wikipedia or the Wikimedia Foundation, and it does not speak for either.",
          "We cannot grant article status, direct volunteer editors or control discussions, review decisions, publication, article retention or deletion.",
        ],
      },
      {
        eyebrow: "Paid work and conflicts",
        heading: "Relationships and paid contributions must be disclosed.",
        paragraphs: [
          "A client relationship can create a conflict of interest. ENOCITE asks clients to identify relevant employment, ownership, representation and prior editing so disclosure and an appropriate editing route can be considered.",
          "Paid contributions must follow applicable Wikipedia policies and Wikimedia Foundation Terms of Use, including disclosure of the employer, client and affiliation. Disclosure does not create an entitlement to edit or make an edit more likely to be accepted.",
        ],
        links: [
          {
            label: "Wikipedia: Conflict of interest",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Conflict_of_interest",
            external: true,
          },
          {
            label: "Wikipedia: Paid-contribution disclosure",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Paid-contribution_disclosure",
            external: true,
          },
          {
            label: "Wikimedia Foundation Terms of Use",
            href: "https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use",
            external: true,
          },
        ],
      },
      {
        eyebrow: "Article ownership and control",
        heading: "Wikipedia articles are not client-owned assets.",
        paragraphs: [
          "A client does not own or control a Wikipedia article merely because they commissioned research or editing. Articles can be changed by community contributors, and their content is subject to Wikipedia's policies, licensing and editorial processes.",
          "ENOCITE can deliver the agreed research, draft, edit proposal or review. It cannot reserve a page, prevent others from editing it or guarantee that work remains unchanged.",
        ],
      },
      {
        eyebrow: "Evidence and recommendations",
        heading: "Work must be supportable by appropriate evidence.",
        paragraphs: [
          "Article-related claims should be based on suitable published sources. We do not invent research findings, add unsupported claims or treat subject-controlled publicity as independent coverage.",
          "If the evidence does not support a viable next step, ENOCITE may recommend against drafting, resubmission or further advocacy. That advice can be a complete and useful outcome of an engagement.",
        ],
      },
      {
        eyebrow: "Our commitments and limits",
        heading: "Professional deliverables, independent decisions.",
        bullets: [
          "We can commit to the scope, research tasks, editorial checks and deliverables agreed with a client.",
          "We explain material evidence gaps, uncertainty and relevant disclosure responsibilities.",
          "We do not promise publication, approval, retention, protection from deletion or a particular community response.",
          "Wikipedia editors and applicable community processes make the editorial decisions.",
        ],
        links: [
          {
            label: "Read our editorial standards",
            href: "/editorial-standards/",
          },
          {
            label: "Learn how a project is scoped",
            href: "/how-it-works/",
          },
        ],
      },
    ],
    relatedLinks: [
      { label: "Editorial standards", href: "/editorial-standards/" },
      { label: "Our approach", href: "/our-approach/" },
      { label: "About ENOCITE", href: "/about/" },
    ],
    cta: {
      label: "Explore our services",
      href: "/services/",
      description:
        "See the research, assessment, drafting and editing work we can undertake.",
    },
  },
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    heading: "Privacy policy",
    eyebrow: "Website information and enquiry handling",
    description:
      "Learn what information ENOCITE receives through the enquiry form, how the enquiry email is used and how to make a privacy request.",
    intro:
      "This initial notice describes the enquiry form and email handling implemented on this website. Confirm the hosting, business details and applicable legal requirements before treating it as a final privacy policy.",
    reviewNotice: {
      heading: "Owner and legal review required before publication",
      description:
        "The enquiry route sends email through Resend when correctly configured. Confirm the business and provider details below before launch or treating this notice as final.",
      items: [
        "Identify the actual data controller or contracting party and configure a monitored privacy contact.",
        "Verify hosting, CDN, Resend processing, provider locations, retention and any international transfers.",
        "Confirm applicable privacy laws, legal bases, user rights and response procedures for the locations served.",
      ],
    },
    sections: [
      {
        eyebrow: "Enquiry information",
        heading: "The form sends enquiry details by email.",
        paragraphs: [
          "The form collects your name, email address, requested service, subject or organisation name and project description. It can also collect optional Wikipedia article, draft or discussion URLs, preferred contact method and additional context. Do not provide passwords, payment details, confidential material or sensitive identity information.",
          "When the server accepts a valid submission, it sends the details to ENOCITE's configured enquiry email address using Resend and requests an acknowledgement email to the address you supplied. The application does not keep a database copy of enquiries. If delivery fails, the page reports that the enquiry was not confirmed or explains when ENOCITE received it but the acknowledgement could not be sent.",
        ],
      },
      {
        eyebrow: "Website operations",
        heading: "Hosting may process technical request information.",
        paragraphs: [
          "When a browser requests a page or submits the form, the hosting or network providers may process technical information such as an IP address, request time, requested URL, browser type and security events in operational logs. The application uses the request IP address for a short-lived, in-memory submission rate limit. The limit is not a persistent enquiry record and may not be shared across deployment instances.",
          "Optional Google Analytics is loaded only when a measurement ID is configured and you explicitly allow analytics. If no ID is configured, analytics does not load. The site stores your choice in local browser storage; declining prevents the analytics tag from loading. You can reopen analytics preferences in the footer while analytics is enabled.",
        ],
      },
      {
        eyebrow: "Analytics",
        heading: "Analytics events exclude enquiry details.",
        paragraphs: [
          "If you allow analytics, the site may send page views and events for consultation or service enquiry link clicks, service navigation, starting the enquiry form, successfully submitting an enquiry, and email or phone link clicks. A lead event is sent only after the server confirms the submission. Event parameters are limited to the page path, page title and selected service; names, email addresses, phone numbers, project descriptions, form values and query strings are not sent as event parameters.",
          "Google may use cookies or similar identifiers and process technical or usage information under its own terms and privacy practices. ENOCITE must confirm applicable consent requirements, data-processing settings, retention, and any international transfers for the markets it serves. An analytics choice is not a claim of legal compliance.",
        ],
      },
      {
        eyebrow: "Email and external sites",
        heading: "Separate services have their own handling.",
        paragraphs: [
          "Resend is used as the transactional email provider for internal enquiry notifications and acknowledgements when the service is configured. Resend and the hosting provider may process submitted data to deliver the service and operate their systems; their own terms and privacy notices apply. ENOCITE must verify the provider account, applicable processing terms and relevant data locations.",
          "Google Analytics, when enabled and accepted, is provided by Google and is subject to Google's own privacy terms. Links to external services are governed by those services' privacy notices and practices.",
          "Email delivery is not a promise of encryption or secure transmission end to end. Do not send confidential or sensitive information through the form.",
          "Links to Wikipedia, Wikimedia Foundation and other external sites are governed by those sites' own privacy notices and practices. ENOCITE does not control them.",
        ],
      },
      {
        eyebrow: "Retention, sharing and requests",
        heading: "Retention and privacy requests need a clear process.",
        paragraphs: [
          "ENOCITE uses submitted details to review and respond to the enquiry, assess whether the requested work is suitable, and communicate about the potential project. Messages are delivered to ENOCITE's configured inbox and may be present in provider delivery records. The website itself has no persistent enquiry database; deletion from an inbox or provider systems must be handled through those services and their retention controls.",
          "To ask about, correct or request deletion of information you submitted, use the contact page and identify the enquiry and the request. Configure and monitor a direct privacy contact address before launch. ENOCITE must confirm its retention period, applicable legal basis, recipients, international transfers and response process before receiving live enquiries.",
        ],
      },
      {
        eyebrow: "Changes to this notice",
        heading: "Update the notice when website practices change.",
        paragraphs: [
          "This notice must be revised if analytics, cookies, CAPTCHA, a CRM, persistent storage, different email routing or other processing changes what information is collected or how it is used. The policy owner should add an accurate effective date after review rather than assuming one here.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Contact ENOCITE", href: "/contact/" },
      { label: "Terms of service", href: "/terms-of-service/" },
      { label: "Transparency", href: "/transparency/" },
    ],
    cta: {
      label: "Read the terms of service",
      href: "/terms-of-service/",
      description:
        "Review the initial terms and the details that still require confirmation.",
    },
  },
  "terms-of-service": {
    slug: "terms-of-service",
    title: "Terms of Service",
    heading: "Terms of service",
    eyebrow: "Initial service and website terms",
    description:
      "Review ENOCITE's initial terms for research and editorial services, scope, client responsibilities and independent Wikipedia decisions.",
    intro:
      "These initial terms describe the intended service relationship in plain language. They are not a substitute for a reviewed engagement agreement and must be checked against the actual contracting party, payment and jurisdiction details before publication.",
    reviewNotice: {
      heading: "Owner and legal review required before publication",
      description:
        "No legal entity, office, governing law or payment terms are assumed on this page. Confirm the following before relying on these terms.",
      items: [
        "Identify the actual person or legal entity that contracts under the ENOCITE brand.",
        "Set the governing law, jurisdiction, payment, cancellation, refund and dispute terms with legal advice.",
        "Confirm deliverable ownership or licence, liability wording, contact details and any consumer-law obligations.",
      ],
    },
    sections: [
      {
        eyebrow: "Services and scope",
        heading: "Each engagement needs an agreed description of work.",
        paragraphs: [
          "ENOCITE offers research, notability assessments, source research, article drafting and editing, draft review, deletion consultation and editorial guidance. The work, deliverables, timing, fees and any limits should be confirmed separately in writing before an engagement begins.",
          "A general enquiry, assessment or draft does not automatically include submission, ongoing monitoring or further editing unless those tasks are expressly agreed.",
        ],
      },
      {
        eyebrow: "No guaranteed Wikipedia outcome",
        heading: "ENOCITE does not control Wikipedia decisions.",
        paragraphs: [
          "ENOCITE can undertake the agreed research and editorial work with professional care, but cannot promise publication, draft acceptance, approval, article retention, protection from deletion or any particular response from Wikipedia contributors.",
          "Wikipedia articles and discussions remain subject to community editing, policies, licensing and processes. ENOCITE is independent and is not affiliated with or endorsed by Wikipedia or the Wikimedia Foundation.",
        ],
      },
      {
        eyebrow: "Client information and responsibilities",
        heading: "Provide accurate context and share only material you may provide.",
        bullets: [
          "Give accurate information about the subject, your relationship to it, prior editing and the project scope.",
          "Provide only source material you are authorised to share; identify subject-controlled, confidential or unpublished material clearly.",
          "Avoid sending passwords, payment details, sensitive identity data or confidential information through the current website form.",
          "Review proposed deliverables and notify ENOCITE of factual concerns with supporting references.",
        ],
      },
      {
        eyebrow: "Wikipedia policies and disclosure",
        heading: "Paid work must be handled transparently.",
        paragraphs: [
          "Clients and ENOCITE must consider conflict-of-interest safeguards and applicable paid-contribution disclosure requirements when work relates to Wikipedia. Nothing in an engagement authorises undisclosed paid editing, misleading attribution, account abuse or attempts to control community discussions.",
          "A client's instructions cannot require ENOCITE to add unsupported, promotional or misleading material. ENOCITE may recommend a narrower scope or decline work that cannot be conducted responsibly.",
        ],
        links: [
          {
            label: "Editorial standards",
            href: "/editorial-standards/",
          },
          {
            label: "Transparency and independence",
            href: "/transparency/",
          },
        ],
      },
      {
        eyebrow: "Fees, deliverables and rights",
        heading: "Confirm commercial and intellectual-property details separately.",
        paragraphs: [
          "This initial website page does not set prices, payment schedules, cancellation rights, refunds, delivery dates or the ownership and licence terms for paid work. Those details must be stated in an engagement document and reviewed for the applicable law before work is accepted.",
        ],
      },
      {
        eyebrow: "Website and future changes",
        heading: "Submitting an enquiry does not create an engagement.",
        paragraphs: [
          "The enquiry form sends the information entered to ENOCITE for review using an email provider. Submitting the form does not itself guarantee that a project will be accepted or that a specific scope is available.",
          "These terms must be updated if a payment service, booking flow, persistent enquiry storage or additional service is introduced. An accurate effective date and contracting contact should be added after owner and legal review.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Privacy policy", href: "/privacy-policy/" },
      { label: "About ENOCITE", href: "/about/" },
      { label: "Contact ENOCITE", href: "/contact/" },
    ],
    cta: {
      label: "Return to the services",
      href: "/services/",
      description:
        "Review the services and the deliverables available for discussion.",
    },
  },
};

export function getInformationMetadata(
  page: InformationPageContent,
): Metadata {
  const canonical = `${siteConfig.siteUrl}/${page.slug}/`;
  const socialImage = new URL(
    siteConfig.socialPreviewImage,
    siteConfig.siteUrl,
  ).toString();
  const socialTitle = `${page.title} | ${siteConfig.brandName}`;

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description: page.description,
      siteName: siteConfig.brandName,
      type: "website",
      url: canonical,
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: `${page.heading} — ENOCITE`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: page.description,
      images: [socialImage],
    },
  };
}
