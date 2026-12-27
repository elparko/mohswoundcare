import { useId } from 'react';

export function BrandMark({ className = 'brand-mark' }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" className={className}>
      <rect width="36" height="36" rx="9" fill="#1A5647" />
      <rect x="15" y="8" width="6" height="20" rx="2.5" fill="#F6F3EC" />
      <rect x="8" y="15" width="20" height="6" rx="2.5" fill="#F6F3EC" />
    </svg>
  );
}

export function MenuIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ChevronDownIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function AlertIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3 2.5 19.5A1 1 0 0 0 3.37 21h17.26a1 1 0 0 0 .87-1.5L12 3Z" />
      <path d="M12 9.5v4.5M12 17.5v.01" />
    </svg>
  );
}

export function PhoneIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function CheckIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="m8 12.2 2.8 2.8 5.4-5.8" />
    </svg>
  );
}

export function ClipboardIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="5" y="4" width="14" height="17" rx="2.5" />
      <path d="M9 4.5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
      <path d="M9 10h6M9 14h6M9 18h4" />
    </svg>
  );
}

export function ClockIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 7v5.2l3.5 2" />
    </svg>
  );
}

export function PrinterIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 9V4h10v5" />
      <rect x="4" y="9" width="16" height="8" rx="2" />
      <path d="M7 14h10v6H7z" fill="var(--bg-card, #ffffff)" />
      <circle cx="16.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PillIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  );
}

export function SunIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.3M12 19.2v2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
    </svg>
  );
}

export function DailyLifeIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M6 9.5V19.5h12V9.5" />
      <path d="M10 19.5v-5h4v5" />
    </svg>
  );
}

export function BookIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 21.5Z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5A2.5 2.5 0 0 1 20 21.5Z" />
    </svg>
  );
}

export function InfoIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v5.5M12 7.5v.01" />
    </svg>
  );
}

export function ArrowRightIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

/* Clean, calm clinical medical-handout diagrams of the 5 Mohs wound closure types */

function SkinBackdrop({ idPrefix }) {
  return (
    <>
      <defs>
        <radialGradient id={`${idPrefix}-skin`} cx="50%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#F9E9D7" />
          <stop offset="62%" stopColor="#EFD7BE" />
          <stop offset="100%" stopColor="#E5C7AA" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-contour`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#CEAA8A" stopOpacity="0" />
          <stop offset="25%" stopColor="#CEAA8A" stopOpacity="0.34" />
          <stop offset="75%" stopColor="#CEAA8A" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#CEAA8A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="280" height="140" fill={`url(#${idPrefix}-skin)`} />
      {/* Gentle skin contour lines that fade smoothly well before edges */}
      <path
        d="M28 24 C 92 18, 188 18, 252 24 M28 116 C 92 122, 188 122, 252 116"
        fill="none"
        stroke={`url(#${idPrefix}-contour)`}
        strokeWidth="1.05"
      />
    </>
  );
}

export function StitchesDiagram({ className = 'wound-diagram' }) {
  const uid = useId().replace(/:/g, '');
  const xs = [68, 104, 140, 176, 212];

  return (
    <svg viewBox="0 0 280 140" aria-hidden="true" className={className}>
      <SkinBackdrop idPrefix={`st-${uid}`} />

      {/* Subtle pink healing halo along incision */}
      <path
        d="M42 70 C 102 67, 178 67, 238 70"
        fill="none"
        stroke="#DCA79A"
        strokeWidth="14"
        strokeLinecap="round"
        strokeOpacity="0.48"
      />
      {/* Subtle wound eversion highlight */}
      <path
        d="M46 68 C 102 65.5, 178 65.5, 234 68"
        fill="none"
        stroke="#FFF7EE"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
      {/* Closed incision line */}
      <path
        d="M44 70 C 102 67.5, 178 67.5, 236 70"
        fill="none"
        stroke="#AC655B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Five interrupted surgical nylon sutures with side knots */}
      {xs.map((x, idx) => {
        const yOff = idx === 0 || idx === 4 ? 0.5 : -0.8;
        return (
          <g key={x}>
            {/* Entry & exit dimples */}
            <circle cx={x} cy={47 + yOff} r="3.4" fill="#D4A68B" fillOpacity="0.65" />
            <circle cx={x} cy={92 + yOff} r="3.4" fill="#D4A68B" fillOpacity="0.65" />
            <circle cx={x} cy={47 + yOff} r="1.5" fill="#7F4B43" />
            <circle cx={x} cy={92 + yOff} r="1.5" fill="#7F4B43" />

            {/* Soft shadow under thread */}
            <path
              d={`M ${x + 1.4} ${48 + yOff} Q ${x + 4} ${70 + yOff} ${x + 1.4} ${92 + yOff}`}
              fill="none"
              stroke="#6E4A36"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeOpacity="0.2"
            />
            {/* Main blue nylon suture arch */}
            <path
              d={`M ${x} ${47 + yOff} Q ${x + 2} ${69 + yOff} ${x} ${92 + yOff}`}
              fill="none"
              stroke="#1A4568"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Specular highlight along monofilament */}
            <path
              d={`M ${x - 0.5} ${50 + yOff} Q ${x + 1.2} ${69 + yOff} ${x - 0.5} ${88 + yOff}`}
              fill="none"
              stroke="#5A8DB5"
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeOpacity="0.8"
            />

            {/* Surgical knot tucked neatly to upper side with short cut tails */}
            <path
              d={`M ${x - 1} ${46 + yOff} l -6.5 -6.5 M ${x + 1} ${46 + yOff} l 5.5 -7`}
              fill="none"
              stroke="#1A4568"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <ellipse cx={x} cy={47 + yOff} rx="3.4" ry="2.6" fill="#13334E" />
            <ellipse cx={x - 0.6} cy={46.3 + yOff} rx="1.4" ry="0.9" fill="#5A8DB5" fillOpacity="0.7" />
          </g>
        );
      })}
    </svg>
  );
}

