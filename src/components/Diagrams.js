import { useId } from 'react';

/* Clean, calm patient-handout clinical diagrams.
   Text labels live in real HTML captions so they scale with the reader's chosen text size. */

export function BleedingPressureDiagram() {
  const uid = useId().replace(/:/g, '');
  return (
    <figure className="diagram-card" aria-label="Key actions to stop wound bleeding">
      <div className="diagram-header">
        <span className="diagram-title">How to apply steady pressure</span>
        <span className="diagram-subtitle">Key actions while pressing</span>
      </div>
      <div className="diagram-grid cols-3">
        {/* Panel 1: Layer gauze on top & press firmly */}
        <div className="diagram-panel">
          <div className="diagram-plate">
            <svg viewBox="0 0 200 120" aria-hidden="true">
              <defs>
                <linearGradient id={`bp-skin-${uid}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5E1CC" />
                  <stop offset="100%" stopColor="#E4C4A4" />
                </linearGradient>
                <linearGradient id={`bp-hand-${uid}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F1D6BC" />
                  <stop offset="100%" stopColor="#DFBC9B" />
                </linearGradient>
              </defs>
              {/* Curved skin contour */}
              <path
                d="M10 92 Q 100 76 190 92 L 190 120 L 10 120 Z"
                fill={`url(#bp-skin-${uid})`}
                stroke="#CFA987"
                strokeWidth="1.3"
              />
              {/* Original clinic bandage (left in place) */}
              <rect x="46" y="72" width="108" height="17" rx="5" fill="#F2ECE1" stroke="#C2B59F" strokeWidth="1.3" />
              {/* Small soak spot safely under the new gauze */}
              <ellipse cx="100" cy="80.5" rx="15" ry="4.5" fill="#C94A3E" fillOpacity="0.48" />
              {/* Fresh clean folded gauze stacked directly on top */}
              <rect x="56" y="53" width="88" height="18" rx="4.5" fill="#FFFDF9" stroke="#B3A792" strokeWidth="1.4" />
              <line x1="63" y1="62" x2="137" y2="62" stroke="#E5DDD0" strokeWidth="1.3" strokeDasharray="5 4" />
              {/* Calm stylized fingers/palm pressing firmly straight down */}
              <path
                d="M72 32 C 72 24, 128 24, 128 32 L 128 48 C 128 53, 122 55, 114 55 L 86 55 C 78 55, 72 53, 72 48 Z"
                fill={`url(#bp-hand-${uid})`}
                stroke="#BF9876"
                strokeWidth="1.3"
              />
              <path d="M88 34 V 53 M100 32 V 54 M112 34 V 53" stroke="#C8A280" strokeWidth="1.2" strokeLinecap="round" />
              {/* Firm downward pressure arrows */}
              <g stroke="#1A5647" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <path d="M40 24 V 48 M34.5 42.5 L40 48 L45.5 42.5" />
                <path d="M160 24 V 48 M154.5 42.5 L160 48 L165.5 42.5" />
              </g>
            </svg>
          </div>
          <p className="diagram-step-title">Press firmly on top</p>
          <p className="diagram-step-note">
            Layer fresh gauze on top if blood soaks through. Do not peel the old gauze off.
          </p>
        </div>

        {/* Panel 2: Hold 20 full minutes */}
        <div className="diagram-panel">
          <div className="diagram-plate">
            <svg viewBox="0 0 200 120" aria-hidden="true">
              <defs>
                <radialGradient id={`bp-face-${uid}`} cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F6F2EA" />
                </radialGradient>
              </defs>
              {/* Soft outer watch bezel */}
              <circle cx="100" cy="60" r="46" fill="#E8E1D3" stroke="#C5B9A4" strokeWidth="1.4" />
              <circle cx="100" cy="60" r="41" fill={`url(#bp-face-${uid})`} stroke="#D5CCB9" strokeWidth="1.2" />
              {/* 20-minute sector (12 to 4 o'clock = 120 degrees) */}
              <path d="M100 60 L100 24 A36 36 0 0 1 131.2 78 Z" fill="#1A5647" fillOpacity="0.16" />
              <path d="M100 24 A36 36 0 0 1 131.2 78" fill="none" stroke="#1A5647" strokeWidth="4" strokeLinecap="round" />
              {/* Hour ticks */}
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                const rad = ((deg - 90) * Math.PI) / 180;
                const major = deg % 90 === 0;
                const r1 = major ? 31 : 34.5;
                const r2 = 38;
                return (
                  <line
                    key={deg}
                    x1={100 + r1 * Math.cos(rad)}
                    y1={60 + r1 * Math.sin(rad)}
                    x2={100 + r2 * Math.cos(rad)}
                    y2={60 + r2 * Math.sin(rad)}
                    stroke={deg <= 120 ? '#1A5647' : '#9B9282'}
                    strokeWidth={major ? 2.2 : 1.3}
                    strokeLinecap="round"
                  />
                );
              })}
              {/* Clock hands */}
              <line x1="100" y1="60" x2="100" y2="31" stroke="#1B2420" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="100" y1="60" x2="123" y2="73" stroke="#1A5647" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="100" cy="60" r="4.2" fill="#1A5647" />
              <circle cx="100" cy="60" r="1.6" fill="#FFFFFF" />
            </svg>
          </div>
          <p className="diagram-step-title">Hold 20 full minutes</p>
          <p className="diagram-step-note">
            Keep pressing steadily by the clock. Do not lift the gauze early to peek.
          </p>
        </div>

        {/* Panel 3: Sit still & propped up comfortably */}
        <div className="diagram-panel">
          <div className="diagram-plate">
            <svg viewBox="0 0 200 120" aria-hidden="true">
              {/* Calm bed/mattress base & headboard */}
              <rect x="16" y="34" width="10" height="72" rx="4" fill="#D4C9B6" stroke="#B6A993" strokeWidth="1.2" />
              <rect x="16" y="92" width="166" height="14" rx="5" fill="#E6DED0" stroke="#C4B8A3" strokeWidth="1.2" />
              {/* Two angled supportive pillows */}
              <rect
                x="28"
                y="62"
                width="54"
                height="24"
                rx="11"
                transform="rotate(-38 55 74)"
                fill="#F4EFE6"
                stroke="#C2B6A1"
                strokeWidth="1.3"
              />
              <rect
                x="38"
                y="54"
                width="52"
                height="22"
                rx="10"
                transform="rotate(-48 64 65)"
                fill="#FFFDF9"
                stroke="#B9AC96"
                strokeWidth="1.3"
              />
              {/* Calm reclining silhouette propped upright on pillows */}
              <circle cx="77" cy="39" r="12.5" fill="#EACFB6" stroke="#C19B79" strokeWidth="1.3" />
              <path
                d="M72 52 C 80 51, 90 56, 102 68 L 136 86 C 142 89, 140 92, 132 92 L 66 92 C 62 84, 64 62, 72 52 Z"
                fill="#D4E5DE"
                stroke="#85AC9E"
                strokeWidth="1.3"
              />
              {/* Resting blanket over legs */}
              <path
                d="M104 75 Q 140 73 172 82 L 172 92 L 96 92 Z"
                fill="#E8EFEA"
                stroke="#9CB8AE"
                strokeWidth="1.2"
              />
              {/* Clear upward elevation arrow */}
              <g stroke="#1A5647" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <path d="M162 64 V 26 M155.5 32.5 L162 26 L168.5 32.5" />
              </g>
              <line x1="149" y1="70" x2="175" y2="70" stroke="#9AAFA7" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 3" />
            </svg>
          </div>
          <p className="diagram-step-title">Sit still &amp; keep raised</p>
          <p className="diagram-step-note">
            Rest upright or propped on two pillows. Keep an arm or leg raised above your heart.
          </p>
        </div>
      </div>
    </figure>
  );
}

