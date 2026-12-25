import type { ReactNode } from "react";

const INK = "#141414", GOLD = "#f6ab0a", ORANGE = "#f5820b", PALE = "#fff3d6", SAND = "#e9c98a", WHITE = "#fff";

const art: Record<string, { ground: string; drawing: ReactNode }> = {
  // A parcel with a product search card
  "amazon-va": {
    ground: INK,
    drawing: (
      <>
        <circle cx="205" cy="150" r="118" fill={ORANGE} />
        <path d="M110 104 205 70l95 34v92l-95 36-95-36Z" fill={SAND} />
        <path d="M205 138v94l95-36v-92Z" fill="#c99a4b" />
        <path d="m110 104 95 34 95-34-95-34Z" fill="#f7dfb0" />
        <path d="m150 90 95 34v32l22-8v-32l-95-34Z" fill={GOLD} />
        <path d="M126 172v18M133 175v18M138 177v18M146 180v18M151 182v18M159 185v18" stroke={INK} strokeWidth="4" />
        <g transform="rotate(8 320 70)">
          <rect x="262" y="34" width="112" height="66" rx="8" fill={WHITE} />
          <circle cx="286" cy="60" r="11" fill="none" stroke={INK} strokeWidth="5" />
          <path d="m294 68 9 9" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <path d="M314 54h46M314 68h32" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <path d="M314 84h40" stroke={GOLD} strokeWidth="8" strokeLinecap="round" />
        </g>
      </>
    ),
  },
  // A megaphone beside an ad on a phone
  "digital-marketing": {
    ground: ORANGE,
    drawing: (
      <>
        <g transform="rotate(6 285 130)">
          <rect x="228" y="22" width="122" height="214" rx="16" fill={INK} />
          <rect x="237" y="34" width="104" height="190" rx="8" fill={WHITE} />
          <circle cx="253" cy="51" r="8" fill={GOLD} />
          <path d="M268 51h44" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <rect x="237" y="68" width="104" height="84" fill={GOLD} />
          <path d="M237 152v-22l32-30 26 24 18-16 28 26v18Z" fill={INK} />
          <path d="M250 172h70M250 187h48" stroke="#b9b6af" strokeWidth="6" strokeLinecap="round" />
          <rect x="248" y="199" width="82" height="16" rx="4" fill={ORANGE} />
        </g>
        <path d="m62 118 104-58v132L62 158Z" fill={WHITE} />
        <path d="m62 138 104 24v30L62 158Z" fill="#eadfca" />
        <rect x="40" y="114" width="28" height="48" rx="8" fill={INK} />
        <path d="m82 164 34 9 10 44H94Z" fill={INK} />
        <ellipse cx="166" cy="126" rx="15" ry="66" fill={INK} />
        <path d="m192 92 22-18M198 126h22M192 160l20 16" stroke={PALE} strokeWidth="8" strokeLinecap="round" />
      </>
    ),
  },
  // An invoice, a calculator and coins
  "quickbooks-online-bookkeeping": {
    ground: "#ffdf94",
    drawing: (
      <>
        <g transform="rotate(-5 160 130)">
          <path d="M84 26h144v196l-18-12-18 12-18-12-18 12-18-12-18 12-18-12-18 12Z" fill={WHITE} />
          <path d="M104 52h62" stroke={INK} strokeWidth="10" strokeLinecap="round" />
          <path d="M104 84h54M104 106h68M104 128h46" stroke="#b9b6af" strokeWidth="7" strokeLinecap="round" />
          <path d="M190 84h18M184 106h24M194 128h14" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <path d="M104 150h104" stroke={INK} strokeWidth="3" />
          <rect x="152" y="162" width="58" height="22" rx="4" fill={ORANGE} />
        </g>
        <rect x="236" y="66" width="106" height="152" rx="12" fill={INK} />
        <rect x="249" y="80" width="80" height="32" rx="5" fill={GOLD} />
        {[0, 1, 2].flatMap((row) => [0, 1, 2].map((col) => (
          <rect key={`${row}${col}`} x={249 + col * 29} y={125 + row * 28} width="22" height="19" rx="4" fill={row === 2 && col === 2 ? ORANGE : WHITE} />
        )))}
        <g stroke={INK} strokeWidth="3" fill={GOLD}>
          <ellipse cx="66" cy="214" rx="32" ry="11" /><ellipse cx="66" cy="202" rx="32" ry="11" /><ellipse cx="66" cy="190" rx="32" ry="11" />
        </g>
      </>
    ),
  },
  // A spreadsheet on a laptop
  "data-entry-va": {
    ground: GOLD,
    drawing: (
      <>
        <rect x="84" y="30" width="232" height="158" rx="12" fill={INK} />
        <rect x="95" y="41" width="210" height="136" fill={WHITE} />
        <rect x="95" y="41" width="210" height="24" fill={ORANGE} />
        <rect x="95" y="65" width="34" height="112" fill={PALE} />
        <path d="M95 93h210M95 121h210M95 149h210M129 65v112M188 65v112M247 65v112" stroke="#cfcac0" strokeWidth="2.5" />
        <path d="M140 79h34M140 107h26M140 135h36M140 163h22M199 79h28M199 135h34M199 163h26M258 79h24M258 107h32M258 163h30" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <rect x="188" y="93" width="59" height="28" fill={PALE} stroke={ORANGE} strokeWidth="5" />
        <path d="m236 110 0 36 9-8 7 15 9-4-7-15h13Z" fill={INK} stroke={WHITE} strokeWidth="3" strokeLinejoin="round" />
        <path d="M54 188h292l18 24a8 8 0 0 1-7 12H43a8 8 0 0 1-7-12Z" fill={WHITE} />
        <path d="M168 188h64l-6 12h-52Z" fill="#cfcac0" />
      </>
    ),
  },
  // A freelancer profile with a client chat
  "upwork-freelancing": {
    ground: INK,
    drawing: (
      <>
        <path d="M0 240V150L400 60v180Z" fill={GOLD} />
        <g transform="rotate(-4 150 130)">
          <rect x="62" y="34" width="172" height="184" rx="12" fill={WHITE} />
          <path d="M62 46a12 12 0 0 1 12-12h148a12 12 0 0 1 12 12v34H62Z" fill={ORANGE} />
          <circle cx="112" cy="84" r="31" fill={WHITE} />
          <circle cx="112" cy="84" r="26" fill={PALE} />
          <circle cx="112" cy="77" r="10" fill={INK} />
          <path d="M93 102a19 17 0 0 1 38 0 26 26 0 0 1-38 0Z" fill={INK} />
          <path d="M84 134h84" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <path d="M84 155h122M84 171h94" stroke="#b9b6af" strokeWidth="6" strokeLinecap="round" />
          <path d="M92 196h16M126 196h28M172 196h20" stroke={GOLD} strokeWidth="14" strokeLinecap="round" />
        </g>
        <path d="M232 64h118a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12h-88l-22 20v-20h-8a12 12 0 0 1-12-12V76a12 12 0 0 1 12-12Z" fill={WHITE} stroke={INK} strokeWidth="5" />
        <path d="M240 88h98M240 107h64" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M262 162h88a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12h-4v16l-18-16h-66a12 12 0 0 1-12-12v-24a12 12 0 0 1 12-12Z" fill={INK} />
        <path d="m288 186 11 11 22-22" stroke={GOLD} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </>
    ),
  },
};

const fallback = {
  ground: ORANGE,
  drawing: <><path d="m200 24 96 96-96 96-96-96Z" fill={GOLD} /><path d="m200 68 52 52-52 52-52-52Z" fill={INK} /></>,
};

export function CourseArt({ slug }: { slug: string }) {
  const { ground, drawing } = art[slug] ?? fallback;
  return (
    <svg className="course-art" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" style={{ background: ground }} aria-hidden="true">
      {drawing}
    </svg>
  );
}
