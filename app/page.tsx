"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExternalLink, Filter, RotateCcw, Search } from "lucide-react";

type Pricing = "Free" | "Freemium" | "Paid" | "Open Source" | "Enterprise";
type Category =
  | "Chatbots"
  | "Writing"
  | "Design"
  | "Video"
  | "Audio"
  | "Developer"
  | "Productivity"
  | "Data"
  | "Marketing"
  | "Research";

type Tool = {
  name: string;
  url: string;
  category: Category;
  usageTags: string[];
  pricing: Pricing;
  description: string;
  usageText: string;
};

const TOOLS: Tool[] = [
  {
    name: "ChatGPT",
    url: "https://chat.openai.com",
    category: "Chatbots",
    usageTags: ["general assistant", "coding", "brainstorming"],
    pricing: "Freemium",
    description: "Conversational AI for writing, coding, analysis, and everyday tasks.",
    usageText: "General-purpose assistant for ideas, drafts, and problem-solving."
  },
  {
    name: "Claude",
    url: "https://claude.ai",
    category: "Chatbots",
    usageTags: ["long context", "writing", "analysis"],
    pricing: "Freemium",
    description: "Chat assistant designed for thoughtful writing and deep analysis.",
    usageText: "Great for long-form reasoning and editing."
  },
  {
    name: "Perplexity",
    url: "https://www.perplexity.ai",
    category: "Research",
    usageTags: ["web research", "citations", "answers"],
    pricing: "Freemium",
    description: "Answer engine for research with sources and follow-up questions.",
    usageText: "Fast research with cited results."
  },
  {
    name: "Phind",
    url: "https://www.phind.com",
    category: "Developer",
    usageTags: ["coding", "search", "debugging"],
    pricing: "Freemium",
    description: "Developer-focused search + AI answers for programming.",
    usageText: "Code-first search with helpful explanations."
  },
  {
    name: "GitHub Copilot",
    url: "https://github.com/features/copilot",
    category: "Developer",
    usageTags: ["autocomplete", "IDE", "coding"],
    pricing: "Paid",
    description: "AI pair programmer that suggests code and helps with edits in IDEs.",
    usageText: "Autocomplete and inline coding help."
  },
  {
    name: "Cursor",
    url: "https://www.cursor.com",
    category: "Developer",
    usageTags: ["IDE", "refactor", "codebase chat"],
    pricing: "Freemium",
    description: "AI-first code editor for editing, refactoring, and navigating codebases.",
    usageText: "Chat with your codebase and refactor faster."
  },
  {
    name: "Vercel v0",
    url: "https://v0.dev",
    category: "Design",
    usageTags: ["UI generation", "Tailwind", "components"],
    pricing: "Freemium",
    description: "Generates UI from prompts with modern component patterns.",
    usageText: "Prototype interfaces quickly with Tailwind."
  },
  {
    name: "Figma",
    url: "https://www.figma.com",
    category: "Design",
    usageTags: ["UI design", "prototyping", "collaboration"],
    pricing: "Freemium",
    description: "Collaborative design tool for UI, prototyping, and design systems.",
    usageText: "Design + prototype with a team."
  },
  {
    name: "Framer",
    url: "https://www.framer.com",
    category: "Design",
    usageTags: ["landing pages", "prototyping", "sites"],
    pricing: "Freemium",
    description: "Build and publish sites with powerful layout and animation tools.",
    usageText: "High-polish marketing sites and prototypes."
  },
  {
    name: "Canva",
    url: "https://www.canva.com",
    category: "Design",
    usageTags: ["social graphics", "templates", "presentations"],
    pricing: "Freemium",
    description: "Template-driven design for teams and individuals.",
    usageText: "Fast visuals for marketing and socials."
  },
  {
    name: "Notion",
    url: "https://www.notion.so",
    category: "Productivity",
    usageTags: ["docs", "wikis", "project management"],
    pricing: "Freemium",
    description: "All-in-one workspace for notes, docs, and project tracking.",
    usageText: "Organize work and knowledge."
  },
  {
    name: "Linear",
    url: "https://linear.app",
    category: "Productivity",
    usageTags: ["issues", "product", "engineering"],
    pricing: "Freemium",
    description: "Issue tracking built for product teams with a fast, clean UI.",
    usageText: "Plan and track product work."
  },
  {
    name: "Trello",
    url: "https://trello.com",
    category: "Productivity",
    usageTags: ["kanban", "teams", "planning"],
    pricing: "Freemium",
    description: "Simple boards and lists for project planning and collaboration.",
    usageText: "Lightweight kanban boards."
  },
  {
    name: "Zapier",
    url: "https://zapier.com",
    category: "Productivity",
    usageTags: ["automation", "workflows", "integrations"],
    pricing: "Freemium",
    description: "Automate workflows across thousands of apps with triggers and actions.",
    usageText: "No-code automation for repetitive tasks."
  },
  {
    name: "Make (Integromat)",
    url: "https://www.make.com",
    category: "Productivity",
    usageTags: ["automation", "integrations", "scenarios"],
    pricing: "Freemium",
    description: "Visual automation builder for advanced workflows and integrations.",
    usageText: "Build powerful, visual automations."
  },
  {
    name: "Grammarly",
    url: "https://www.grammarly.com",
    category: "Writing",
    usageTags: ["grammar", "rewrite", "tone"],
    pricing: "Freemium",
    description: "Writing assistant for grammar, clarity, and tone.",
    usageText: "Polish writing across apps."
  },
  {
    name: "Hemingway Editor",
    url: "https://hemingwayapp.com",
    category: "Writing",
    usageTags: ["clarity", "readability", "editing"],
    pricing: "Freemium",
    description: "Highlights complex sentences and readability issues for clearer writing.",
    usageText: "Improve clarity and readability."
  },
  {
    name: "Jasper",
    url: "https://www.jasper.ai",
    category: "Marketing",
    usageTags: ["copywriting", "campaigns", "brand voice"],
    pricing: "Paid",
    description: "AI marketing assistant for ads, emails, and brand-aligned copy.",
    usageText: "Generate on-brand marketing copy."
  },
  {
    name: "Copy.ai",
    url: "https://www.copy.ai",
    category: "Marketing",
    usageTags: ["copywriting", "sales", "workflows"],
    pricing: "Freemium",
    description: "Copy generation and go-to-market workflows for teams.",
    usageText: "Sales + marketing content workflows."
  },
  {
    name: "HubSpot",
    url: "https://www.hubspot.com",
    category: "Marketing",
    usageTags: ["CRM", "email marketing", "automation"],
    pricing: "Freemium",
    description: "CRM platform with marketing automation and customer insights.",
    usageText: "CRM + marketing automation."
  },
  {
    name: "Semrush",
    url: "https://www.semrush.com",
    category: "Marketing",
    usageTags: ["SEO", "keywords", "competitive research"],
    pricing: "Paid",
    description: "SEO and competitive marketing suite for research and optimization.",
    usageText: "SEO research and optimization."
  },
  {
    name: "Ahrefs",
    url: "https://ahrefs.com",
    category: "Marketing",
    usageTags: ["SEO", "backlinks", "content"],
    pricing: "Paid",
    description: "SEO toolkit for backlinks, keyword research, and content strategies.",
    usageText: "Backlinks and keyword research."
  },
  {
    name: "Midjourney",
    url: "https://www.midjourney.com",
    category: "Design",
    usageTags: ["image generation", "concept art", "styles"],
    pricing: "Paid",
    description: "High-quality image generation with strong artistic styles.",
    usageText: "Generate stylized images and concept art."
  },
  {
    name: "DALL·E",
    url: "https://openai.com/dall-e",
    category: "Design",
    usageTags: ["image generation", "illustration", "editing"],
    pricing: "Paid",
    description: "Image generation and editing from text prompts.",
    usageText: "Create and edit images from prompts."
  },
  {
    name: "Runway",
    url: "https://runwayml.com",
    category: "Video",
    usageTags: ["video generation", "editing", "effects"],
    pricing: "Freemium",
    description: "AI video suite for generating clips and enhancing edits.",
    usageText: "Generate videos and apply AI effects."
  },
  {
    name: "Descript",
    url: "https://www.descript.com",
    category: "Audio",
    usageTags: ["podcasts", "transcription", "editing"],
    pricing: "Freemium",
    description: "Edit audio/video like a doc with transcription and overdub features.",
    usageText: "Edit podcasts and videos via text."
  },
  {
    name: "ElevenLabs",
    url: "https://elevenlabs.io",
    category: "Audio",
    usageTags: ["text-to-speech", "voice", "narration"],
    pricing: "Freemium",
    description: "High-quality AI voices for narration and audio content.",
    usageText: "Generate natural voiceovers."
  },
  {
    name: "Whisper",
    url: "https://github.com/openai/whisper",
    category: "Audio",
    usageTags: ["transcription", "speech-to-text", "local"],
    pricing: "Open Source",
    description: "Robust speech-to-text for transcription across many languages.",
    usageText: "Accurate speech-to-text transcription."
  },
  {
    name: "Hugging Face",
    url: "https://huggingface.co",
    category: "Developer",
    usageTags: ["models", "datasets", "open source"],
    pricing: "Freemium",
    description: "Model hub and tooling for ML, datasets, and inference.",
    usageText: "Discover and ship ML models."
  },
  {
    name: "Replicate",
    url: "https://replicate.com",
    category: "Developer",
    usageTags: ["model APIs", "inference", "deployment"],
    pricing: "Paid",
    description: "Run models via API without managing infrastructure.",
    usageText: "Use model APIs quickly."
  },
  {
    name: "LangChain",
    url: "https://www.langchain.com",
    category: "Developer",
    usageTags: ["agents", "RAG", "LLM apps"],
    pricing: "Freemium",
    description: "Framework for building LLM-powered applications and agents.",
    usageText: "Build LLM apps with tools + retrieval."
  },
  {
    name: "Pinecone",
    url: "https://www.pinecone.io",
    category: "Data",
    usageTags: ["vector database", "RAG", "search"],
    pricing: "Paid",
    description: "Vector database for semantic search and retrieval-augmented generation.",
    usageText: "Production-grade vector search."
  },
  {
    name: "Weaviate",
    url: "https://weaviate.io",
    category: "Data",
    usageTags: ["vector database", "hybrid search", "open source"],
    pricing: "Freemium",
    description: "Vector database with hybrid search and flexible deployment options.",
    usageText: "Hybrid vector + keyword search."
  },
  {
    name: "Supabase",
    url: "https://supabase.com",
    category: "Data",
    usageTags: ["database", "auth", "storage"],
    pricing: "Freemium",
    description: "Backend platform with Postgres, Auth, Storage, and Edge Functions.",
    usageText: "Backend building blocks for apps."
  },
  {
    name: "Airtable",
    url: "https://airtable.com",
    category: "Data",
    usageTags: ["spreadsheets", "databases", "ops"],
    pricing: "Freemium",
    description: "Flexible database/spreadsheet hybrid for workflows and operations.",
    usageText: "Lightweight DB for workflows."
  },
  {
    name: "Tableau",
    url: "https://www.tableau.com",
    category: "Data",
    usageTags: ["analytics", "dashboards", "BI"],
    pricing: "Paid",
    description: "Business intelligence and data visualization platform.",
    usageText: "Interactive BI dashboards."
  },
  {
    name: "Power BI",
    url: "https://powerbi.microsoft.com",
    category: "Data",
    usageTags: ["dashboards", "BI", "reporting"],
    pricing: "Freemium",
    description: "Microsoft's BI tool for dashboards and reporting.",
    usageText: "Reporting and dashboards."
  },
  {
    name: "Otter.ai",
    url: "https://otter.ai",
    category: "Productivity",
    usageTags: ["meeting notes", "transcription", "summaries"],
    pricing: "Freemium",
    description: "Meeting transcription and AI-generated summaries for teams.",
    usageText: "Record meetings and get summaries."
  },
  {
    name: "Notion Calendar",
    url: "https://calendar.notion.so",
    category: "Productivity",
    usageTags: ["calendar", "planning", "scheduling"],
    pricing: "Freemium",
    description: "Calendar experience that connects schedules with your work context.",
    usageText: "Plan your week with context."
  }
];

