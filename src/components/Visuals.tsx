export function BrandMark() {
  return (
    <svg
      width="33"
      height="37"
      viewBox="0 0 33 37"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 4h11c8 0 12 8 5 13 12 4 9 16-2 16H3V4Z"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="M10 10h5c5 0 6 5 1 7h-6v10h8c5 0 6-6 0-7"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path d="M26 3v7M22.5 6.5h7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
export function HeroVisual() {
  return (
    <div
      className="hero-visual"
      role="img"
      aria-label="An illustrated field notebook connects the English word repair with Kazakh жөндеу and Russian ремонт, inviting cultural interpretation."
    >
      <svg
        className="orbital"
        viewBox="0 0 440 340"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="225"
          cy="160"
          r="128"
          stroke="#87a9a1"
          strokeOpacity=".28"
        />
        <ellipse
          cx="225"
          cy="160"
          rx="76"
          ry="128"
          stroke="#87a9a1"
          strokeOpacity=".28"
          transform="rotate(30 225 160)"
        />
        <path
          d="M55 160h340M225 30v260"
          stroke="#87a9a1"
          strokeOpacity=".2"
          strokeDasharray="3 7"
        />
        <path d="m50 80 45 8m265 155 34-25" stroke="#d7b77e" />
        <circle cx="350" cy="73" r="5" fill="#d7b77e" />
        <circle cx="95" cy="240" r="4" fill="#80a8a0" />
      </svg>
      <div className="word-note note-back">
        <span className="note-label">ONE CONCEPT. MANY CONNECTIONS.</span>
        <span className="note-kazakh">жөндеу</span>
        <span className="note-russian">ремонт</span>
        <div className="note-lines" />
      </div>
      <div className="word-note note-front">
        <span className="note-label">A WORD IS JUST THE BEGINNING</span>
        <span className="note-word">
          repair<span> /rɪˈpeə/</span>
        </span>
        <span className="stitch-drawing">╌╳╌╳╌╳╌╳╌</span>
        <span className="note-meaning">
          An object. A relationship.
          <br />A way of seeing.
        </span>
        <span className="note-footer">BEYOND THE DICTIONARY</span>
      </div>
      <div className="visual-stamp">
        language
        <br />
        <i>meets</i>
        <br />
        culture
      </div>
    </div>
  );
}
export function ModuleArt({ id }: { id: number }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 160 90" className="module-art" aria-hidden="true">
      <g {...common}>
        {id === 1 ? (
          <>
            <circle cx="80" cy="45" r="15" />
            <circle cx="35" cy="23" r="8" />
            <circle cx="125" cy="23" r="8" />
            <circle cx="35" cy="68" r="8" />
            <circle cx="125" cy="68" r="8" />
            <path d="m43 27 24 12m26 0 24-12M43 64l24-12m26 0 24 12M78 39v12m-6-6h12" />
          </>
        ) : id === 2 ? (
          <>
            <path d="M49 12h62v68H49zM59 26h42M59 33h31M61 63c-7-16 8-22 15-12 2-16 23-16 22 0-1 8-9 13-18 14-8 1-14 0-19-2Z" />
            <path d="m78 50-3-12m3 7 8-6M61 73h40" />
          </>
        ) : id === 3 ? (
          <>
            <path d="M38 75V33l16-8 17 8v42m18 0V14h31v61M30 76h103M96 26h6m8 0h3M96 37h6m8 0h3M96 49h6m8 0h3M47 45h15m-15 9h15M52 75V64h8v11" />
            <circle cx="56" cy="17" r="7" />
          </>
        ) : id === 4 ? (
          <>
            <path d="M80 15c14 8 15 24 0 31-15-7-14-23 0-31ZM80 46C65 33 48 39 49 53c0 13 17 17 31 4m0-11c15-13 32-7 31 7 0 13-17 17-31 4M80 44v31" />
            <path d="m39 19 4 4m75 42 4 4m-9-51-3 4" />
          </>
        ) : id === 5 ? (
          <>
            <path d="M32 20h68v38H64L47 71V58H32V20Z" />
            <path d="M107 35h20v39h-13l-11 9V74H79V65M47 34h39M47 44h27" />
          </>
        ) : (
          <>
            <path d="M45 12h62v65H45V12ZM57 26h37M57 36h37M57 46h24M57 58h14m14 0h9M61 69h33" />
            <path d="m104 47 14 5-12 29-14 4 1-16 11-22Z" />
          </>
        )}
      </g>
    </svg>
  );
}
