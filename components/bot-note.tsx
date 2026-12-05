const sprite = [
  "   ##    ##   ",
  "    ######    ",
  "  ##########  ",
  " ############ ",
  " ###  ##  ### ",
  " ###  ##  ### ",
  " ############ ",
  "  ####  ####  ",
  "   ########   ",
  "   ##    ##   ",
];

function Bot({ variant }: { variant: number }) {
  return <svg className={`little-bot bot-${variant}`} viewBox="0 0 14 12" shapeRendering="crispEdges" aria-hidden="true">
    {sprite.flatMap((row, y) => Array.from(row).map((v, x) => v === "#" ? <rect key={x+"-"+y} x={x} y={y+1} width="1" height="1" fill="currentColor" /> : null))}
  </svg>;
}

export default function BotNote() {
  return <aside className="bot-note">
    <div className="bot-scene" aria-hidden="true"><Bot variant={1} /><span>♥</span><Bot variant={2} /></div>
    <div><h2>Falling in love with bots</h2><p>Grok got me thinking about the little bot on the other side of a conversation. What should it remember? When should it ask for help? Building the harness is how I get to work on those questions.</p></div>
  </aside>;
}
