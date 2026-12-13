"use client";

import { useState } from "react";
import { FiActivity, FiArrowDownRight, FiArrowRight, FiCheck, FiChevronRight, FiCode, FiCpu, FiDatabase, FiFileText, FiGitBranch, FiLayers, FiMic, FiPhone, FiRefreshCw, FiShield, FiTool } from "react-icons/fi";
import styles from "./engineering-micro-demos.module.css";

type DemoKind = "voice" | "harness" | "context" | "tools" | "routing";

function DemoHeader({ label, Icon }: { label: string; Icon: typeof FiActivity }) {
  return <div className={styles.head}><span><Icon aria-hidden />{label}</span><span className={styles.sample}>Example</span></div>;
}

const voiceTurns = [
  { label: "Listening", speaker: "Caller", text: "My kitchen sink is backing up.", outcome: "Speech captured" },
  { label: "Tool call", speaker: "Agent", text: "Can I confirm your address?", outcome: "Collect job details" },
  { label: "Handoff", speaker: "Agent", text: "I’ll ask the team to call you back.", outcome: "Callback requested" },
] as const;
function VoiceDemo() {
  const [step, setStep] = useState(0);
  const turn = voiceTurns[step];
  const bars = [11,19,26,13,33,46,24,15,37,52,31,17,26,43,24,12,28,44,34,16,25,39,21,13,29,17,9];
  return <div className={styles.panel}>
    <DemoHeader Icon={FiPhone} label="Voice call flow" />
    <div className={styles.waveFrame}>
      <div className={styles.waveTop}><FiMic aria-hidden /><span>{turn.label}</span><span className={styles.waveCounter}>0{step + 1} / 03</span></div>
      <div className={styles.wave} aria-hidden="true">{bars.map((height,i) => <i key={i} style={{ height: height + "px", opacity: i < (step + 1) * 9 ? 1 : .22 }} />)}</div>
      <div className={styles.turn} aria-live="polite"><b>{turn.speaker}</b><p>{turn.text}</p></div>
    </div>
    <div className={styles.demoFoot}><span><FiCheck aria-hidden />{turn.outcome}</span><button type="button" onClick={() => setStep((step + 1) % voiceTurns.length)}>{step === 2 ? "Replay" : "Next turn"}{step === 2 ? <FiRefreshCw aria-hidden /> : <FiChevronRight aria-hidden />}</button></div>
  </div>;
}

const traceSteps = [
  { label: "Load context", detail: "Retrieve relevant decisions", Icon: FiDatabase },
  { label: "Execute tool", detail: "Call a typed API", Icon: FiTool },
  { label: "Verify output", detail: "Check result against criteria", Icon: FiShield },
] as const;
function HarnessDemo() {
  const [step, setStep] = useState(0);
  return <div className={styles.panel}>
    <DemoHeader Icon={FiLayers} label="Agent execution trace" />
    <div className={styles.traceSummary}><span>Run progress</span><strong>{step} / {traceSteps.length}</strong></div>
    <div className={styles.progress} role="progressbar" aria-label="Example run progress" aria-valuemin={0} aria-valuemax={3} aria-valuenow={step}><span style={{width: (step / 3 * 100) + "%"}} /></div>
    <ol className={styles.trace}>{traceSteps.map(({label,detail,Icon},i) => <li key={label} data-state={i < step ? "done" : i === step ? "next" : "idle"}><span className={styles.traceIcon}>{i < step ? <FiCheck aria-hidden /> : <Icon aria-hidden />}</span><div><b>{label}</b><small>{detail}</small></div><span className={styles.traceStatus}>{i < step ? "Done" : i === step ? "Ready" : "Queued"}</span></li>)}</ol>
    <div className={styles.demoFoot}><span aria-live="polite">{step === 3 ? "Example run verified" : "Walk through a sample run"}</span><button type="button" onClick={() => setStep(step === 3 ? 0 : step + 1)}>{step === 3 ? "Reset" : "Run next"}{step === 3 ? <FiRefreshCw aria-hidden /> : <FiArrowRight aria-hidden />}</button></div>
  </div>;
}

