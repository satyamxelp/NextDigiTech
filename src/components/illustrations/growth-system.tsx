/** How the services connect, drawn as a loop. */
export function GrowthSystem() {
  const nodes = [
    { x: 240, y: 46, title: "Attract", note: "SEO · Ads · Social" },
    { x: 396, y: 200, title: "Convert", note: "Websites · Landing pages" },
    { x: 240, y: 354, title: "Follow up", note: "WhatsApp · CRM" },
    { x: 84, y: 200, title: "Improve", note: "Reporting · Testing" },
  ];
  return (
    <svg viewBox="0 0 480 400" role="img" aria-label="A growth loop: attract, convert, follow up, improve" className="h-auto w-full">
      <circle cx="240" cy="200" r="154" fill="none" stroke="#a855f7" strokeOpacity="0.45" strokeDasharray="3 7" />
      {/* Sits under the cards, so it passes behind each stage on its way round. */}
      <g className="live-orbit" style={{ transformOrigin: "240px 200px" }}>
        <circle cx="349" cy="91" r="6" fill="var(--color-brand-400)" />
        <circle cx="349" cy="91" r="13" fill="#a855f7" fillOpacity="0.25" />
      </g>
      <circle cx="240" cy="200" r="72" fill="#7e22ce" fillOpacity="0.12" stroke="#a855f7" strokeOpacity="0.35" />
      <text x="240" y="196" textAnchor="middle" fill="var(--color-white)" fontSize="17" fontWeight="600">Your</text>
      <text x="240" y="218" textAnchor="middle" fill="var(--color-white)" fontSize="17" fontWeight="600">growth</text>
      {nodes.map((node) => (
        <g key={node.title}>
          <rect x={node.x - 76} y={node.y - 30} width="152" height="60" rx="16" fill="var(--color-ink-900)" stroke="rgb(11 31 25 / 0.14)" />
          <text x={node.x} y={node.y - 4} textAnchor="middle" fill="var(--color-white)" fontSize="14" fontWeight="600">{node.title}</text>
          <text x={node.x} y={node.y + 15} textAnchor="middle" fill="#94a3b8" fontSize="11">{node.note}</text>
        </g>
      ))}
    </svg>
  );
}
