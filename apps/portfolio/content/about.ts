// Source: Ankit Kapoor Resume v2. Keep the phone number in the PDF only.
export const letterboxd = "https://boxd.it/7A8q3";

export const headline = {
  role: "MBA candidate, USC Marshall · Former ML Team Lead",
  location: "Los Angeles, CA",
};

/** Three proof points for the hero, each traceable to an experience bullet. */
export const highlights = [
  { value: "15", label: "people on the AI team I built" },
  { value: "10×", label: "faster medical coding per chart" },
  { value: "91%", label: "peak CPT accuracy on ~500 test charts" },
] as const;

export const intro = [
  "At Ascent, I went from building models to making the call on whether they were ready for a hospital to use. One of my first choices was where to start. Radiology charts were easier, but we could help more of the operation by tackling surgery.",
  "Now I’m studying strategy at USC Marshall. As AVP of Technology for the Marshall Graduate Student Association, I help fellow MBAs learn to use AI and work with the administration to improve student life.",
];

export type Role = {
  period: string;
  title: string;
  org: string;
  place: string;
  context?: string;
  points: readonly string[];
};

export const experience: readonly Role[] = [
  {
    period: "Mar 2023 — Jul 2026",
    title: "Machine Learning Engineer → Team Lead",
    org: "Ascent Business Solutions",
    place: "Nagpur, India",
    context: "Medical coding and revenue-cycle services for U.S. providers",
    points: [
      "Built a 15-person generative AI team with HR. Worked with coders, operations staff and clients to decide what to build and when it was ready to deploy.",
      "Cut coding time per chart tenfold for orthopedic and urology surgery. CPT accuracy reached 91% on a test set of about 500 charts.",
      "Rolled out automated coding to four U.S. providers processing about 200 charts a day in total.",
      "Shipped a clinical documentation tool that flagged gaps in hospital charts that could lead insurers to deny claims.",
      "Pitched an internal knowledge search tool to the CTO. Led six engineers and a project manager to ship it in under 10 days, cutting time spent on knowledge-transfer calls by about 30%.",
    ],
  },
  {
    period: "Oct 2022 — Mar 2023",
    title: "Conversational AI Engineer Trainee",
    org: "Bradsol",
    place: "Hyderabad, India",
    points: [
      "Designed three Kore.ai chatbots covering 8 to 50 intents each. Led the four-person team that built the HR services chatbot.",
      "Built a pipeline that generated about 50 paraphrases per training question. The team adopted it for fine-tuning, saving each contributor about four hours a week.",
    ],
  },
];

export const education = [
  {
    school: "University of Southern California, Marshall School of Business",
    degree: "Master of Business Administration",
    period: "Expected May 2028",
    detail: "High-Tech Association · Competitive Strategy · Organizational Behavior and Leadership",
  },
  {
    school: "Birla Institute of Technology & Science, Pilani — Dubai",
    degree: "Bachelor of Engineering (Hons.)",
    period: "Sep 2022",
    detail: "Computer Science",
  },
] as const;

export const publication = {
  title: "Implementing Natural Language Generation Through Industry-Specific Chatbots",
  authors: "Ankit Kapoor, Sujala Shetty",
  venue: "Soft Computing Research Society (SCRS), 2023",
  note: "Built a GPT-2 medical-query chatbot trained on about 45,000 conversational exchanges to show how text generation fixes the rigidity of template chatbots.",
  url: "https://publications.scrs.in/uploads/final_menuscript/ffd0acb2d2310fccd6ef0d02ff945938.pdf",
};

export const skills = [
  {
    label: "Product & strategy",
    items: ["AI product strategy", "Competitive strategy", "Market-entry analysis", "Financial modeling", "Experimentation"],
  },
  {
    label: "Technical & AI",
    items: ["Python", "SQL", "PostgreSQL", "Excel", "FastAPI", "Docker", "OpenAI API", "AWS Bedrock", "NLP"],
  },
  {
    label: "Agentic tools",
    items: ["Claude Code", "Codex", "Cursor", "OpenClaw"],
  },
] as const;

export const languages = ["English", "Hindi", "Punjabi"] as const;
export const interests = ["Weightlifting", "Film criticism", "Hip-hop"] as const;
