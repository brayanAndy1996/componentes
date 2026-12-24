/* Dibujos para las pantallas de ejemplo. Toman los colores del estilo activo. */

function Nadador({ x, y, espejo }: { x: number; y: number; espejo?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})${espejo ? " scale(-1 1)" : ""}`}>
      <path d="M-26 150c10 26-8 44 4 74M22 146c-10 28 10 42-2 78" fill="none" stroke="var(--sobre-primario)" strokeWidth="7" strokeLinecap="round" opacity=".35" />
      <path d="M-13 92c-3 30-4 48-9 74M11 92c5 28 4 50 9 70" fill="none" stroke="#c98a63" strokeWidth="17" strokeLinecap="round" />
      <path d="M32 26c12 24 16 44 10 72" fill="none" stroke="#c98a63" strokeWidth="14" strokeLinecap="round" />
      <path d="M-30 26c-12-28-10-56 4-92" fill="none" stroke="#c98a63" strokeWidth="14" strokeLinecap="round" />
      <path d="M-36 20c14-12 58-12 72 0l-10 62c-2 18-50 18-52 0Z" fill="#c98a63" />
      <path d="M-25 48c16 7 34 7 50 0l-4 38c-6 16-36 16-42 0Z" fill="var(--acento)" />
      <ellipse cx="1" cy="-6" rx="21" ry="25" fill="var(--acento)" />
      <path d="M-15-20c10-9 22-9 32 0" fill="none" stroke="var(--sobre-acento)" strokeWidth="4" strokeLinecap="round" opacity=".55" />
      <path d="M-48-72c8-14 28-20 44-12M-58-54c-6-14-2-30 8-38" fill="none" stroke="var(--sobre-primario)" strokeWidth="6" strokeLinecap="round" opacity=".7" />
    </g>
  );
}

export function Piscina({ className }: { className?: string }) {
  const carriles = [-60, 140, 340, 540, 740];
  return (
    <svg viewBox="0 0 680 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="680" height="900" fill="var(--primario)" />
      {carriles.map((x) => (
        <path key={x} d={`M${x + 100} -20V760M${x + 72} 760h56`} stroke="black" strokeWidth="20" opacity=".16" fill="none" />
      ))}
      {[40, 120, 215, 300, 390, 470, 560, 650, 735].map((y, i) => (
        <path key={y} d={`M${-90 + (i % 3) * 46} ${y}q28-15 56 0t56 0 56 0M${190 + (i % 4) * 38} ${y + 24}q26-14 52 0t52 0M${430 + (i % 3) * 52} ${y - 8}q28-15 56 0t56 0 56 0`} fill="none" stroke="var(--sobre-primario)" strokeWidth="5" strokeLinecap="round" opacity=".2" />
      ))}
      <Nadador x={242} y={250} />
      <Nadador x={440} y={520} espejo />
      {carriles.slice(1).map((x) => (
        <g key={x}>
          <path d={`M${x} -20V800`} stroke="var(--sobre-primario)" strokeWidth="3" opacity=".5" />
          {Array.from({ length: 27 }, (_, i) => (
            <rect key={i} x={x - 9} y={i * 30 - 10} width="18" height="22" rx="8" fill={i % 6 < 3 ? "var(--acento)" : "var(--superficie)"} />
          ))}
        </g>
      ))}
      <rect y="800" width="680" height="100" fill="var(--superficie-2)" />
      <path d="M0 800h680" stroke="var(--superficie)" strokeWidth="14" />
      {carriles.map((x) => <rect key={x} x={x + 62} y="826" width="76" height="60" rx="10" fill="var(--superficie)" />)}
    </svg>
  );
}

function Albahaca({ x, y, giro }: { x: number; y: number; giro: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`}>
      <path d="M0-34c26 12 26 50 0 68-26-18-26-56 0-68Z" fill="var(--acento)" />
      <path d="M0-24V28M0-6l10-8M0 8l-11-8" stroke="var(--sobre-acento)" strokeWidth="2.5" strokeLinecap="round" opacity=".5" fill="none" />
    </g>
  );
}

