import Image from "next/image";

function Bot({ variant }: { variant: number }) {
  return <Image src="/little-bot.webp" width={44} height={44} alt="" className={`little-bot bot-${variant}`} />;
}

export default function BotNote() {
  return <aside className="bot-note">
    <div className="bot-scene" aria-hidden="true"><Bot variant={1} /><span>♥</span><Bot variant={2} /></div>
    <div><h2>Falling in love with bots</h2><p>Grok got me thinking about the little bot on the other side of a conversation. What should it remember? When should it ask for help? Building the harness is how I get to work on those questions.</p></div>
  </aside>;
}