function uniqSorted(values: string[]) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}

function normalize(s: string) {
  return s.trim().toLowerCase();
}

function matchesSearch(tool: Tool, q: string) {
  if (!q) return true;
  const hay = [
    tool.name,
    tool.category,
    tool.pricing,
    tool.description,
    tool.usageText,
    tool.usageTags.join(" ")
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

function groupByCategory(tools: Tool[]) {
  const map = new Map<Category, Tool[]>();
  for (const t of tools) {
    if (!map.has(t.category)) map.set(t.category, []);
    map.get(t.category)!.push(t);
  }
  // Keep stable, friendly ordering
  const ordered: Category[] = [
    "Chatbots",
    "Research",
    "Writing",
    "Design",
    "Video",
    "Audio",
    "Developer",
    "Data",
    "Marketing",
    "Productivity"
  ];
  return ordered
    .filter((c) => map.has(c))
    .map((c) => ({
      category: c,
      tools: map.get(c)!.sort((a, b) => a.name.localeCompare(b.name))
    }));
}

export default function Page() {
  const allCategories = React.useMemo(() => uniqSorted(TOOLS.map((t) => t.category)), []);
  const allUsages = React.useMemo(() => uniqSorted(TOOLS.flatMap((t) => t.usageTags)), []);
  const allPricing = React.useMemo(() => uniqSorted(TOOLS.map((t) => t.pricing)), []);

  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("all");
  const [usage, setUsage] = React.useState<string>("all");
  const [pricing, setPricing] = React.useState<string>("all");

  const filtered = React.useMemo(() => {
    const q = normalize(query);
    return TOOLS.filter((t) => {
      if (!matchesSearch(t, q)) return false;
      if (category !== "all" && t.category !== category) return false;
      if (pricing !== "all" && t.pricing !== pricing) return false;
      if (usage !== "all" && !t.usageTags.map(normalize).includes(normalize(usage))) return false;
      return true;
    });
  }, [query, category, usage, pricing]);

  const grouped = React.useMemo(() => groupByCategory(filtered), [filtered]);

  const categoryCounts = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of filtered) counts.set(t.category, (counts.get(t.category) ?? 0) + 1);
    return counts;
  }, [filtered]);

  const reset = () => {
    setQuery("");
    setCategory("all");
    setUsage("all");
    setPricing("all");
  };

  return (
    <div className="min-h-screen">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid opacity-60" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-indigo-50 via-white to-white" />
      <div className="pointer-events-none fixed left-1/2 top-[-220px] -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-200/60 via-sky-200/40 to-transparent blur-3xl" />

      <header className="border-b bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/40">
        <div className="container py-10">
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 text-sm text-slate-600">
              <span className="inline-flex h-7 items-center rounded-full border bg-white px-3 shadow-sm">
                <Filter className="mr-2 h-4 w-4" />
                Directory
              </span>
              <span className="text-slate-400">•</span>
              <span>{TOOLS.length}+ tools</span>
            </div>

            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              AI Tools Directory
              <span className="ml-2 bg-gradient-to-r from-indigo-600 to-sky-600 bg-clip-text text-transparent">
                for building, creating, and shipping
              </span>
            </h1>
            <p className="max-w-2xl text-pretty text-slate-600">
              Browse tools by category, usage, and pricing. Use search to quickly find what you need.
            </p>

            {/* Filters */}
            <div className="mt-2 grid gap-3 rounded-2xl border bg-white/70 p-4 shadow-soft backdrop-blur sm:grid-cols-2 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <label className="mb-2 block text-xs font-medium text-slate-600">Search</label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search tools, tags, or descriptions…"
                    className="pl-9"
                    aria-label="Search"
                  />
                </div>
              </div>

              <div className="lg:col-span-2">
                <label className="mb-2 block text-xs font-medium text-slate-600">Category</label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All categories</SelectItem>
                    {allCategories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c} ({categoryCounts.get(c) ?? TOOLS.filter((t) => t.category === c).length})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="lg:col-span-3">
                <label className="mb-2 block text-xs font-medium text-slate-600">Usage</label>
                <Select value={usage} onValueChange={setUsage}>
                  <SelectTrigger>
                    <SelectValue placeholder="All usage tags" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All usage tags</SelectItem>
                    {allUsages.map((u) => (
                      <SelectItem key={u} value={u}>
                        {u}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="lg:col-span-2">
                <label className="mb-2 block text-xs font-medium text-slate-600">Pricing</label>
                <Select value={pricing} onValueChange={setPricing}>
                  <SelectTrigger>
                    <SelectValue placeholder="All pricing" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All pricing</SelectItem>
                    {allPricing.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="lg:col-span-12 flex items-center justify-between gap-3 pt-1">
                <div className="text-sm text-slate-600">
                  Showing <span className="font-semibold text-slate-900">{filtered.length}</span> results
                </div>
                <Button variant="outline" onClick={reset} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Reset filters
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-10">
        {filtered.length === 0 ? (
          <Card className="mx-auto max-w-2xl">
            <CardHeader>
              <CardTitle>No results</CardTitle>
              <CardDescription>Try clearing filters or searching with different keywords.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={reset} className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-10">
            {grouped.map(({ category: cat, tools }) => (
              <section key={cat} className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight">{cat}</h2>
                    <p className="text-sm text-slate-600">
                      <span className="font-medium text-slate-900">{tools.length}</span> tools
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="rounded-full">
                      Category count: {tools.length}
                    </Badge>
                    <Badge variant="outline" className="rounded-full">
                      Total visible: {filtered.length}
                    </Badge>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {tools.map((tool) => (
                    <ToolCard key={tool.name} tool={tool} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        <footer className="mt-14 border-t py-10 text-sm text-slate-600">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>Built with Next.js App Router, Tailwind, shadcn/ui, and lucide-react.</p>
            <p className="text-slate-500">Tip: Add your own tools in the local array.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}

function pricingVariant(p: Pricing): "default" | "secondary" | "outline" {
  if (p === "Free" || p === "Open Source") return "secondary";
  if (p === "Enterprise") return "outline";
  return "default";
}

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Card className="group relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-sky-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <CardHeader className="relative">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="truncate">{tool.name}</CardTitle>
            <CardDescription className="mt-1 text-pretty">{tool.usageText}</CardDescription>
          </div>

          <Badge variant={pricingVariant(tool.pricing)} className="shrink-0 rounded-full">
            {tool.pricing}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-4">
        <p className="text-sm text-slate-600">{tool.description}</p>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="rounded-full">
            {tool.category}
          </Badge>
          {tool.usageTags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="secondary" className="rounded-full">
              {tag}
            </Badge>
          ))}
          {tool.usageTags.length > 4 ? (
            <Badge variant="secondary" className="rounded-full">
              +{tool.usageTags.length - 4}
            </Badge>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            <span className="font-medium text-slate-700">URL:</span>{" "}
            <span className="truncate">{tool.url.replace("https://", "")}</span>
          </div>
          <Button asChild className="gap-2">
            <a href={tool.url} target="_blank" rel="noreferrer">
              Visit
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
