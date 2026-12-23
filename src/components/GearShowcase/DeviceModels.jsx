import React from 'react';

export function CanonG9XModel({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Canon PowerShot G9 X"
    >
      <defs>
        <linearGradient id="canonSilverTop" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d8dadc" />
          <stop offset="25%" stopColor="#f2f4f6" />
          <stop offset="55%" stopColor="#cfd3d6" />
          <stop offset="85%" stopColor="#eceef0" />
          <stop offset="100%" stopColor="#bfc4c8" />
        </linearGradient>

        <linearGradient id="canonSilverBody" x1="0" y1="40" x2="0" y2="215" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8eaec" />
          <stop offset="15%" stopColor="#d7dade" />
          <stop offset="85%" stopColor="#c5c9cd" />
          <stop offset="100%" stopColor="#aeb3b8" />
        </linearGradient>

        <linearGradient id="canonLeather" x1="0" y1="68" x2="0" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9c6239" />
          <stop offset="50%" stopColor="#854f2b" />
          <stop offset="100%" stopColor="#6c3d1e" />
        </linearGradient>

        <pattern id="leatherGrain" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.8" fill="rgba(0,0,0,0.16)" />
          <circle cx="4.5" cy="4.5" r="0.8" fill="rgba(255,255,255,0.06)" />
        </pattern>

        <linearGradient id="lensOuterRing" x1="110" y1="55" x2="265" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f4f6f7" />
          <stop offset="35%" stopColor="#c6cbcf" />
          <stop offset="70%" stopColor="#eef0f2" />
          <stop offset="100%" stopColor="#9ca2a8" />
        </linearGradient>

        <linearGradient id="lensInnerRing" x1="130" y1="75" x2="245" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9da2a8" />
          <stop offset="45%" stopColor="#e2e5e8" />
          <stop offset="100%" stopColor="#777c82" />
        </linearGradient>

        <radialGradient id="lensGlass" cx="42%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#2c3e55" />
          <stop offset="45%" stopColor="#121822" />
          <stop offset="80%" stopColor="#080a0f" />
          <stop offset="100%" stopColor="#030407" />
        </radialGradient>
      </defs>

      {/* Strap Lug Left */}
      <rect x="14" y="88" width="10" height="22" rx="3" fill="#8b9096" />
      <rect x="16" y="92" width="5" height="14" rx="2" fill="#2a2d30" />

      {/* Top Mode Dial (Left) */}
      <rect x="44" y="24" width="38" height="14" rx="3" fill="#9ea3a9" />
      <rect x="42" y="22" width="42" height="6" rx="2" fill="#dfe2e6" />
      <rect x="44" y="34" width="38" height="2.5" fill="#d12c26" />

      {/* Shutter Button & Ring */}
      <rect x="96" y="26" width="26" height="12" rx="4" fill="#b7bcc2" />
      <ellipse cx="109" cy="26" rx="9" ry="3.5" fill="#eef0f2" />

      {/* Pop-up Flash Housing Seam */}
      <rect x="248" y="30" width="56" height="10" rx="2" fill="#cfd3d7" stroke="#9ea3a9" strokeWidth="1" />

      {/* Main Camera Body */}
      <rect x="22" y="36" width="316" height="172" rx="18" fill="url(#canonSilverBody)" stroke="#9fa4aa" strokeWidth="1.2" />

      {/* Top Metallic Plate */}
      <path
        d="M22 54 C22 44 30 36 40 36 H320 C330 36 338 44 338 54 V70 H22 V54 Z"
        fill="url(#canonSilverTop)"
      />
      <line x1="22" y1="70" x2="338" y2="70" stroke="#9ca1a7" strokeWidth="1.2" />

      {/* Left Brown Leatherette Grip */}
      <path
        d="M22 72 H102 C108 72 112 76 112 82 V190 C112 198 106 204 98 204 H40 C30 204 22 196 22 186 V72 Z"
        fill="url(#canonLeather)"
      />
      <path
        d="M22 72 H102 C108 72 112 76 112 82 V190 C112 198 106 204 98 204 H40 C30 204 22 196 22 186 V72 Z"
        fill="url(#leatherGrain)"
      />

      {/* Right Brown Leatherette Grip */}
      <path
        d="M276 72 H338 V186 C338 196 330 204 320 204 H284 C276 204 270 198 270 190 V82 C270 76 272 72 276 72 Z"
        fill="url(#canonLeather)"
      />
      <path
        d="M276 72 H338 V186 C338 196 330 204 320 204 H284 C276 204 270 198 270 190 V82 C270 76 272 72 276 72 Z"
        fill="url(#leatherGrain)"
      />

      {/* AF Assist Lamp & Mic */}
      <circle cx="116" cy="54" r="6" fill="#202327" stroke="#8c9197" strokeWidth="1.2" />
      <circle cx="115" cy="53" r="2" fill="#4f5660" />

      {/* Canon & G9 X Branding */}
      <text
        x="42"
        y="59"
        fill="#1e2022"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="-0.5"
      >
        Canon
      </text>
      <text
        x="278"
        y="59"
        fill="#222528"
        fontFamily="sans-serif"
        fontWeight="700"
        fontSize="12"
        letterSpacing="0.8"
      >
        G9 X
      </text>

      {/* Lens Outer Base Ring */}
      <circle cx="188" cy="134" r="66" fill="url(#lensOuterRing)" stroke="#92979d" strokeWidth="1.5" />
      <circle cx="188" cy="134" r="59" fill="#d3d7db" stroke="#a6abb1" strokeWidth="1" />

      {/* Knurled Control Ring */}
      <circle
        cx="188"
        cy="134"
        r="53"
        fill="none"
        stroke="#8d9298"
        strokeWidth="3"
        strokeDasharray="2 2.5"
      />

      {/* Lens Mid Barrel */}
      <circle cx="188" cy="134" r="46" fill="url(#lensInnerRing)" stroke="#6c7177" strokeWidth="1.2" />
      <circle cx="188" cy="134" r="38" fill="#181a1e" stroke="#45494f" strokeWidth="1.5" />

      {/* Lens Spec Text Arc Hint */}
      <circle cx="188" cy="134" r="33" fill="#0d0f13" />

      {/* Optical Glass Element */}
      <circle cx="188" cy="134" r="25" fill="url(#lensGlass)" stroke="#2e3540" strokeWidth="1.5" />
      <circle cx="188" cy="134" r="14" fill="#070a0f" />

      {/* Optical Reflections */}
      <ellipse cx="179" cy="124" rx="7" ry="4" transform="rotate(-28 179 124)" fill="rgba(130, 195, 255, 0.28)" />
      <circle cx="197" cy="143" r="3" fill="rgba(210, 140, 255, 0.22)" />
    </svg>
  );
}

