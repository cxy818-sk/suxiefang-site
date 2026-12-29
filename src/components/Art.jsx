import { useId } from 'react';
import logoDark from '../assets/logo-dark.png';
import logoLight from '../assets/logo-light.png';

const cleanId = (id) => id.replace(/:/g, '');

export function BrandMark({ light = false, switchable = false }) {
  if (switchable) {
    return (
      <span className="brand-mark brand-mark--image brand-mark--switch">
        <img className="brand-logo brand-logo--dark" src={logoDark} alt="素写坊 SUXIEFANG" />
        <img className="brand-logo brand-logo--light" src={logoLight} alt="素写坊 SUXIEFANG" />
      </span>
    );
  }
  return (
    <span className={`brand-mark brand-mark--image ${light ? 'is-light' : ''}`}>
      <img className="brand-logo" src={light ? logoLight : logoDark} alt="素写坊 SUXIEFANG" />
    </span>
  );
}

const leafNodes = [
  [162, 482, 'r', -52, 0.72], [157, 448, 'l', -128, 0.82],
  [154, 406, 'r', -42, 0.9], [151, 364, 'l', -138, 0.94],
  [149, 319, 'r', -37, 0.98], [147, 274, 'l', -143, 1.02],
  [147, 229, 'r', -38, 0.94], [148, 186, 'l', -138, 0.9],
  [151, 146, 'r', -42, 0.84], [155, 108, 'l', -132, 0.78],
  [160, 74, 'r', -52, 0.7], [165, 46, 'l', -120, 0.58],
];

