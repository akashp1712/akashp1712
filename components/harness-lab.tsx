"use client";

import { useEffect, useState } from "react";
import { AgentFace } from "agentfaces/react";
import { FiActivity, FiLink2, FiGitBranch, FiBookOpen, FiTool, FiCheckCircle } from "react-icons/fi";

const stages = ["Route", "Skill", "Tool", "Eval"] as const;
const cases = {
  title: {
    name: "Rename a scene", route: "Fast model", reason: "A single, reversible edit has one clear target.",
    skill: "scene.edit", tool: "rename_scene", evidence: "Returned title matches the request.",
  },
  video: {
    name: "Plan a video", route: "Reasoning model", reason: "Narrative order and timing depend on one another.",
    skill: "storyboard.plan", tool: "write_timeline", evidence: "Scene durations sum to the 15-second brief.",
  },
};
type Scenario = keyof typeof cases;

export default function HarnessLab() {
  const [scenario, setScenario] = useState<Scenario>("video");
  const [active, setActive] = useState(0);
  const [timeout, setTimeoutMode] = useState(false);
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setScenario(params.get("task") === "title" ? "title" : "video");
    const stage = stages.findIndex(s => s.toLowerCase() === params.get("stage"));
    if (stage >= 0) setActive(stage);
    setTimeoutMode(params.get("tool") === "timeout");
  }, []);
  const task = cases[scenario];
  const outcomes = [
    [task.route, task.reason],
    [task.skill, "Load the instructions for this task into the run."],
    [task.tool, timeout ? "No receipt arrived before the deadline." : "The tool returned an edit receipt."],
    [timeout ? "Hold for review" : "Pass", timeout ? "The edit is unverified. Check its status before retrying." : task.evidence],
  ];
  async function share() {
    const url = new URL(location.href);
    url.searchParams.set("task", scenario);
    url.searchParams.set("stage", stages[active].toLowerCase());
    if (timeout) url.searchParams.set("tool", "timeout"); else url.searchParams.delete("tool");
    url.hash = "harness-lab";
    try {
      await navigator.clipboard.writeText(url.href);
      setFeedback("Run link copied");
    } catch { setFeedback(url.href); }
  }
  return <section id="harness-lab" className="signal-lab" aria-labelledby="signal-title">
    <header><h2 id="signal-title"><FiActivity aria-hidden /> Agent workbench</h2><small>Interactive simulation</small></header>
    <div className="bench-body">
    <aside className="bench-team"><h3>Teammates</h3>
    <div className="lab-crew" aria-label="Agent teammates">
      <div><AgentFace seed="maker" shape="square" color="#79d6ae" size={40} decorative state={active === 3 ? "handing-off" : active === 0 ? "thinking" : "working"} />
        <span><b>Maker</b><small>{active === 3 ? "Handing off" : ["Choosing a model", "Loading a skill", "Calling a tool"][active]}</small></span>
      </div>
      <div><AgentFace seed="reviewer" shape="circle" color="#b09bf6" size={40} decorative state={active < 3 ? "waiting" : timeout ? "needs-you" : "done"} />
        <span><b>Reviewer</b><small>{active < 3 ? "Waiting for evidence" : timeout ? "Needs your help" : "Verified the edit"}</small></span>
      </div>
    </div>
    </aside>
    <div className="bench-run">
      <label className="lab-task">Task<select value={scenario} onChange={e => { setScenario(e.target.value as Scenario); setActive(0); setFeedback(""); }}>
        <option value="video">Plan a video</option><option value="title">Rename a scene</option>
      </select></label>
      <div className="lab-stages" role="group" aria-label="Inspect a stage">{stages.map((s,i) => {
        const Icon = [FiGitBranch, FiBookOpen, FiTool, FiCheckCircle][i];
        return <button key={s} type="button" aria-pressed={active===i} onClick={() => { setActive(i); setFeedback(""); }}><Icon aria-hidden />{s}</button>;
      })}</div>
      <div className="lab-result" aria-live="polite"><strong>{outcomes[active][0]}</strong><p>{outcomes[active][1]}</p></div>
    </div></div>
    <footer><button aria-pressed={timeout} onClick={() => { setTimeoutMode(!timeout); setActive(3); setFeedback(""); }}>{timeout ? "Restore tool response" : "Simulate tool timeout"}</button><button onClick={share}><FiLink2 aria-hidden />Share run</button></footer>
    <div role="status" className="signal-status">{feedback}</div>
  </section>;
}