export function IPhone15BlackModel({ className = '' }) {
  return (
    <svg
      viewBox="0 0 210 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Apple iPhone 15 Hitam"
    >
      <defs>
        <linearGradient id="iphoneFrame" x1="25" y1="12" x2="185" y2="328" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3a3d42" />
          <stop offset="25%" stopColor="#1b1d20" />
          <stop offset="75%" stopColor="#141618" />
          <stop offset="100%" stopColor="#2e3136" />
        </linearGradient>

        <linearGradient id="iphoneBack" x1="35" y1="20" x2="175" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2a2c30" />
          <stop offset="50%" stopColor="#1f2124" />
          <stop offset="100%" stopColor="#17181b" />
        </linearGradient>

        <linearGradient id="cameraIsland" x1="42" y1="26" x2="112" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2f3237" />
          <stop offset="100%" stopColor="#1c1e22" />
        </linearGradient>

        <radialGradient id="iphoneLens" cx="38%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#233246" />
          <stop offset="55%" stopColor="#0c1017" />
          <stop offset="100%" stopColor="#040507" />
        </radialGradient>
      </defs>

      {/* Side Buttons */}
      <rect x="26" y="82" width="3.5" height="16" rx="1.5" fill="#2c2e33" />
      <rect x="26" y="108" width="3.5" height="24" rx="1.5" fill="#2c2e33" />
      <rect x="26" y="138" width="3.5" height="24" rx="1.5" fill="#2c2e33" />
      <rect x="180.5" y="104" width="3.5" height="36" rx="1.5" fill="#2c2e33" />

      {/* Main Chassis */}
      <rect
        x="29"
        y="12"
        width="152"
        height="316"
        rx="28"
        fill="url(#iphoneFrame)"
      />

      {/* Matte Glass Back */}
      <rect
        x="33"
        y="16"
        width="144"
        height="308"
        rx="24"
        fill="url(#iphoneBack)"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
      />

      {/* Camera Bump Island */}
      <rect
        x="43"
        y="26"
        width="68"
        height="68"
        rx="16"
        fill="url(#cameraIsland)"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
      />

      {/* Top-Left Main Camera Lens */}
      <circle cx="61" cy="44" r="13.5" fill="#101215" stroke="#3c4046" strokeWidth="1.5" />
      <circle cx="61" cy="44" r="9.5" fill="url(#iphoneLens)" />
      <ellipse cx="58" cy="41" rx="3" ry="1.8" transform="rotate(-25 58 41)" fill="rgba(120, 185, 255, 0.35)" />

      {/* Bottom-Right Ultra Wide Camera Lens (Diagonal) */}
      <circle cx="93" cy="76" r="13.5" fill="#101215" stroke="#3c4046" strokeWidth="1.5" />
      <circle cx="93" cy="76" r="9.5" fill="url(#iphoneLens)" />
      <ellipse cx="90" cy="73" rx="3" ry="1.8" transform="rotate(-25 90 73)" fill="rgba(120, 185, 255, 0.35)" />

      {/* True Tone Flash (Top-Right of Island) */}
      <circle cx="93" cy="42" r="5.5" fill="#e6dec8" stroke="#3c4046" strokeWidth="1" />
      <circle cx="93" cy="42" r="3" fill="#f5efe0" />

      {/* Rear Microphone (Bottom-Left of Island) */}
      <circle cx="61" cy="78" r="2.2" fill="#090a0c" />

      {/* Subtle Center Emblem */}
      <path
        d="M108.5 160.2c-.1-3.1 2.5-4.6 2.6-4.7-1.4-2.1-3.6-2.4-4.4-2.4-1.8-.2-3.6 1.1-4.6 1.1-1 0-2.5-1.1-4.1-1.1-2.1 0-4 1.2-5.1 3.1-2.2 3.8-.6 9.5 1.5 12.6 1 1.5 2.3 3.2 3.9 3.1 1.6-.1 2.2-1 4.1-1s2.4 1 4.1 1c1.7 0 2.8-1.5 3.8-3.1 1.2-1.8 1.7-3.5 1.7-3.6-.1 0-3.4-1.3-3.5-5zm-3-9.1c.9-1.1 1.5-2.6 1.3-4.1-1.3.1-2.9.9-3.8 1.9-.8.9-1.5 2.5-1.3 4 1.4.1 2.9-.7 3.8-1.8z"
        fill="rgba(255, 255, 255, 0.14)"
      />
    </svg>
  );
}
