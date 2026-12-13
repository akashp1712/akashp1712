import { Fragment } from "react";
import { NumberTicker } from "./vendor/magicui/number-ticker";
import { FiAward, FiArrowRight } from "react-icons/fi";

// Exact phrases from the existing career record. Presentation only: no
// replacement of prose, estimates or claims. Longer phrases match first.
const highlights = [
  "Agentic Content Studio",
  "multi-turn agent platform",
  "Mastra's Harness primitive",
  "per-thread state",
  "observational memory",
  "skills, tools catalog and its APIs",
  "Human-in-loop",
  "AI calling",
  "conversational WhatsApp",
  "billions of messages",
  "from months to weeks",
  "~$10M in annual customer saving",
  "Q3 2024 Quarter Award",
  "~16 weeks to ~4 weeks",
  "BYO (Bring-your-own)",
  "Public Cloud (AWS)",
  "AutoFailure framework",
  "~6.5%",
  "up to 12%",
  "approximately 200K apps",
  "data retrieval time for App details by 50%",
  "partner-specific changes by 50%",
  "up to 40%",
  "custom network state-machine",
  "Auto-start VPN",
  "up to 5000 per day",
  "pipe-filter service",
  "MySQL fix trigger bug",
  "Bluetooth Stack",
  "AVRCP, MAP, and HID",
  "one-month development cycle",
] as const;

const measured = new Set<string>([
  "billions of messages", "from months to weeks",
  "~$10M in annual customer saving", "Q3 2024 Quarter Award",
  "~16 weeks to ~4 weeks", "~6.5%", "up to 12%",
  "approximately 200K apps", "data retrieval time for App details by 50%",
  "partner-specific changes by 50%", "up to 40%",
  "up to 5000 per day", "one-month development cycle",
]);

// Highlight only literal source text. Nonmatched text and punctuation survive
// unchanged, including approximation qualifiers.
const escaped = [...highlights].sort((a,b) => b.length - a.length)
  .map(phrase => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
const pattern = new RegExp("(" + escaped.join("|") + ")", "g");
const phrases = new Set<string>(highlights);

export function CareerHighlight({ text }: { text: string }) {
  return <>{text.split(pattern).map((part, index) =>
    measured.has(part) ? <mark className="career-highlight career-result" key={index}>{part}</mark> :
    phrases.has(part) ? <strong className="career-keyword" key={index}>{part}</strong> :
    <Fragment key={index}>{part}</Fragment>
  )}</>;
}

// Only two explicit quantitative outcomes from the Salesforce Marketing
// Cloud role; never convert these to an invented ROI or AI benchmark.
export function MarketingCloudOutcomes() {
  return (
    <div className="career-outcomes" aria-label="Selected Marketing Cloud achievements">
      <div className="career-outcome">
        <strong>~$<NumberTicker value={10} />M</strong>
        <span>Annual customer savings</span>
      </div>
      <div className="career-outcome">
        <strong>~16 <FiArrowRight aria-hidden /> ~4 <small>weeks</small></strong>
        <span>Aggregator ready-to-onboard time</span>
      </div>
      <div className="career-outcome career-outcome-award">
        <strong><FiAward aria-hidden /> Q3 2024</strong>
        <span>Quarter Award</span>
      </div>
    </div>
  );
}