export function LeafBranch({ className = '', tone = 'currentColor', opacity = 0.82 }) {
  return (
    <svg className={className} viewBox="0 0 320 520" fill="none" aria-hidden="true" focusable="false">
      <path d="M166 510C170 404 143 280 166 20" stroke={tone} strokeWidth="2.2" strokeLinecap="round" opacity={opacity * 0.72} />
      <g fill={tone} opacity={opacity}>
        {leafNodes.map(([x, y, dir, rot, scale], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
            <path d="M0 0C30-23 66-26 98-5C66 21 30 24 0 0Z" />
            <path d="M4-1C34-8 61-11 88-5" stroke="rgba(255,255,255,.22)" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M30-7C39-13 48-17 57-18M42 7C51 11 59 14 68 15" stroke="rgba(255,255,255,.14)" strokeWidth="1" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function CircularLabel({ text = 'PURE BOTANICAL RITUAL · SUXIEFANG · ' }) {
  const id = `circle-${cleanId(useId())}`;
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <defs>
        <path id={id} d="M80,80 m-57,0 a57,57 0 1,1 114,0 a57,57 0 1,1 -114,0" />
      </defs>
      <circle cx="80" cy="80" r="75" fill="rgba(247,242,233,.9)" stroke="currentColor" strokeWidth="1" opacity=".85" />
      <circle cx="80" cy="80" r="33" stroke="currentColor" strokeWidth="1" opacity=".28" />
      <path d="M80 61C86 67 89 75 80 88C71 75 74 67 80 61Z" fill="currentColor" opacity=".8" />
      <text fill="currentColor" fontSize="8.6" letterSpacing="1.8" fontFamily="Manrope, sans-serif" fontWeight="600">
        <textPath href={`#${id}`}>{text.repeat(2)}</textPath>
      </text>
    </svg>
  );
}

export function Butterfly({ className = '' }) {
  const uid = cleanId(useId());
  const g = (name) => `${uid}-${name}`;
  const wing = (
    <>
      <path d="M69 58C53 29 31 11 14 19C0 26 2 47 17 58C29 67 49 67 67 64L69 58Z" fill={`url(#${g('wingA')})`} stroke="#F8E4B7" strokeWidth="1.1" strokeOpacity=".8" />
      <path d="M67 65C46 64 26 72 25 89C24 105 41 109 54 98C64 89 69 75 70 66L67 65Z" fill={`url(#${g('wingB')})`} stroke="#F4D597" strokeWidth="1" strokeOpacity=".7" />
      <path d="M61 56C45 39 29 27 17 30M57 67C43 76 35 86 35 94" stroke="#7A5127" strokeWidth="1.1" strokeLinecap="round" opacity=".45" />
      <path d="M60 53C48 42 37 36 26 34M57 73C47 79 42 86 40 92" stroke="#FFF7DC" strokeWidth="1.2" strokeLinecap="round" opacity=".58" />
      <circle cx="24" cy="39" r="5" fill="#F9E9C6" opacity=".62" />
      <circle cx="42" cy="88" r="4" fill="#F6DFAD" opacity=".54" />
    </>
  );
  return (
    <svg className={`butterfly-svg ${className}`} viewBox="0 0 140 120" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={g('wingA')} cx="0" cy="0" r="1" gradientTransform="translate(24 28) rotate(37) scale(62)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8E8BD" /><stop offset=".45" stopColor="#D9A85F" /><stop offset="1" stopColor="#8E5E31" />
        </radialGradient>
        <radialGradient id={g('wingB')} cx="0" cy="0" r="1" gradientTransform="translate(31 76) rotate(31) scale(48)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3D9A3" /><stop offset=".52" stopColor="#CC8E4C" /><stop offset="1" stopColor="#774726" />
        </radialGradient>
        <filter id={g('glow')} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#${g('glow')})`}>
        <g className="butterfly-wing butterfly-wing--left">{wing}</g>
        <g transform="translate(140 0) scale(-1 1)"><g className="butterfly-wing butterfly-wing--right">{wing}</g></g>
        <g className="butterfly-body">
          <ellipse cx="70" cy="63" rx="4.2" ry="20" fill="#332017" />
          <circle cx="70" cy="41" r="5" fill="#3C261A" />
          <path d="M68 37C62 29 56 25 51 24M72 37C78 29 84 25 89 24" stroke="#4A2D1D" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M68 47C61 49 60 55 63 60C66 64 68 68 69 75M72 47C79 49 80 55 77 60C74 64 72 68 71 75" stroke="#F8E3B6" strokeWidth="1.2" strokeLinecap="round" opacity=".72" />
        </g>
      </g>
    </svg>
  );
}

export function ProductBottle({ variant = 'rose', className = '' }) {
  const uid = cleanId(useId());
  const g = (name) => `${uid}-${name}`;
  const commonShadow = (
    <>
      <defs>
        <filter id={g('blur')} x="-60%" y="-200%" width="220%" height="500%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <ellipse cx="120" cy="439" rx="82" ry="11" fill="#061812" opacity=".28" filter={`url(#${g('blur')})`} />
    </>
  );

  if (variant === 'roller') {
    return (
      <svg className={`product-bottle ${className}`} viewBox="0 0 240 460" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={g('body')} x1="82" y1="160" x2="162" y2="418" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D9A05C" /><stop offset=".32" stopColor="#B76C35" /><stop offset=".68" stopColor="#8A4E29" /><stop offset="1" stopColor="#56301E" />
          </linearGradient>
          <linearGradient id={g('glass')} x1="102" y1="120" x2="155" y2="420" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF7E8" stopOpacity=".72" /><stop offset=".25" stopColor="#F6C77F" stopOpacity=".14" /><stop offset=".75" stopColor="#6A381F" stopOpacity=".14" /><stop offset="1" stopColor="#FFF2DC" stopOpacity=".34" />
          </linearGradient>
          <radialGradient id={g('ball')} cx="0" cy="0" r="1" gradientTransform="translate(111 59) rotate(50) scale(36 31)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFDF5" /><stop offset=".28" stopColor="#C8D0C2" /><stop offset=".68" stopColor="#728078" /><stop offset="1" stopColor="#33453F" />
          </radialGradient>
          <linearGradient id={g('metal')} x1="95" y1="93" x2="145" y2="133" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F3E7CD" /><stop offset=".35" stopColor="#B8A47B" /><stop offset=".7" stopColor="#7F6B46" /><stop offset="1" stopColor="#D6C49A" />
          </linearGradient>
          <linearGradient id={g('label')} x1="94" y1="204" x2="150" y2="344" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FCF6EA" /><stop offset="1" stopColor="#E9DDC8" />
          </linearGradient>
        </defs>
        {commonShadow}
        <rect x="95" y="108" width="50" height="44" rx="11" fill="url(#metal)" />
        <rect x="99" y="116" width="42" height="28" rx="6" fill="url(#metal)" opacity=".85" />
        <circle cx="120" cy="70" r="30" fill="url(#ball)" stroke="#F7F1E4" strokeWidth="2" strokeOpacity=".68" />
        <ellipse cx="111" cy="58" rx="10" ry="6" transform="rotate(-28 111 58)" fill="white" opacity=".55" />
        <path d="M84 150C84 132 94 122 108 122H132C146 122 156 132 156 150V394C156 418 142 432 120 432C98 432 84 418 84 394V150Z" fill="url(#body)" stroke="#5B3422" strokeWidth="1.6" strokeOpacity=".55" />
        <path d="M88 154C88 138 96 128 108 126H129C141 128 152 138 152 154V391C152 412 141 426 120 426C99 426 88 412 88 391V154Z" fill="url(#glass)" />
        <path d="M100 140V408" stroke="white" strokeWidth="5" strokeLinecap="round" opacity=".13" />
        <path d="M145 150V396" stroke="#2A1B15" strokeWidth="6" strokeLinecap="round" opacity=".12" />
        <rect x="95" y="194" width="50" height="164" rx="5" fill="url(#label)" />
        <path d="M100 207H140" stroke="#1B3B32" strokeWidth=".8" opacity=".34" />
        <image href={logoDark} x="99" y="212" width="42" height="21" preserveAspectRatio="xMidYMid meet" opacity=".96" />
        <path d="M106 240H134" stroke="#A66B3D" strokeWidth=".8" opacity=".65" />
        <text x="120" y="263" textAnchor="middle" fill="#173B32" fontSize="15" fontWeight="600" style={{ fontFamily: "'Songti SC','STSong',serif" }}>淡纹</text>
        <text x="120" y="281" textAnchor="middle" fill="#173B32" fontSize="15" fontWeight="600" style={{ fontFamily: "'Songti SC','STSong',serif" }}>滚珠</text>
        <text x="120" y="300" textAnchor="middle" fill="#6C5A48" fontSize="5" letterSpacing="1" fontFamily="Manrope, sans-serif">FINE LINE ROLL-ON</text>
        <path d="M106 316H134" stroke="#173B32" strokeWidth=".7" opacity=".28" />
        <text x="120" y="333" textAnchor="middle" fill="#173B32" fontSize="6.5" letterSpacing="1.2" fontFamily="Manrope, sans-serif">15ML</text>
        <path d="M107 161C116 168 130 170 141 163" stroke="white" strokeWidth="2" strokeLinecap="round" opacity=".22" />
      </svg>
    );
  }

  const isRose = variant === 'rose';
  const palette = isRose
    ? {
        capA: '#D9A887', capB: '#8B4E3F', capC: '#5B2B24',
        glassA: '#F5D7C1', glassMid: '#C56E4C', glassB: '#6C3428', glassEdge: '#633127',
        label: '#FBF3E5', ink: '#3F2A24', accent: '#A85F4F', volume: '30ML', en: 'ROSE TIME', cn1: '玫瑰时光', cn2: '精华油 2.0', sub: 'BOTANICAL FACE OIL',
      }
    : {
        capA: '#3C5B50', capB: '#183B32', capC: '#0B2620',
        glassA: '#E8B66D', glassMid: '#A9632F', glassB: '#51301F', glassEdge: '#3E2A1D',
        label: '#F8F0E0', ink: '#263A31', accent: '#A66B3D', volume: '30ML', en: 'FRANKINCENSE', cn1: '乳香抗皱', cn2: '精华油', sub: 'FIRMING FACE OIL',
      };

  return (
    <svg className={`product-bottle ${className}`} viewBox="0 0 240 460" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={g('cap')} x1="88" y1="26" x2="154" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor={palette.capA} /><stop offset=".38" stopColor={palette.capB} /><stop offset=".82" stopColor={palette.capC} /><stop offset="1" stopColor={palette.capB} />
        </linearGradient>
        <linearGradient id={g('glass')} x1="62" y1="128" x2="179" y2="423" gradientUnits="userSpaceOnUse">
          <stop stopColor={palette.glassA} /><stop offset=".27" stopColor={palette.glassMid} /><stop offset=".68" stopColor={palette.glassB} /><stop offset="1" stopColor={palette.glassEdge} />
        </linearGradient>
        <linearGradient id={g('oil')} x1="78" y1="166" x2="171" y2="408" gradientUnits="userSpaceOnUse">
          <stop stopColor={palette.glassA} stopOpacity=".44" /><stop offset=".4" stopColor={palette.glassMid} stopOpacity=".38" /><stop offset="1" stopColor="#2C1813" stopOpacity=".38" />
        </linearGradient>
        <linearGradient id={g('shine')} x1="75" y1="142" x2="120" y2="410" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" stopOpacity=".65" /><stop offset=".3" stopColor="white" stopOpacity=".15" /><stop offset=".68" stopColor="white" stopOpacity=".035" /><stop offset="1" stopColor="white" stopOpacity=".28" />
        </linearGradient>
        <linearGradient id={g('collar')} x1="97" y1="86" x2="144" y2="107" gradientUnits="userSpaceOnUse">
          <stop stopColor={isRose ? '#F0CDA8' : '#E7D2A7'} /><stop offset=".45" stopColor={isRose ? '#AD755A' : '#B18A51'} /><stop offset="1" stopColor={isRose ? '#6E4136' : '#6A5431'} />
        </linearGradient>
        <linearGradient id={g('label')} x1="70" y1="220" x2="174" y2="371" gradientUnits="userSpaceOnUse">
          <stop stopColor={palette.label} /><stop offset="1" stopColor={isRose ? '#EDDFCC' : '#E7DCC8'} />
        </linearGradient>
        <linearGradient id={g('neck')} x1="103" y1="99" x2="139" y2="130" gradientUnits="userSpaceOnUse">
          <stop stopColor={palette.glassA} stopOpacity=".9" /><stop offset=".55" stopColor={palette.glassMid} stopOpacity=".6" /><stop offset="1" stopColor={palette.glassB} stopOpacity=".8" />
        </linearGradient>
      </defs>
      {commonShadow}
      <rect x="91" y="19" width="58" height="76" rx="13" fill="url(#cap)" />
      <rect x="96" y="24" width="9" height="59" rx="4.5" fill="white" opacity=".12" />
      <path d="M103 27V82M120 23V88M137 27V82" stroke="#061B16" strokeWidth="1" opacity=".16" />
      <rect x="96" y="83" width="48" height="22" rx="5" fill="url(#collar)" />
      <path d="M101 87H139" stroke="white" strokeWidth="1" opacity=".25" />
      <rect x="104" y="100" width="32" height="30" rx="7" fill="url(#neck)" stroke={palette.glassEdge} strokeWidth="1" strokeOpacity=".5" />
      <path d="M58 135C58 118 69 111 86 111H154C171 111 182 118 182 135L190 389C191 421 172 432 145 435H95C68 432 49 421 50 389L58 135Z" fill="url(#glass)" stroke={palette.glassEdge} strokeWidth="1.7" strokeOpacity=".7" />
      <path d="M65 148C65 133 73 124 88 123H152C167 124 175 133 175 148L182 385C183 411 170 423 145 425H95C70 423 57 411 58 385L65 148Z" fill="url(#oil)" />
      <path d="M76 142C76 134 82 130 90 130H144C153 130 160 136 160 145L163 390C163 405 157 414 143 416H94C80 414 74 405 74 390L76 142Z" fill="url(#shine)" />
      <path d="M78 151V380" stroke="white" strokeWidth="7" strokeLinecap="round" opacity=".24" />
      <path d="M174 157L180 387" stroke="#1B100D" strokeWidth="9" strokeLinecap="round" opacity=".13" />
      <rect x="70" y="213" width="104" height="161" rx="7" fill="url(#label)" />
      <rect x="75" y="218" width="94" height="151" rx="4" stroke={palette.accent} strokeWidth=".7" strokeOpacity=".38" />
      <path d="M111 232H133M120 224V240" stroke={palette.accent} strokeWidth="1" strokeLinecap="round" />
      <image href={logoDark} x="88" y="242" width="72" height="36" preserveAspectRatio="xMidYMid meet" opacity=".96" />
      <path d="M94 285H154" stroke={palette.accent} strokeWidth=".7" opacity=".52" />
      <text x="124" y="306" textAnchor="middle" fill={palette.ink} fontSize="18" fontWeight="600" style={{ fontFamily: "'Songti SC','STSong',serif" }}>{palette.cn1}</text>
      <text x="124" y="325" textAnchor="middle" fill={palette.ink} fontSize="13.5" fontWeight="600" style={{ fontFamily: "'Songti SC','STSong',serif" }}>{palette.cn2}</text>
      <text x="124" y="340" textAnchor="middle" fill={palette.accent} fontSize="5.2" letterSpacing="1.15" fontFamily="Manrope, sans-serif">{palette.en}</text>
      <path d="M102 348H146" stroke={palette.ink} strokeWidth=".6" opacity=".25" />
      <text x="124" y="359" textAnchor="middle" fill={palette.ink} fontSize="6.1" letterSpacing="1.25" fontFamily="Manrope, sans-serif">{palette.sub} · {palette.volume}</text>
      <path d="M72 382C86 395 97 398 111 401" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity=".2" />
      <path d="M87 119C101 124 143 124 158 118" stroke="white" strokeWidth="2" strokeLinecap="round" opacity=".22" />
    </svg>
  );
}

export function StageBotanicals({ variant = 'rose' }) {
  if (variant === 'frankincense') {
    return (
      <svg className="stage-botanicals" viewBox="0 0 360 420" fill="none" aria-hidden="true">
        <g opacity=".7">
          <path d="M337 46C310 100 282 148 245 200" stroke="#6F7652" strokeWidth="2" strokeLinecap="round" />
          <path d="M303 102C268 88 250 92 232 111C267 123 286 119 303 102Z" fill="#7C8661" />
          <path d="M284 143C317 129 337 135 349 154C318 167 299 162 284 143Z" fill="#7C8661" />
          <path d="M263 183C229 170 210 176 194 194C226 206 246 202 263 183Z" fill="#7C8661" />
        </g>
        <g fill="#B7773E" opacity=".7">
          <path d="M26 338C38 321 57 316 72 325C88 320 106 328 108 347C112 366 96 380 75 379C56 392 34 378 29 361Z" />
          <path d="M96 368C108 353 127 353 138 365C151 364 162 376 156 389C150 402 134 403 125 397C110 406 95 395 96 368Z" />
          <circle cx="45" cy="314" r="5" fill="#D8A45F" /><circle cx="158" cy="350" r="4" fill="#D8A45F" />
        </g>
      </svg>
    );
  }
  if (variant === 'roller') {
    return (
      <svg className="stage-botanicals" viewBox="0 0 360 420" fill="none" aria-hidden="true">
        <g opacity=".62" stroke="#6D826B" strokeWidth="1.5">
          <path d="M-20 86C42 37 108 38 162 78C212 115 270 118 334 76" />
          <path d="M-25 112C42 65 104 66 155 103C208 142 277 144 345 97" />
          <path d="M-28 140C42 95 99 96 148 130C204 169 283 171 354 121" />
        </g>
        <path d="M54 350C82 292 112 247 150 203" stroke="#72886F" strokeWidth="2" strokeLinecap="round" opacity=".75" />
        <path d="M89 283C54 274 37 257 31 233C63 237 85 250 89 283Z" fill="#829779" opacity=".75" />
        <path d="M116 240C140 209 167 199 195 202C178 228 153 246 116 240Z" fill="#829779" opacity=".75" />
        <circle cx="312" cy="318" r="22" fill="#D6B477" opacity=".46" />
        <circle cx="331" cy="295" r="8" fill="#D6B477" opacity=".58" />
      </svg>
    );
  }
  return (
    <svg className="stage-botanicals" viewBox="0 0 360 420" fill="none" aria-hidden="true">
      <g opacity=".62">
        <path d="M295 213C318 165 334 112 334 55" stroke="#7E8666" strokeWidth="2" strokeLinecap="round" />
        <path d="M315 143C282 128 263 132 246 150C279 164 298 161 315 143Z" fill="#7D8A6D" />
        <path d="M327 106C350 95 361 79 364 59C342 67 328 82 327 106Z" fill="#7D8A6D" />
        <path d="M331 80C306 66 292 65 278 76C300 92 317 93 331 80Z" fill="#7D8A6D" />
      </g>
      <g opacity=".52">
        <path d="M42 116C76 65 126 37 184 37C147 71 110 99 58 123Z" fill="#D18D83" />
        <path d="M18 148C65 119 125 112 180 131C132 163 73 172 18 148Z" fill="#C57C73" />
        <path d="M55 198C94 166 148 160 202 177C158 208 103 216 55 198Z" fill="#D89B91" />
        <path d="M31 238C81 212 128 213 174 239C126 260 75 261 31 238Z" fill="#C57C73" />
      </g>
      <circle cx="316" cy="323" r="7" fill="#B76F66" opacity=".46" />
      <circle cx="292" cy="346" r="4" fill="#B76F66" opacity=".38" />
    </svg>
  );
}

export function SecondaryIllustration({ variant = 'jar' }) {
  if (variant === 'hydrosol') {
    return (
      <svg viewBox="0 0 120 140" fill="none" aria-hidden="true">
        <rect x="36" y="23" width="48" height="20" rx="6" fill="currentColor" opacity=".9" />
        <rect x="45" y="43" width="30" height="14" rx="4" fill="currentColor" opacity=".38" />
        <path d="M35 67C35 57 42 52 52 52H68C78 52 85 57 85 67V119C85 127 80 132 72 132H48C40 132 35 127 35 119V67Z" fill="currentColor" opacity=".12" stroke="currentColor" strokeWidth="1.4" />
        <rect x="43" y="78" width="34" height="35" rx="3" fill="var(--cream)" opacity=".9" />
        <path d="M50 89H70M53 96H67M56 104H64" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
      </svg>
    );
  }
  if (variant === 'mask') {
    return (
      <svg viewBox="0 0 120 140" fill="none" aria-hidden="true">
        <rect x="26" y="27" width="68" height="92" rx="8" fill="currentColor" opacity=".12" stroke="currentColor" strokeWidth="1.4" />
        <path d="M26 47C45 56 75 56 94 47" stroke="currentColor" strokeWidth="1" opacity=".45" />
        <path d="M60 64C47 73 43 86 49 97C53 104 67 104 71 97C77 86 73 73 60 64Z" fill="currentColor" opacity=".26" />
        <path d="M60 73C54 79 52 87 55 93M60 73C66 79 68 87 65 93" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity=".62" />
        <path d="M40 105H80" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".55" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 140" fill="none" aria-hidden="true">
      <ellipse cx="60" cy="111" rx="39" ry="8" fill="currentColor" opacity=".1" />
      <path d="M27 67C27 51 40 40 60 40C80 40 93 51 93 67V96C93 113 80 122 60 122C40 122 27 113 27 96V67Z" fill="currentColor" opacity=".14" stroke="currentColor" strokeWidth="1.4" />
      <rect x="22" y="32" width="76" height="25" rx="9" fill="currentColor" opacity=".9" />
      <path d="M35 45H85" stroke="var(--cream)" strokeWidth="1.2" opacity=".32" />
      <rect x="42" y="73" width="36" height="29" rx="3" fill="var(--cream)" opacity=".86" />
      <path d="M49 83H71M51 90H69M55 97H65" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity=".62" />
    </svg>
  );
}

export function IngredientArt({ type = 'frankincense' }) {
  const uid = cleanId(useId());
  const g = (name) => `${uid}-${name}`;

  if (type === 'rose') {
    return (
      <svg className="ingredient-art-svg" viewBox="0 0 520 520" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id={g('roseA')} cx="0" cy="0" r="1" gradientTransform="translate(233 151) rotate(51) scale(236)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EABAB1" /><stop offset=".48" stopColor="#BB7168" /><stop offset="1" stopColor="#733E3D" />
          </radialGradient>
          <linearGradient id={g('leaf')} x1="250" y1="280" x2="370" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8A9879" /><stop offset="1" stopColor="#3D5A48" />
          </linearGradient>
        </defs>
        <circle cx="260" cy="260" r="207" stroke="rgba(247,240,225,.12)" />
        <circle cx="260" cy="260" r="184" stroke="rgba(247,240,225,.08)" strokeDasharray="2 9" />
        <path d="M261 461C254 412 257 365 265 320" stroke="#7D8E70" strokeWidth="3" strokeLinecap="round" />
        <path d="M260 384C198 385 157 353 142 300C196 301 241 329 260 384Z" fill="url(#leaf)" opacity=".9" />
        <path d="M266 353C306 309 358 294 409 310C379 356 326 378 266 353Z" fill="url(#leaf)" opacity=".9" />
        <path d="M148 306C186 328 223 351 253 376M405 311C361 324 316 343 274 358" stroke="rgba(242,235,215,.25)" strokeWidth="1.2" strokeLinecap="round" />
        <g className="art-float">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
            <path key={r} d="M260 199C206 168 193 101 260 72C327 101 314 168 260 199Z" fill="url(#roseA)" stroke="#F2CFC6" strokeWidth="1.2" strokeOpacity=".3" transform={`rotate(${r} 260 199)`} opacity={r % 90 === 0 ? 0.95 : 0.82} />
          ))}
          {[22, 112, 202, 292].map((r) => (
            <path key={r} d="M260 199C221 176 211 129 260 104C309 129 299 176 260 199Z" fill="#D69086" stroke="#F4D5CD" strokeWidth="1" strokeOpacity=".28" transform={`rotate(${r} 260 199)`} />
          ))}
          <path d="M260 161C236 178 224 200 239 220C248 232 270 234 283 219C298 201 284 174 260 161Z" fill="#E7AAA0" />
          <path d="M260 178C250 186 247 197 253 206C258 213 269 212 274 204C280 194 273 184 260 178Z" fill="#9E554F" />
          <path d="M260 188C255 193 256 200 262 202C268 200 269 193 260 188Z" fill="#F0BFB5" />
        </g>
        <circle cx="396" cy="126" r="7" fill="#DDAEA0" opacity=".55" className="art-float-slow" />
        <circle cx="107" cy="172" r="4" fill="#DDAEA0" opacity=".45" />
        <path d="M100 100C126 100 146 120 146 146" stroke="rgba(247,240,225,.2)" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'collagen') {
    return (
      <svg className="ingredient-art-svg" viewBox="0 0 520 520" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={g('helixA')} x1="105" y1="155" x2="411" y2="365" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D9B36C" /><stop offset=".48" stopColor="#B5C19E" /><stop offset="1" stopColor="#D9B36C" />
          </linearGradient>
          <linearGradient id={g('helixB')} x1="105" y1="365" x2="411" y2="155" gradientUnits="userSpaceOnUse">
            <stop stopColor="#94A78A" /><stop offset=".5" stopColor="#E8C887" /><stop offset="1" stopColor="#6D8D7C" />
          </linearGradient>
          <radialGradient id={g('orb')} cx="0" cy="0" r="1" gradientTransform="translate(257 256) rotate(90) scale(159)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D8B36B" stopOpacity=".17" /><stop offset="1" stopColor="#D8B36B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="260" r="207" stroke="rgba(247,240,225,.12)" />
        <circle cx="260" cy="260" r="158" fill={`url(#${g('orb')})`} />
        <circle cx="260" cy="260" r="184" stroke="rgba(247,240,225,.08)" strokeDasharray="2 9" />
        <g className="art-float">
          <path d="M95 184C143 112 124 404 184 406C244 408 238 112 296 112C354 112 337 404 397 406C425 407 438 370 444 334" stroke={`url(#${g('helixA')})`} strokeWidth="20" strokeLinecap="round" opacity=".92" />
          <path d="M95 334C143 406 124 112 184 112C244 112 238 406 296 406C354 406 337 112 397 112C425 111 438 148 444 184" stroke={`url(#${g('helixB')})`} strokeWidth="19" strokeLinecap="round" opacity=".84" />
          {[150, 202, 255, 308, 360].map((x, i) => (
            <g key={x}>
              <path d={`M${x} ${i % 2 ? 155 : 348}V${i % 2 ? 348 : 155}`} stroke="rgba(247,240,225,.22)" strokeWidth="2" strokeDasharray="3 7" />
              <circle cx={x} cy={i % 2 ? 152 : 351} r="6" fill="#F0D79E" />
              <circle cx={x + 9} cy={i % 2 ? 360 : 143} r="4" fill="#B9C7AB" />
            </g>
          ))}
        </g>
        {[[121, 103, 5], [409, 409, 8], [420, 137, 4], [111, 388, 3]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#D9B36C" opacity={0.36 + i * 0.1} className={i === 0 ? 'art-float-slow' : ''} />
        ))}
        <circle cx="260" cy="260" r="53" stroke="rgba(247,240,225,.28)" strokeWidth="1.2" />
        <path d="M236 261C244 247 255 240 260 240C265 240 276 247 284 261C276 275 265 282 260 282C255 282 244 275 236 261Z" fill="rgba(247,240,225,.08)" stroke="#F0D79E" strokeWidth="1.4" />
        <circle cx="260" cy="261" r="7" fill="#F0D79E" />
      </svg>
    );
  }

  if (type === 'squalane') {
    return (
      <svg className="ingredient-art-svg" viewBox="0 0 520 520" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id={g('drop')} cx="0" cy="0" r="1" gradientTransform="translate(226 219) rotate(47) scale(132)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F7D79A" /><stop offset=".38" stopColor="#D79848" /><stop offset="1" stopColor="#8A4E24" />
          </radialGradient>
          <linearGradient id={g('leaf')} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#A6B497" /><stop offset="1" stopColor="#4B6B57" />
          </linearGradient>
        </defs>
        <circle cx="260" cy="260" r="207" stroke="rgba(247,240,225,.12)" />
        <circle cx="260" cy="260" r="184" stroke="rgba(247,240,225,.08)" strokeDasharray="2 9" />
        <path d="M90 408C136 347 197 306 269 286C325 271 376 253 418 214" stroke="#83967D" strokeWidth="3" strokeLinecap="round" />
        <path d="M164 350C120 346 90 326 72 292C116 292 149 310 164 350Z" fill={`url(#${g('leaf')})`} />
        <path d="M224 314C259 275 301 260 346 268C319 306 276 326 224 314Z" fill={`url(#${g('leaf')})`} />
        <path d="M313 273C334 232 368 208 412 204C395 246 360 271 313 273Z" fill={`url(#${g('leaf')})`} />
        <g className="art-float">
          <path d="M239 152C211 197 180 231 180 275C180 317 208 348 251 348C294 348 322 317 322 275C322 231 277 194 239 152Z" fill={`url(#${g('drop')})`} stroke="#F7DDA9" strokeWidth="1.4" strokeOpacity=".55" />
          <path d="M235 204C225 230 209 251 207 276C205 294 213 311 228 321" stroke="white" strokeWidth="8" strokeLinecap="round" opacity=".32" />
          <path d="M285 311C297 303 303 289 303 275" stroke="#5E301B" strokeWidth="7" strokeLinecap="round" opacity=".2" />
          <path d="M360 183C347 207 331 225 331 248C331 269 345 285 367 285C389 285 403 269 403 248C403 225 378 207 360 183Z" fill={`url(#${g('drop')})`} opacity=".82" />
          <path d="M119 241C111 257 101 268 101 282C101 296 110 307 123 307C136 307 145 296 145 282C145 268 130 257 119 241Z" fill={`url(#${g('drop')})`} opacity=".7" />
        </g>
        <circle cx="390" cy="121" r="6" fill="#E8C279" opacity=".56" className="art-float-slow" />
        <circle cx="130" cy="172" r="4" fill="#E8C279" opacity=".45" />
      </svg>
    );
  }

  return (
    <svg className="ingredient-art-svg" viewBox="0 0 520 520" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={g('resin')} x1="180" y1="300" x2="330" y2="430" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3CE8C" /><stop offset=".42" stopColor="#CB8742" /><stop offset="1" stopColor="#7B3F1F" />
        </linearGradient>
        <linearGradient id={g('leaf')} x1="263" y1="271" x2="425" y2="112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#AAB89D" /><stop offset="1" stopColor="#536F5C" />
        </linearGradient>
      </defs>
      <circle cx="260" cy="260" r="207" stroke="rgba(247,240,225,.12)" />
      <circle cx="260" cy="260" r="184" stroke="rgba(247,240,225,.08)" strokeDasharray="2 9" />
      <path d="M204 379C235 321 269 264 315 210C351 168 385 137 425 112" stroke="#879980" strokeWidth="2.8" strokeLinecap="round" />
      {[[289, 280, -32, 0.78], [328, 235, -32, 0.88], [368, 191, -33, 0.81], [405, 145, -32, 0.68]].map(([x, y, r, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <path d="M0 0C35-32 77-34 116-3C77 29 34 27 0 0Z" fill={`url(#${g('leaf')})`} />
          <path d="M5 0C39-8 74-11 106-3" stroke="rgba(248,241,226,.26)" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="256" cy="357" r="118" fill="rgba(8,31,26,.45)" stroke="rgba(246,231,199,.13)" />
      <g className="art-float">
        <path d="M151 373C154 344 173 324 198 327C218 317 244 334 242 359C258 380 238 407 214 405C193 425 164 411 159 390C150 387 146 381 151 373Z" fill={`url(#${g('resin')})`} stroke="#F5D9A0" strokeWidth="1.3" strokeOpacity=".42" />
        <path d="M207 364C213 339 239 326 259 340C283 339 296 362 284 381C276 397 256 397 245 387C229 393 212 382 207 364Z" fill={`url(#${g('resin')})`} stroke="#F5D9A0" strokeWidth="1.3" strokeOpacity=".4" />
        <path d="M272 397C275 376 295 364 314 373C332 372 343 390 334 406C323 421 303 418 294 410C284 412 273 407 272 397Z" fill={`url(#${g('resin')})`} stroke="#F5D9A0" strokeWidth="1.3" strokeOpacity=".36" />
        <path d="M170 350C179 339 191 336 202 341M227 351C237 342 249 342 258 350M289 385C298 378 307 379 316 385" stroke="white" strokeWidth="5" strokeLinecap="round" opacity=".26" />
        <path d="M169 386C182 393 194 395 207 391M230 372C239 378 248 380 257 378M292 404C301 407 309 406 317 402" stroke="#4D2616" strokeWidth="4" strokeLinecap="round" opacity=".2" />
      </g>
      <circle cx="160" cy="320" r="5" fill="#E5B46C" opacity=".64" className="art-float-slow" />
      <circle cx="292" cy="339" r="4" fill="#E5B46C" opacity=".54" />
      <circle cx="345" cy="337" r="6" fill="#E5B46C" opacity=".38" />
      <path d="M111 118C136 118 155 137 155 162" stroke="rgba(247,240,225,.2)" strokeLinecap="round" />
    </svg>
  );
}
