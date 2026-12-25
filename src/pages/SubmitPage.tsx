import { useState, useCallback, useEffect, useRef } from "react";
import { Copy, Check } from "lucide-react";
import { PageMeta } from "@/components/seo/PageMeta";
import { JsonLd } from "@/components/seo/JsonLd";
import Brand from "@/lib/brand";

function CodeBlock({ children }: { children: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Clipboard access is missing on insecure pages and some in-app browsers,
  // and can be refused, so success is only shown once the copy really worked.
  const handleCopy = useCallback(async () => {
    let next: "copied" | "failed" = "failed";
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(children);
        next = "copied";
      }
    } catch {
      next = "failed";
    }
    setStatus(next);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setStatus("idle"), 2000);
  }, [children]);
  const copied = status === "copied";

  return (
    <div className="relative mt-3">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Code copied to clipboard" : status === "failed" ? "Copy failed, select the code to copy it" : "Copy code to clipboard"}
        className="absolute top-2 right-2 flex items-center justify-center gap-1 min-w-9 min-h-9 px-2 rounded-[4px] bg-bg-base font-mono text-xs text-text-muted hover:text-text-primary transition-colors duration-150"
      >
        {copied ? <><Check size={12} /> COPIED!</> : status === "failed" ? "COPY FAILED" : <Copy size={12} />}
      </button>
      <pre className="bg-bg-base border border-border-dim rounded-[6px] p-4 pr-14 font-mono text-sm text-accent-green overflow-x-auto whitespace-pre">
        {children}
      </pre>
    </div>
  );
}

const STEPS = [
  {
    num: "01",
    title: "FORK THE REPO",
    desc: "Fork the repository on GitHub, then clone your fork.",
    code: "git clone https://github.com/<your-username>/aifoxx\ncd aifoxx",
  },
  {
    num: "02",
    title: "EDIT tools.json",
    desc: "Open src/data/tools.json and add your entry:",
    code: `{
  "name": "Your Tool Name",
  "category": "Coding",
  "subcategory": "Code Generation",
  "description": "One line description (max 200 chars).",
  "url": "https://yourtool.com",
  "tags": ["tag1", "tag2"],
  "pricing": "Free | Freemium | Paid | Open Source | Usage Based | Contact Sales | Pay-as-you-go",
  "logo_url": "https://... (optional)",
  "featured": false
}`,
  },
  {
    num: "03",
    title: "VALIDATE (NO DUPLICATES)",
    desc: "This checks for duplicate tool names and schema errors. It will fail loudly if anything is wrong.",
    code: "npm run validate",
  },
  {
    num: "04",
    title: "OPEN A PULL REQUEST",
    desc: "Push to your fork and open a PR. CI will re-run validation automatically.",
  },
];

const RULES = [
  "Tool name must be unique (enforced by validator)",
  "No affiliate links",
  "Description max 200 characters",
  "pricing must be exactly one of: Free, Freemium, Paid, Open Source, Usage Based, Contact Sales, Pay-as-you-go",
  "URL must be a valid https:// link",
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": `How to submit an AI tool to ${Brand.product.name_styled}`,
  "description": `Step-by-step open-source contribution guide for adding a tool to ${Brand.product.name_styled}.`,
  "url": `https://${Brand.product.domain}/submit`,
  "step": STEPS.map((step, index) => ({
    "@type": "HowToStep",
    "position": index + 1,
    "name": step.title,
    "text": step.desc,
  })),
};

export default function SubmitPage() {
  const brandName = Brand.product.name_styled;
  const brandDomain = Brand.product.domain;

  return (
    <div className="max-w-2xl mx-auto py-16 px-4">
      <PageMeta
        title={`Submit a Tool | ${brandName}`}
        description={`Add your AI tool to ${brandName}. Open source contribution guide with step-by-step instructions.`}
        url={`https://${brandDomain}/submit`}
        keywords={["submit AI tool", "AIFOXX contribution", "add tool directory", "open source AI directory"]}
      />
      <JsonLd schema={howToSchema} id="submit-howto" />
      {/* Header */}
      <h1 className="font-display font-black text-4xl text-accent-green">
        &gt; SUBMIT_A_TOOL
      </h1>
      <p className="font-mono text-sm text-text-secondary mt-3">
        {brandName} is open source. Add tools by editing a JSON file and opening a Pull Request.
      </p>
      <div role="note" className="mt-6 bg-bg-elevated border border-accent-green/30 rounded-[6px] p-5">
        <h2 className="font-display font-black text-text-primary">REVIEWS ARE PAUSED UNTIL JANUARY 2027</h2>
        <p className="font-mono text-sm text-text-secondary mt-2">
          We are a small team and have more submissions than we can review properly right now.
          Anything already sent stays open and in line, so there is no need to send it again.
          Happy holidays!
        </p>
      </div>

      {/* Steps */}
      <h2 className="font-mono text-xs text-text-muted tracking-widest mt-10 mb-4">// CONTRIBUTION STEPS</h2>
      <div className="space-y-4">
        {STEPS.map((step) => (
          <div key={step.num} className="bg-bg-surface border border-border-default rounded-[6px] p-5">
            <h3 className="font-display font-black text-text-primary">
              {step.num} <span className="text-text-muted">//</span> {step.title}
            </h3>
            <p className="font-mono text-sm text-text-secondary mt-2">{step.desc}</p>
            {step.code && <CodeBlock>{step.code}</CodeBlock>}
          </div>
        ))}
      </div>

      {/* Rules */}
      <div className="mt-8 bg-bg-elevated border border-accent-green/30 rounded-[6px] p-5">
        <h2 className="font-mono text-xs text-text-muted tracking-widest mb-3">
          // CONTRIBUTION RULES
        </h2>
        <ul className="space-y-1.5">
          {RULES.map((rule) => (
            <li key={rule} className="font-mono text-sm text-text-secondary">
              - {rule}
            </li>
          ))}
        </ul>
      </div>

      {/* Badge */}
      <div className="mt-8 bg-bg-surface border border-border-default rounded-[6px] p-5">
        <h3 className="font-display font-black text-text-primary">
          05 <span className="text-text-muted">//</span> ADD A BADGE
        </h3>
        <p className="font-mono text-sm text-text-secondary mt-2">
          Show that your tool is listed on {brandName}:
        </p>
        <div className="mt-3 mb-2">
          <img
            src={`https://img.shields.io/badge/Listed_on-${encodeURIComponent(brandName)}-EE761B?style=for-the-badge`}
            alt={`Listed on ${brandName}`}
            className="h-7"
          />
        </div>
        <CodeBlock>{`[![${brandName}](https://img.shields.io/badge/Listed_on-${encodeURIComponent(brandName)}-EE761B?style=for-the-badge)](https://${brandDomain})`}</CodeBlock>
      </div>
    </div>
  );
}