export function Mesa({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 680 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <pattern id="mantel" width="120" height="120" patternUnits="userSpaceOnUse">
          <path d="M0 0h60v120H0ZM60 0h60v60H60Z" fill="var(--sobre-primario)" opacity=".16" />
          <path d="M0 0h60v60H0Z" fill="var(--sobre-primario)" opacity=".2" />
        </pattern>
      </defs>
      <rect width="680" height="900" fill="var(--primario)" />
      <rect width="680" height="900" fill="url(#mantel)" />
      <circle cx="352" cy="466" r="262" fill="black" opacity=".16" />
      <circle cx="340" cy="450" r="260" fill="var(--superficie)" />
      <circle cx="340" cy="450" r="222" fill="none" stroke="var(--texto)" strokeWidth="3" opacity=".16" />
      <circle cx="340" cy="450" r="200" fill="#d98b3a" />
      <circle cx="340" cy="450" r="174" fill="#f6c453" />
      <path d="M340 276v348M189 363l302 174M189 537l302-174" stroke="#d98b3a" strokeWidth="5" opacity=".75" />
      {[[280, 345], [402, 352], [452, 446], [388, 552], [270, 548], [228, 440], [340, 446]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="31" fill="#c4371d" />
          <circle cx={x} cy={y} r="22" fill="#dc5531" />
          <path d={`M${x - 9} ${y - 7}h.1M${x + 8} ${y - 9}h.1M${x + 2} ${y + 9}h.1`} stroke="#f9d98a" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
      <Albahaca x={338} y={372} giro={24} />
      <Albahaca x={312} y={500} giro={-58} />
      <Albahaca x={428} y={500} giro={118} />
      <g fill="var(--superficie)">
        <path d="M26 250c0-6 9-6 9 0v74h9v-74c0-6 9-6 9 0v74h9v-74c0-6 9-6 9 0v86c0 22-9 30-15 34l5 250c0 16-25 16-25 0l5-250c-6-4-15-12-15-34Z" />
        <path d="M628 250c26 26 32 90 26 170l-14 6 4 194c0 16-24 16-24 0V262c0-10 4-16 8-12Z" />
      </g>
      <g>
        <circle cx="558" cy="138" r="86" fill="black" opacity=".16" />
        <circle cx="550" cy="126" r="86" fill="var(--superficie)" />
        <circle cx="550" cy="126" r="70" fill="var(--acento)" />
        <path d="M506 96a58 58 0 0 1 48-26" fill="none" stroke="var(--superficie)" strokeWidth="9" strokeLinecap="round" opacity=".75" />
      </g>
      <g transform="translate(70 780) rotate(-14)">
        <rect x="-10" y="-20" width="230" height="170" rx="8" fill="var(--superficie-2)" />
        <path d="M8 0h194v132H8Z" fill="none" stroke="var(--texto)" strokeWidth="3" strokeDasharray="10 9" opacity=".4" />
      </g>
    </svg>
  );
}

function Frasco({ x, y, alto = 120, color, tapa }: { x: number; y: number; alto?: number; color: string; tapa: string }) {
  return (
    <g transform={`translate(${x} ${y - alto})`}>
      <rect x="14" y="0" width="52" height="26" rx="6" fill={tapa} />
      <path d={`M4 44q0-20 18-20h36q18 0 18 20v${alto - 52}q0 8-8 8H12q-8 0-8-8Z`} fill={color} />
      <path d={`M60 26q14 2 14 20v${alto - 52}q0 6-6 6h-10Z`} fill="black" opacity=".12" />
      <rect x="4" y={alto * 0.48} width="72" height={alto * 0.3} fill="var(--superficie)" />
      <path d={`M16 ${alto * 0.57}h34M16 ${alto * 0.67}h22`} stroke="var(--texto)" strokeWidth="5" strokeLinecap="round" opacity=".5" />
    </g>
  );
}

function Cajita({ x, y, ancho = 110, alto = 70, color }: { x: number; y: number; ancho?: number; alto?: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y - alto})`}>
      <rect width={ancho} height={alto} rx="5" fill={color} />
      <rect width={ancho} height={alto * 0.3} rx="5" fill="var(--superficie)" />
      <rect x={ancho - 16} width="16" height={alto} rx="5" fill="black" opacity=".12" />
      <path d={`M${ancho * 0.42} ${alto * 0.65}h${ancho * 0.24}M${ancho * 0.54} ${alto * 0.65 - ancho * 0.12}v${ancho * 0.24}`} stroke="var(--superficie)" strokeWidth="9" />
    </g>
  );
}

export function Estante({ className }: { className?: string }) {
  const tabla = (y: number) => (
    <g key={y}>
      <rect y={y} width="680" height="20" fill="var(--superficie)" />
      <rect y={y + 20} width="680" height="16" fill="black" opacity=".16" />
    </g>
  );
  const claro = "color-mix(in oklab, var(--primario) 45%, var(--superficie))";
  return (
    <svg viewBox="0 0 680 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="680" height="900" fill="var(--primario)" />
      <circle cx="340" cy="146" r="92" fill="var(--superficie)" />
      <path d="M340 92v108M286 146h108" stroke="var(--primario)" strokeWidth="38" />
      {[430, 640, 850].map(tabla)}
      <Frasco x={40} y={430} alto={128} color="var(--acento)" tapa="var(--superficie)" />
      <Frasco x={134} y={430} alto={104} color={claro} tapa="var(--superficie-2)" />
      <Cajita x={244} y={430} ancho={132} alto={62} color="var(--acento)" />
      <Cajita x={254} y={368} ancho={112} alto={54} color={claro} />
      <Frasco x={420} y={430} alto={142} color="var(--superficie-2)" tapa="var(--acento)" />
      <Frasco x={514} y={430} alto={142} color="var(--superficie-2)" tapa="var(--acento)" />
      <Frasco x={608} y={430} alto={142} color="var(--superficie-2)" tapa="var(--acento)" />
      <Cajita x={24} y={640} ancho={96} alto={118} color={claro} />
      <Cajita x={128} y={640} ancho={96} alto={118} color={claro} />
      <g transform="translate(262 508)">
        <path d="M30 0h100v26H30Z" fill="var(--acento)" />
        <path d="M22 26h116l22 106H0Z" fill="var(--superficie)" opacity=".9" />
        <path d="M11 82h138l11 50H0Z" fill="var(--acento)" />
      </g>
      <Frasco x={462} y={640} alto={118} color="var(--acento)" tapa="var(--superficie)" />
      <Cajita x={558} y={640} ancho={150} alto={84} color="var(--superficie-2)" />
      <Frasco x={30} y={850} alto={150} color="var(--superficie-2)" tapa="var(--acento)" />
      <Frasco x={124} y={850} alto={126} color="var(--acento)" tapa="var(--superficie)" />
      <Frasco x={218} y={850} alto={126} color="var(--acento)" tapa="var(--superficie)" />
      <Cajita x={330} y={850} ancho={150} alto={70} color={claro} />
      <Cajita x={344} y={780} ancho={122} alto={60} color="var(--superficie-2)" />
      <Cajita x={510} y={850} ancho={104} alto={128} color="var(--acento)" />
    </svg>
  );
}