export function TapeStripsDiagram({ className = 'wound-diagram' }) {
  const uid = useId().replace(/:/g, '');
  const strips = [
    { x: 56, rot: -1.5, curl: false },
    { x: 102, rot: 0.6, curl: false },
    { x: 148, rot: -0.5, curl: false },
    { x: 194, rot: 1.4, curl: true },
  ];

  return (
    <svg viewBox="0 0 280 140" aria-hidden="true" className={className}>
      <SkinBackdrop idPrefix={`ts-${uid}`} />
      <defs>
        <linearGradient id={`ts-strip-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F5F0E4" />
          <stop offset="22%" stopColor="#FFFDF9" />
          <stop offset="78%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#EFE8DA" />
        </linearGradient>
      </defs>

      {/* Soft pink closed incision faintly visible under the strips */}
      <path
        d="M36 70 C 98 68, 182 68, 244 70"
        fill="none"
        stroke="#DDA99B"
        strokeWidth="12"
        strokeLinecap="round"
        strokeOpacity="0.42"
      />
      <path
        d="M38 70 C 98 68.2, 182 68.2, 242 70"
        fill="none"
        stroke="#BC796F"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeOpacity="0.78"
      />

      {/* Four reinforced white paper Steri-Strips */}
      {strips.map(({ x, rot, curl }) => (
        <g key={x} transform={`rotate(${rot} ${x + 15} 70)`}>
          {/* Cast shadow */}
          <rect x={x + 2} y="25" width="30" height="92" rx="3.5" fill="#7D5D43" fillOpacity="0.16" />
          {/* Strip body (slightly translucent over the incision) */}
          <rect
            x={x}
            y="23"
            width="30"
            height="92"
            rx="3.5"
            fill={`url(#ts-strip-${uid})`}
            fillOpacity="0.93"
            stroke="#CFC4B2"
            strokeWidth="1.2"
          />
          {/* Faint incision showing subtly through thin paper tape */}
          <path
            d={`M ${x + 1} 70 H ${x + 29}`}
            stroke="#C78A7F"
            strokeWidth="2"
            strokeOpacity="0.22"
          />
          {/* Fine lengthwise reinforcing fibers characteristic of Steri-Strips */}
          {[6, 11, 15, 19, 24].map((fx) => (
            <line
              key={fx}
              x1={x + fx}
              y1="26"
              x2={x + fx}
              y2="112"
              stroke="#D8CFBE"
              strokeWidth="0.75"
              strokeOpacity="0.65"
            />
          ))}
          {/* Subtle lifted corner hint on rightmost strip */}
          {curl && (
            <path
              d={`M ${x + 22} 115 L ${x + 30} 107 L ${x + 30} 113 Q ${x + 30} 115 ${x + 28} 115 Z`}
              fill="#E5DCCB"
              stroke="#C5B9A4"
              strokeWidth="0.8"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export function StaplesDiagram({ className = 'wound-diagram' }) {
  const uid = useId().replace(/:/g, '');
  const xs = [66, 103, 140, 177, 214];

  return (
    <svg viewBox="0 0 280 140" aria-hidden="true" className={className}>
      <SkinBackdrop idPrefix={`sp-${uid}`} />
      <defs>
        <linearGradient id={`sp-metal-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#657680" />
          <stop offset="32%" stopColor="#D9E3E8" />
          <stop offset="52%" stopColor="#F5F9FB" />
          <stop offset="76%" stopColor="#8999A3" />
          <stop offset="100%" stopColor="#46545D" />
        </linearGradient>
      </defs>

      {/* Soft pink healing zone along closed edges */}
      <path
        d="M40 70 C 100 68, 180 68, 240 70"
        fill="none"
        stroke="#DCA89B"
        strokeWidth="13"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <path
        d="M42 70 C 100 68.4, 180 68.4, 238 70"
        fill="none"
        stroke="#AD685E"
        strokeWidth="2.3"
        strokeLinecap="round"
      />

      {/* Five metallic stainless-steel surgical staples */}
      {xs.map((x) => (
        <g key={x}>
          {/* Skin entry dimples */}
          <circle cx={x} cy="45" r="3.4" fill="#CFA186" fillOpacity="0.7" />
          <circle cx={x} cy="95" r="3.4" fill="#CFA186" fillOpacity="0.7" />
          <circle cx={x} cy="45" r="1.6" fill="#6E453D" />
          <circle cx={x} cy="95" r="1.6" fill="#6E453D" />

          {/* Cast shadow from raised metal bridge */}
          <rect x={x + 1.5} y="46" width="5.2" height="49" rx="2.5" fill="#5D4231" fillOpacity="0.22" />

          {/* Metal staple crossbar & bent entry shoulders */}
          <rect
            x={x - 2.6}
            y="44"
            width="5.2"
            height="52"
            rx="2.4"
            fill={`url(#sp-metal-${uid})`}
            stroke="#4B5B64"
            strokeWidth="0.9"
          />
          {/* Crisp top bevel glint */}
          <line
            x1={x - 0.6}
            y1="47.5"
            x2={x - 0.6}
            y2="92.5"
            stroke="#FFFFFF"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          {/* Slight end-cap dark crimp marks */}
          <line x1={x - 2} y1="47" x2={x + 2} y2="47" stroke="#53636D" strokeWidth="1" />
          <line x1={x - 2} y1="93" x2={x + 2} y2="93" stroke="#53636D" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

export function SkinGraftDiagram({ className = 'wound-diagram' }) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 280 140" aria-hidden="true" className={className}>
      <SkinBackdrop idPrefix={`sg-${uid}`} />
      <defs>
        <radialGradient id={`sg-bolster-${uid}`} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F5EFE3" />
          <stop offset="100%" stopColor="#DFD4C0" />
        </radialGradient>
        <radialGradient id={`sg-rim-${uid}`} cx="50%" cy="50%" r="55%">
          <stop offset="72%" stopColor="#E6B8A8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#C98A7A" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      {/* Graft perimeter bed & gentle skin edge */}
      <ellipse cx="140" cy="70" rx="64" ry="42" fill={`url(#sg-rim-${uid})`} />
      {/* Soft bolster shadow */}
      <ellipse cx="143" cy="74" rx="53" ry="34" fill="#6F4F3A" fillOpacity="0.2" />

      {/* Padded white/cream gauze bolster cushion */}
      <ellipse
        cx="140"
        cy="70"
        rx="52"
        ry="33"
        fill={`url(#sg-bolster-${uid})`}
        stroke="#BEB19B"
        strokeWidth="1.4"
      />
      {/* Subtle gauze quilting/fold texture */}
      <ellipse
        cx="140"
        cy="70"
        rx="38"
        ry="22"
        fill="none"
        stroke="#D8CEBC"
        strokeWidth="1.1"
        strokeDasharray="4 4"
      />
      <path
        d="M112 58 Q 140 52 168 58 M112 82 Q 140 88 168 82"
        fill="none"
        stroke="#E4DBCA"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Tie-over surgical sutures arching across the padded bolster */}
      <g fill="none" stroke="#1A4568" strokeLinecap="round">
        {/* Horizontal tie-over */}
        <path d="M77 70 Q 140 56 203 70" strokeWidth="2.1" />
        {/* Vertical tie-over */}
        <path d="M140 27 Q 146 70 140 113" strokeWidth="2.1" />
        {/* Diagonal tie-overs */}
        <path d="M96 40 Q 140 64 184 100" strokeWidth="1.9" />
        <path d="M184 40 Q 140 64 96 100" strokeWidth="1.9" />
      </g>

      {/* Center tie-over knot holding bolster snug */}
      <ellipse cx="140" cy="67" rx="5.5" ry="4" fill="#13334E" />
      <path d="M136 65 l -6 -4 M144 65 l 7 -3" stroke="#1A4568" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="139" cy="66" rx="2" ry="1.1" fill="#5A8DB5" fillOpacity="0.7" />

      {/* Perimeter anchor suture points around the graft edge */}
      {[
        [77, 70],
        [203, 70],
        [140, 27],
        [140, 113],
        [96, 40],
        [184, 40],
        [96, 100],
        [184, 100],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="3.2" fill="#CFA186" fillOpacity="0.6" />
          <circle cx={cx} cy={cy} r="2.2" fill="#1A4568" />
        </g>
      ))}
    </svg>
  );
}

export function OpenWoundDiagram({ className = 'wound-diagram' }) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 280 140" aria-hidden="true" className={className}>
      <SkinBackdrop idPrefix={`ow-${uid}`} />
      <defs>
        <radialGradient id={`ow-rim-${uid}`} cx="50%" cy="50%" r="54%">
          <stop offset="55%" stopColor="#E6B9A8" />
          <stop offset="86%" stopColor="#F1D4C0" />
          <stop offset="100%" stopColor="#EED6BD" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`ow-bed-${uid}`} cx="44%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#E29E93" />
          <stop offset="68%" stopColor="#CF8176" />
          <stop offset="100%" stopColor="#B86B62" />
        </radialGradient>
        <linearGradient id={`ow-sheen-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
          <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Soft pink healing outer margin */}
      <ellipse cx="140" cy="70" rx="56" ry="44" fill={`url(#ow-rim-${uid})`} />

      {/* Gently beveled new-skin border migrating inward */}
      <ellipse cx="140" cy="70" rx="44" ry="34" fill="#EAC3B2" stroke="#D19A88" strokeWidth="1.5" />

      {/* Concave healthy granulation wound bed (calm, non-graphic) */}
      <ellipse cx="140" cy="71" rx="34" ry="25" fill={`url(#ow-bed-${uid})`} stroke="#B76E64" strokeWidth="1.2" />

      {/* Subtle pebbled granulation tissue domes */}
      <g fill="#E6A69B" fillOpacity="0.55">
        <circle cx="126" cy="64" r="5" />
        <circle cx="141" cy="60" r="5.5" />
        <circle cx="155" cy="65" r="4.8" />
        <circle cx="131" cy="77" r="5.2" />
        <circle cx="147" cy="78" r="5.4" />
        <circle cx="139" cy="71" r="4.5" />
      </g>

      {/* Soft translucent moist petroleum-jelly sheen */}
      <ellipse cx="132" cy="62" rx="18" ry="11" transform="rotate(-14 132 62)" fill={`url(#ow-sheen-${uid})`} />
    </svg>
  );
}

export const WOUND_DIAGRAMS = {
  '/stitches': StitchesDiagram,
  '/tape-strips': TapeStripsDiagram,
  '/staples': StaplesDiagram,
  '/skin-graft': SkinGraftDiagram,
  '/open-wound': OpenWoundDiagram,
};
