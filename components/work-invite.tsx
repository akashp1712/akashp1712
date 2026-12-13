import Link from "next/link";
import InteractiveIcon from "./interactive-icon";
import styles from "./work-with-me.module.css";

export default function WorkInvite() {
  return (
    <section className={"home-col " + styles.homeInvite} aria-labelledby="work-invite-heading">
      <div className={styles.inviteInner}>
        <div className={styles.inviteCopy}>
          <h2 id="work-invite-heading">Work with me</h2>
          <p>Independent AI engineering for select paid projects — voice, agent runtimes, context optimization and tools.</p>
        </div>
        <Link href="/work-with-me" className="studio-pill">
          Engagement details <InteractiveIcon name="external" size={16} />
        </Link>
      </div>
    </section>
  );
}