function DailyWoundSurface({ variant, skinGradId }) {
  return (
    <>
      <path
        d="M10 82 Q 80 71 150 82 L 150 110 L 10 110 Z"
        fill={`url(#${skinGradId})`}
        stroke="#CFA987"
        strokeWidth="1.3"
      />
      {variant === 'open' && (
        <>
          <ellipse cx="80" cy="84" rx="26" ry="10" fill="#E8BEAF" />
          <ellipse cx="80" cy="84" rx="20" ry="7.5" fill="#CF8176" stroke="#B66B61" strokeWidth="1.1" />
        </>
      )}
      {variant === 'stitches' && (
        <>
          <path d="M46 82 Q 80 79.5 114 82" fill="none" stroke="#DFA89B" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.55" />
          <path d="M48 82 Q 80 79.8 112 82" fill="none" stroke="#AC655B" strokeWidth="2" strokeLinecap="round" />
          {[58, 72, 88, 102].map((x) => (
            <g key={x}>
              <path d={`M${x} 76.5 V86.5`} stroke="#1A4568" strokeWidth="2" strokeLinecap="round" />
              <circle cx={x} cy="76.5" r="1.6" fill="#13334E" />
            </g>
          ))}
        </>
      )}
      {variant === 'staples' && (
        <>
          <path d="M46 82 Q 80 79.5 114 82" fill="none" stroke="#DFA89B" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.55" />
          <path d="M48 82 Q 80 79.8 112 82" fill="none" stroke="#AC655B" strokeWidth="2" strokeLinecap="round" />
          {[58, 72, 88, 102].map((x) => (
            <rect
              key={x}
              x={x - 1.6}
              y="76"
              width="3.2"
              height="11.5"
              rx="1.2"
              fill="#C7D4DB"
              stroke="#556670"
              strokeWidth="0.9"
            />
          ))}
        </>
      )}
    </>
  );
}