const contextRows = [
  { label: "Instructions", before: 2000, after: 2000 },
  { label: "Conversation", before: 6000, after: 2000 },
  { label: "Loaded skills", before: 4000, after: 1000 },
] as const;
function ContextDemo() {
  const [optimized, setOptimized] = useState(false);
  const total = contextRows.reduce((sum,row) => sum + (optimized ? row.after : row.before),0);
  return <div className={styles.panel}>
    <DemoHeader Icon={FiActivity} label="Context budget" />
    <div className={styles.metricLine}><div><small>Input tokens</small><strong aria-live="polite">{total.toLocaleString("en-US")}</strong></div><div className={styles.segment} aria-label="Context example mode"><button type="button" aria-pressed={!optimized} onClick={() => setOptimized(false)}>Before</button><button type="button" aria-pressed={optimized} onClick={() => setOptimized(true)}>After</button></div></div>
    <div className={styles.tokenRows}>{contextRows.map((row,i) => <div key={row.label} className={styles.tokenRow}><div><span>{row.label}</span><b>{(optimized ? row.after : row.before).toLocaleString("en-US")}</b></div><div className={styles.tokenTrack}><i style={{ width: ((optimized ? row.after : row.before) / 6000 * 100) + "%", background: ["#333","#777","#aaa"][i] }} /></div></div>)}</div>
    <div className={styles.demoFoot}><span><FiArrowDownRight aria-hidden />{optimized ? "58% fewer input tokens" : "Repeated context retained"}</span><span className={styles.demoNote}>Synthetic input</span></div>
  </div>;
}

function ToolsDemo() {
  const [output, setOutput] = useState(false);
  return <div className={styles.panel}>
    <DemoHeader Icon={FiTool} label="Typed tool call" />
    <div className={styles.toolMeta}><span className={styles.codeIcon}><FiCode aria-hidden /></span><div><b>get_availability</b><small>MCP · Read-only example</small></div><FiShield aria-hidden /></div>
    <div className={styles.segment + " " + styles.codeTabs} aria-label="Inspect tool payload"><button type="button" aria-pressed={!output} onClick={() => setOutput(false)}>Input</button><button type="button" aria-pressed={output} onClick={() => setOutput(true)}>Output</button></div>
    <pre className={styles.code} aria-live="polite">{output ? '{\n  "available": true,\n  "window": "10:00–12:00"\n}' : '{\n  "date": "2027-01-04",\n  "service": "plumbing"\n}'}</pre>
    <div className={styles.demoFoot}><span><FiShield aria-hidden />{output ? "Illustrative validated response" : "Schema-checked request"}</span><span className={styles.demoNote}>Local sample</span></div>
  </div>;
}

const routingTasks = [
  { title: "Extract", model: "Fast model", detail: "Structured extraction", path: "fast" },
  { title: "Reason", model: "Reasoning model", detail: "Complex planning", path: "reason" },
  { title: "Fallback", model: "Fallback model", detail: "Primary unavailable", path: "fallback" },
] as const;
function RoutingDemo() {
  const [selected,setSelected] = useState(0);
  const route = routingTasks[selected];
  return <div className={styles.panel}>
    <DemoHeader Icon={FiGitBranch} label="Model routing policy" />
    <div className={styles.segment + " " + styles.routeTabs} aria-label="Choose a sample task">{routingTasks.map((task,i) => <button type="button" aria-pressed={selected === i} onClick={() => setSelected(i)} key={task.title}>{task.title}</button>)}</div>
    <div className={styles.routeDiagram} aria-live="polite">
      <div className={styles.router}><FiGitBranch aria-hidden /><span>Task router</span></div>
      <div className={styles.routeLine} aria-hidden="true"><i /><i /><i /></div>
      <div className={styles.routes}>{routingTasks.map(task => <div key={task.path} data-active={route.path === task.path}><FiCpu aria-hidden /><b>{task.model}</b>{route.path === task.path ? <FiCheck aria-hidden /> : <span aria-hidden>—</span>}</div>)}</div>
    </div>
    <div className={styles.demoFoot}><span><FiCheck aria-hidden />{route.detail}</span><span className={styles.demoNote}>Example policy</span></div>
  </div>;
}

export default function EngineeringMicroDemo({ kind }: { kind: DemoKind }) {
  switch (kind) {
    case "voice": return <VoiceDemo />;
    case "harness": return <HarnessDemo />;
    case "context": return <ContextDemo />;
    case "tools": return <ToolsDemo />;
    case "routing": return <RoutingDemo />;
  }
}
