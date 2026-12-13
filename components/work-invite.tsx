import Link from "next/link";
import { FiMic, FiLayers, FiActivity, FiTool, FiShuffle } from "react-icons/fi";
import InteractiveIcon from "./interactive-icon";
import styles from "./work-with-me.module.css";

const highlights = [
  { Icon: FiMic, label: "Voice AI", tone: "green" },
  { Icon: FiLayers, label: "Agent harnesses", tone: "blue" },
  { Icon: FiActivity, label: "Context optimization", tone: "amber" },
  { Icon: FiTool, label: "Skills & MCP", tone: "clay" },
  { Icon: FiShuffle, label: "Model routing", tone: "violet" },
] as const;

export default function WorkInvite() {
  return (
    <section className={"home-col " + styles.homeInvite} aria-labelledby="work-invite-heading">
      <div className={styles.inviteInner}>
        <div className={styles.inviteCopy}>
          <p className={styles.eyebrow}>Independent AI engineering</p>
          <h2 id="work-invite-heading">Have something to build?</h2>
          <p>I take on select paid, fixed-scope projects with AI product teams and agencies. From real-time voice to the harness behind your agents.</p>
          <div className={styles.inviteTags}>{highlights.map(({ Icon, label, tone }) => (
            <span key={label} data-tone={tone}><Icon aria-hidden="true" />{label}</span>
          ))}</div>
        </div>
        <Link href="/work-with-me" className="studio-pill studio-pill-primary">
          Work with me <InteractiveIcon name="external" size={17} />
        </Link>
      </div>
    </section>
  );
}