export function DailyCareDiagram({ variant = 'stitches' }) {
  const uid = useId().replace(/:/g, '');
  const skinId = `dc-skin-${uid}`;

  return (
    <figure className="diagram-card" aria-label="Daily wound care routine at a glance">
      <div className="diagram-header">
        <span className="diagram-title">Daily routine at a glance</span>
        <span className="diagram-subtitle">Once a day after the first bandage</span>
      </div>
      <div className="diagram-grid cols-4">
        {/* Wash gently */}
        <div className="diagram-panel">
          <div className="diagram-plate">
            <svg viewBox="0 0 160 110" aria-hidden="true">
              <defs>
                <linearGradient id={skinId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F4DFC9" />
                  <stop offset="100%" stopColor="#E4C4A4" />
                </linearGradient>
                <linearGradient id={`dc-drop-${uid}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8CC4E0" />
                  <stop offset="100%" stopColor="#4C8EB4" />
                </linearGradient>
              </defs>
              <DailyWoundSurface variant={variant} skinGradId={skinId} />
              {/* Gentle water droplets with specular shine */}
              <g>
                <path d="M56 22 C 56 22 48 34 48 39 A 8 8 0 0 0 64 39 C 64 34 56 22 56 22 Z" fill={`url(#dc-drop-${uid})`} />
                <ellipse cx="53.5" cy="38" rx="1.6" ry="3" transform="rotate(-12 53.5 38)" fill="#FFFFFF" fillOpacity="0.65" />

                <path d="M84 14 C 84 14 77 25 77 29.5 A 7 7 0 0 0 91 29.5 C 91 25 84 14 84 14 Z" fill={`url(#dc-drop-${uid})`} />
                <ellipse cx="81.8" cy="28.5" rx="1.4" ry="2.6" transform="rotate(-12 81.8 28.5)" fill="#FFFFFF" fillOpacity="0.65" />

                <path d="M106 27 C 106 27 100 36 100 40 A 6 6 0 0 0 112 40 C 112 36 106 27 106 27 Z" fill={`url(#dc-drop-${uid})`} />
                <ellipse cx="104" cy="39" rx="1.2" ry="2.2" transform="rotate(-12 104 39)" fill="#FFFFFF" fillOpacity="0.65" />
              </g>
              {/* Delicate mild soap lather bubbles */}
              <g fill="#FFFFFF" fillOpacity="0.88" stroke="#85B8D2" strokeWidth="1.2">
                <circle cx="64" cy="57" r="6" />
                <circle cx="94" cy="55" r="7.5" />
                <circle cx="79" cy="63" r="4.8" />
                <circle cx="105" cy="62" r="3.6" />
              </g>
            </svg>
          </div>
          <p className="diagram-step-title">Wash gently</p>
          <p className="diagram-step-note">Mild soap &amp; water. Do not scrub.</p>
        </div>

        {/* Pat dry */}
        <div className="diagram-panel">
          <div className="diagram-plate">
            <svg viewBox="0 0 160 110" aria-hidden="true">
              <defs>
                <linearGradient id={`${skinId}-2`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F4DFC9" />
                  <stop offset="100%" stopColor="#E4C4A4" />
                </linearGradient>
              </defs>
              <DailyWoundSurface variant={variant} skinGradId={`${skinId}-2`} />
              {/* Clean folded soft woven gauze pad dabbing gently */}
              <rect x="46" y="34" width="68" height="33" rx="6" fill="#FFFDF9" stroke="#BEB39F" strokeWidth="1.4" />
              <g stroke="#E6DFCF" strokeWidth="1.1">
                <line x1="54" y1="44" x2="106" y2="44" />
                <line x1="54" y1="53" x2="106" y2="53" />
                <line x1="54" y1="60" x2="106" y2="60" />
              </g>
              {/* Gentle downward tap arrow */}
              <path
                d="M80 15 V 28 M75 23 L80 28 L85 23"
                fill="none"
                stroke="#1A5647"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <p className="diagram-step-title">Pat dry</p>
          <p className="diagram-step-note">Dab softly with clean gauze or towel.</p>
        </div>

        {/* Petroleum jelly */}
        <div className="diagram-panel">
          <div className="diagram-plate">
            <svg viewBox="0 0 160 110" aria-hidden="true">
              <defs>
                <linearGradient id={`${skinId}-3`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F4DFC9" />
                  <stop offset="100%" stopColor="#E4C4A4" />
                </linearGradient>
                <linearGradient id={`dc-jelly-${uid}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.86" />
                  <stop offset="55%" stopColor="#FBF3D7" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#ECD89D" stopOpacity="0.52" />
                </linearGradient>
              </defs>
              <DailyWoundSurface variant={variant} skinGradId={`${skinId}-3`} />
              {/* Glossy translucent ribbon of plain petroleum jelly */}
              <path
                d="M46 80 C 60 72, 100 72, 114 80 C 102 88, 58 88, 46 80 Z"
                fill={`url(#dc-jelly-${uid})`}
                stroke="#DEC885"
                strokeWidth="1.1"
              />
              {/* Soft specular sheen along ointment */}
              <path
                d="M58 77.5 Q 80 74.5 100 77.5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeOpacity="0.88"
              />
              {/* Slender realistic cotton-tipped applicator (Q-tip) */}
              <g transform="rotate(-30 88 54)">
                {/* Paper stick */}
                <line x1="94" y1="54" x2="152" y2="54" stroke="#E2DACB" strokeWidth="3.2" strokeLinecap="round" />
                <line x1="94" y1="53.2" x2="150" y2="53.2" stroke="#F8F5EE" strokeWidth="1" strokeLinecap="round" />
                {/* Soft tapered cotton tip */}
                <path
                  d="M74 54 C 74 49.5, 81 48, 89 49.5 C 94 50.5, 96 52.2, 96 54 C 96 55.8, 94 57.5, 89 58.5 C 81 60, 74 58.5, 74 54 Z"
                  fill="#FFFDF9"
                  stroke="#C4B8A3"
                  strokeWidth="1.2"
                />
                {/* Tiny glistening dab of jelly at tip */}
                <ellipse cx="77" cy="54" rx="4.2" ry="2.6" fill="#F8EBC1" fillOpacity="0.85" />
              </g>
            </svg>
          </div>
          <p className="diagram-step-title">Petroleum jelly</p>
          <p className="diagram-step-note">Coat with plain Vaseline using a clean swab.</p>
        </div>

        {/* Cover & tape */}
        <div className="diagram-panel">
          <div className="diagram-plate">
            <svg viewBox="0 0 160 110" aria-hidden="true">
              <defs>
                <radialGradient id={`dc-topskin-${uid}`} cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="#F5E1CC" />
                  <stop offset="100%" stopColor="#E6C7A9" />
                </radialGradient>
              </defs>
              <rect x="8" y="12" width="144" height="86" rx="12" fill={`url(#dc-topskin-${uid})`} stroke="#CFA987" strokeWidth="1.2" />
              {/* Soft drop shadow under non-stick pad */}
              <rect x="48" y="30" width="68" height="54" rx="5" fill="#6F4F3A" fillOpacity="0.14" />
              {/* Non-stick Telfa pad centered */}
              <rect x="46" y="28" width="68" height="54" rx="5" fill="#FFFDF9" stroke="#BEB39F" strokeWidth="1.4" />
              {/* Perforated non-stick film texture */}
              <g fill="#DCD3C1">
                {[58, 72, 86, 100].map((x) =>
                  [40, 55, 70].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.35" />),
                )}
              </g>
              {/* Two breathable translucent paper tape strips securing the edges */}
              <rect x="20" y="43" width="38" height="24" rx="2.5" fill="#FAF6EE" fillOpacity="0.92" stroke="#C5B9A4" strokeWidth="1.2" />
              <line x1="25" y1="50" x2="53" y2="50" stroke="#E5DEC9" strokeWidth="0.9" />
              <line x1="25" y1="60" x2="53" y2="60" stroke="#E5DEC9" strokeWidth="0.9" />

              <rect x="102" y="43" width="38" height="24" rx="2.5" fill="#FAF6EE" fillOpacity="0.92" stroke="#C5B9A4" strokeWidth="1.2" />
              <line x1="107" y1="50" x2="135" y2="50" stroke="#E5DEC9" strokeWidth="0.9" />
              <line x1="107" y1="60" x2="135" y2="60" stroke="#E5DEC9" strokeWidth="0.9" />
            </svg>
          </div>
          <p className="diagram-step-title">Cover &amp; tape</p>
          <p className="diagram-step-note">Non-stick pad held with paper tape.</p>
        </div>
      </div>
    </figure>
  );
}

export function OpenWoundStagesDiagram() {
  const uid = useId().replace(/:/g, '');
  return (
    <figure className="diagram-card" aria-label="Cross-section showing how an open wound fills in from the bottom up">
      <div className="diagram-header">
        <span className="diagram-title">How an open wound heals from the bottom up</span>
        <span className="diagram-subtitle">Side view of the skin</span>
      </div>
      <div className="diagram-grid cols-3">
        {/* Stage 1: Open & moist */}
        <div className="diagram-panel">
          <div className="diagram-plate">
            <svg viewBox="0 0 200 115" aria-hidden="true">
              <defs>
                <linearGradient id={`ow1-derm-${uid}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F2D2B6" />
                  <stop offset="72%" stopColor="#E4B898" />
                  <stop offset="100%" stopColor="#D7A484" />
                </linearGradient>
              </defs>
              {/* Dermis & deeper layer */}
              <path
                d="M10 54 H58 Q66 54 70 68 Q100 94 130 68 Q134 54 142 54 H190 V115 H10 Z"
                fill={`url(#ow1-derm-${uid})`}
              />
              {/* Subtle subcutaneous divider */}
              <line x1="10" y1="96" x2="190" y2="96" stroke="#CFA082" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.6" />
              {/* Top epidermis layer */}
              <path
                d="M10 42 H58 Q64 42 66 54 H10 Z M190 42 H142 Q136 42 134 54 H190 Z"
                fill="#E3BC9B"
                stroke="#C79976"
                strokeWidth="1.2"
              />
              {/* Translucent glistening petroleum jelly seal */}
              <path
                d="M59 46 Q100 54 141 46 Q134 74 100 84 Q66 74 59 46 Z"
                fill="#FCF3D5"
                fillOpacity="0.68"
                stroke="#DEC57C"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <path d="M74 52 Q100 56 126 52" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.75" />
              {/* Wound bed outline */}
              <path d="M62 52 Q68 82 100 84 Q132 82 138 52" fill="none" stroke="#B76A5E" strokeWidth="2.3" strokeLinecap="round" />
            </svg>
          </div>
          <p className="diagram-step-title">First week: Open &amp; moist</p>
          <p className="diagram-step-note">
            Petroleum jelly keeps the open bed moist so new tissue can grow.
          </p>
        </div>

        {/* Stage 2: Granulation fills from bottom & edges pull in */}
        <div className="diagram-panel">
          <div className="diagram-plate">
            <svg viewBox="0 0 200 115" aria-hidden="true">
              <defs>
                <linearGradient id={`ow2-derm-${uid}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F2D2B6" />
                  <stop offset="72%" stopColor="#E4B898" />
                  <stop offset="100%" stopColor="#D7A484" />
                </linearGradient>
              </defs>
              <path
                d="M10 54 H64 Q74 82 100 84 Q126 82 136 54 H190 V115 H10 Z"
                fill={`url(#ow2-derm-${uid})`}
              />
              <line x1="10" y1="96" x2="190" y2="96" stroke="#CFA082" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.6" />
              {/* Healthy pink pebbled granulation tissue filling from bottom */}
              <path
                d="M65 56 Q72 83 100 84 Q128 83 135 56 Q126 61 118 57 Q109 62 100 57 Q91 62 82 57 Q74 61 65 56 Z"
                fill="#D47E73"
                stroke="#B8645A"
                strokeWidth="1.2"
              />
              {/* Subtle granulation domes */}
              <g fill="#E59C91" fillOpacity="0.65">
                <circle cx="85" cy="70" r="4.2" />
                <circle cx="100" cy="73" r="4.8" />
                <circle cx="115" cy="70" r="4.2" />
                <circle cx="93" cy="64" r="3.4" />
                <circle cx="108" cy="64" r="3.4" />
              </g>
              {/* Upward fill arrow + inward contraction edge arrows */}
              <g stroke="#1A5647" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <path d="M100 44 V 23 M95 28 L100 23 L105 28" />
                <path d="M40 31 H 58 M54 27.5 L58 31 L54 34.5" />
                <path d="M160 31 H 142 M146 27.5 L142 31 L146 34.5" />
              </g>
              {/* Epidermis migrating inward */}
              <path
                d="M10 42 H67 Q73 42 74 54 H10 Z M190 42 H133 Q127 42 126 54 H190 Z"
                fill="#E3BC9B"
                stroke="#C79976"
                strokeWidth="1.2"
              />
              <path d="M66 50 Q74 53 79 54 M134 50 Q126 53 121 54" stroke="#E09F93" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </div>
          <p className="diagram-step-title">Middle weeks: Fills in</p>
          <p className="diagram-step-note">
            Red, bumpy granulation tissue rises from the bottom. Edges pull closer.
          </p>
        </div>

        {/* Stage 3: Closed with new pink skin */}
        <div className="diagram-panel">
          <div className="diagram-plate">
            <svg viewBox="0 0 200 115" aria-hidden="true">
              <defs>
                <linearGradient id={`ow3-derm-${uid}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F2D2B6" />
                  <stop offset="72%" stopColor="#E4B898" />
                  <stop offset="100%" stopColor="#D7A484" />
                </linearGradient>
              </defs>
              <rect x="10" y="54" width="180" height="61" fill={`url(#ow3-derm-${uid})`} />
              <line x1="10" y1="96" x2="190" y2="96" stroke="#CFA082" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.6" />
              {/* Remodeling dermis under healed surface */}
              <path d="M74 54 Q100 72 126 54 Z" fill="#E5B2A3" fillOpacity="0.68" />
              {/* Continuous healed epidermis with pink new center */}
              <rect x="10" y="42" width="180" height="12" fill="#E3BC9B" stroke="#C79976" strokeWidth="1.2" />
              <path d="M74 42 Q100 45.5 126 42 L126 54 Q100 56 74 54 Z" fill="#E6A99B" stroke="#C98778" strokeWidth="1.1" />
              {/* Calm check indicator */}
              <circle cx="100" cy="23" r="10.5" fill="#EAF5EF" stroke="#25684F" strokeWidth="1.7" />
              <path d="M95.3 23.3 L98.7 26.7 L105.2 19.8" fill="none" stroke="#25684F" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="diagram-step-title">Healed: New skin covers it</p>
          <p className="diagram-step-note">
            Smooth pink skin bridges across. It keeps fading over the next year.
          </p>
        </div>
      </div>
    </figure>
  );
}

export function NormalVsInfectionDiagram() {
  const uid = useId().replace(/:/g, '');
  return (
    <figure className="diagram-card" aria-label="Visual comparison of normal healing versus signs of infection">
      <div className="diagram-header">
        <span className="diagram-title">Normal healing vs. signs to call your surgeon</span>
        <span className="diagram-subtitle">Watch the direction after Day 2</span>
      </div>
      <div className="diagram-grid cols-2">
        {/* Normal healing */}
        <div className="diagram-panel panel-normal">
          <div className="diagram-plate">
            <svg viewBox="0 0 240 120" aria-hidden="true">
              <defs>
                <radialGradient id={`nv-skin1-${uid}`} cx="50%" cy="50%" r="68%">
                  <stop offset="0%" stopColor="#F8E7D5" />
                  <stop offset="100%" stopColor="#E6C8AA" />
                </radialGradient>
              </defs>
              <rect x="0" y="0" width="240" height="120" fill={`url(#nv-skin1-${uid})`} />
              {/* Thin, neat pink rim strictly hugging the wound line */}
              <path d="M54 60 H186" stroke="#E3A89C" strokeWidth="11" strokeLinecap="round" strokeOpacity="0.58" />
              <path d="M56 60 H184" stroke="#AD655B" strokeWidth="2.2" strokeLinecap="round" />
              {[78, 106, 134, 162].map((x) => (
                <g key={x}>
                  <circle cx={x} cy="46" r="2.2" fill="#CFA186" fillOpacity="0.65" />
                  <circle cx={x} cy="74" r="2.2" fill="#CFA186" fillOpacity="0.65" />
                  <path d={`M${x} 46 V74`} stroke="#1A4568" strokeWidth="2.2" strokeLinecap="round" />
                  <ellipse cx={x} cy="46" rx="2.6" ry="2" fill="#13334E" />
                </g>
              ))}
              {/* Normal green check badge */}
              <circle cx="212" cy="24" r="13" fill="#EAF5EF" stroke="#25684F" strokeWidth="1.8" />
              <path d="M206 24.3 L210.2 28.5 L218.5 20" fill="none" stroke="#25684F" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="diagram-step-title tone-normal">Usually normal</p>
          <p className="diagram-step-note">
            A thin pink rim stays right along the wound edge and slowly fades each day.
          </p>
        </div>

        {/* Infection / Call surgeon */}
        <div className="diagram-panel panel-warn">
          <div className="diagram-plate">
            <svg viewBox="0 0 240 120" aria-hidden="true">
              <defs>
                <radialGradient id={`nv-skin2-${uid}`} cx="50%" cy="50%" r="68%">
                  <stop offset="0%" stopColor="#F8E7D5" />
                  <stop offset="100%" stopColor="#E6C8AA" />
                </radialGradient>
                <radialGradient id={`nv-red-${uid}`} cx="48%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#C93A2B" stopOpacity="0.64" />
                  <stop offset="62%" stopColor="#D95D4F" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#D95D4F" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect x="0" y="0" width="240" height="120" fill={`url(#nv-skin2-${uid})`} />
              {/* Wide spreading bright redness + dashed boundary cue for grayscale/colorblind clarity */}
              <ellipse cx="114" cy="60" rx="86" ry="46" fill={`url(#nv-red-${uid})`} />
              <ellipse
                cx="114"
                cy="60"
                rx="74"
                ry="38"
                fill="none"
                stroke="#B42318"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                strokeOpacity="0.45"
              />
              {/* Red streaks spreading outward */}
              <path
                d="M174 54 Q198 46 226 42 M176 66 Q202 72 228 78"
                fill="none"
                stroke="#C13327"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeOpacity="0.6"
              />
              {/* Incision with thick cloudy yellow drainage */}
              <path d="M56 60 H174" stroke="#8F2D24" strokeWidth="2.8" strokeLinecap="round" />
              <ellipse cx="118" cy="61" rx="16" ry="5.5" fill="#E8D47D" stroke="#B99F42" strokeWidth="1.1" />
              {[76, 102, 134, 158].map((x) => (
                <g key={x}>
                  <path d={`M${x} 46 V74`} stroke="#1A4568" strokeWidth="2.1" strokeLinecap="round" />
                  <ellipse cx={x} cy="46" rx="2.5" ry="1.9" fill="#13334E" />
                </g>
              ))}
              {/* Warning triangle badge */}
              <path d="M212 12 L225 34 H199 Z" fill="#FCECEB" stroke="#B42318" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M212 20 V26.5 M212 30.2 V30.3" stroke="#B42318" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
          <p className="diagram-step-title tone-danger">Call your surgeon today</p>
          <p className="diagram-step-note">
            Redness spreads wider after Day 2, red streaks move outward, or thick cloudy yellow fluid appears.
          </p>
        </div>
      </div>
    </figure>
  );
}

export function MelanomaAbcdeDiagram() {
  const uid = useId().replace(/:/g, '');
  const skinId = `abc-skin-${uid}`;

  const SkinRect = ({ suffix }) => {
    const gradId = `${skinId}-${suffix}`;
    return (
      <>
        <defs>
          <radialGradient id={gradId} cx="50%" cy="48%" r="65%">
            <stop offset="0%" stopColor="#F8E7D4" />
            <stop offset="100%" stopColor="#E9CEB3" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="110" height="86" fill={`url(#${gradId})`} />
      </>
    );
  };

  const items = [
    {
      letter: 'A',
      word: 'Asymmetry',
      note: 'One half does not match the other.',
      art: (
        <svg viewBox="0 0 110 86" aria-hidden="true">
          <SkinRect suffix="a" />
          <path
            d="M55 19 C 72 15, 86 28, 84 46 C 82 62, 68 68, 55 65 C 45 64, 42 54, 33 50 C 24 46, 28 24, 55 19 Z"
            fill="#5B3B2C"
          />
          <line x1="55" y1="9" x2="55" y2="77" stroke="#1A5647" strokeWidth="1.8" strokeDasharray="4 3" />
        </svg>
      ),
    },
    {
      letter: 'B',
      word: 'Border',
      note: 'The edge is uneven, jagged, or blurry.',
      art: (
        <svg viewBox="0 0 110 86" aria-hidden="true">
          <SkinRect suffix="b" />
          {/* Soft blurry outer halo */}
          <path
            d="M39 23 Q 49 14 58 23 Q 71 16 77 29 Q 88 35 81 47 Q 87 59 73 63 Q 65 73 53 65 Q 40 71 34 57 Q 23 50 31 39 Q 27 28 39 23 Z"
            fill="#8D614D"
            fillOpacity="0.45"
          />
          {/* Uneven scalloped pigment border */}
          <path
            d="M42 25 Q 50 18 58 25 Q 69 20 74 31 Q 84 36 78 47 Q 83 57 71 60 Q 64 69 54 62 Q 42 67 37 55 Q 28 49 34 40 Q 31 30 42 25 Z"
            fill="#5D3D2E"
          />
        </svg>
      ),
    },
    {
      letter: 'C',
      word: 'Color',
      note: 'More than one color, such as shades of brown, black, tan, or red.',
      art: (
        <svg viewBox="0 0 110 86" aria-hidden="true">
          <SkinRect suffix="c" />
          <ellipse cx="55" cy="43" rx="28" ry="23" fill="#8B5D43" />
          <ellipse cx="46" cy="39" rx="14" ry="12" fill="#3B241A" />
          <ellipse cx="66" cy="48" rx="11.5" ry="9" fill="#B66150" />
          <circle cx="62" cy="33" r="6.5" fill="#C9A07A" />
        </svg>
      ),
    },
    {
      letter: 'D',
      word: 'Diameter',
      note: 'Usually bigger than a pencil eraser (6 mm, or ¼ inch), but it can be smaller.',
      art: (
        <svg viewBox="0 0 110 86" aria-hidden="true">
          <SkinRect suffix="d" />
          <circle cx="55" cy="39" r="22" fill="#5D3D2E" />
          {/* Dashed 6 mm reference ring */}
          <circle cx="55" cy="39" r="19" fill="none" stroke="#F8E7D4" strokeWidth="1.2" strokeDasharray="3 2.5" strokeOpacity="0.65" />
          {/* Measurement caliper bracket below */}
          <path d="M33 67 V75 M77 67 V75 M33 71 H77" stroke="#1A5647" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      letter: 'E',
      word: 'Evolving',
      note: 'Changing in size, shape, or color over time.',
      art: (
        <svg viewBox="0 0 110 86" aria-hidden="true">
          <SkinRect suffix="e" />
          <circle cx="27" cy="44" r="9.5" fill="#7D5440" />
          <path
            d="M42 44 H56 M51 39 L56 44 L51 49"
            fill="none"
            stroke="#1A5647"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M77 23 C 91 21, 98 34, 95 49 C 92 62, 76 66, 66 57 C 58 49, 62 26, 77 23 Z"
            fill="#43281D"
          />
        </svg>
      ),
    },
  ];

  return (
    <figure className="diagram-card" aria-label="Visual ABCDE melanoma warning signs">
      <div className="diagram-header">
        <span className="diagram-title">The ABCDE warning signs</span>
        <span className="diagram-subtitle">Check moles and new spots</span>
      </div>
      <div className="abcde-grid">
        {items.map((item) => (
          <div key={item.letter} className="abcde-item">
            <div className="abcde-plate">{item.art}</div>
            <div className="abcde-copy">
              <p className="abcde-heading">
                <span className="abcde-letter">{item.letter}</span>
                <span>{item.word}</span>
              </p>
              <p className="abcde-note">{item.note}</p>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
