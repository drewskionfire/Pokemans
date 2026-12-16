'use strict';

/* Character art. Each entry is the inner markup of a 100x100 SVG, and the
   viewBox for each one is in POCKET_ART_BOX at the end of this file. */
window.POCKET_ART = {
  charmanderFront: `
      <path d="M 37 76 Q 18 78 10 64 Q 26 57 38 63 Z" fill="#e8722a" stroke="#8d3f12" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="16" cy="42" rx="10" ry="12" fill="#ffd400" stroke="#ef5a21" stroke-width="3"/>
      <ellipse cx="16" cy="42" rx="5" ry="7" fill="#fff1a8"/>
      <ellipse cx="50" cy="66" rx="18" ry="17" fill="#f5872b" stroke="#8d3f12" stroke-width="3"/>
      <ellipse cx="50" cy="68" rx="11" ry="12" fill="#fbe7a6" stroke="#dfb264" stroke-width="2"/>
      <circle cx="25" cy="60" r="7.5" fill="#f5872b" stroke="#8d3f12" stroke-width="3"/>
      <circle cx="75" cy="60" r="7.5" fill="#f5872b" stroke="#8d3f12" stroke-width="3"/>
      <ellipse cx="40" cy="84" rx="9" ry="5.5" fill="#f5872b" stroke="#8d3f12" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="9" ry="5.5" fill="#f5872b" stroke="#8d3f12" stroke-width="3"/>
      <circle cx="50" cy="32" r="21" fill="#f5872b" stroke="#8d3f12" stroke-width="3"/>
      <ellipse cx="43" cy="31" rx="3.6" ry="5" fill="#20202a"/>
      <circle cx="41.8" cy="29" r="1.5" fill="#ffffff"/>
      <ellipse cx="57" cy="31" rx="3.6" ry="5" fill="#20202a"/>
      <circle cx="55.8" cy="29" r="1.5" fill="#ffffff"/>
      <path d="M 45 40 Q 50 45 55 40" fill="none" stroke="#8d3f12" stroke-width="2.6" stroke-linecap="round"/>`,

  charmanderBack: `
      <path d="M 63 76 Q 82 78 90 64 Q 74 57 62 63 Z" fill="#e8722a" stroke="#8d3f12" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="84" cy="42" rx="10" ry="12" fill="#ffd400" stroke="#ef5a21" stroke-width="3"/>
      <ellipse cx="84" cy="42" rx="5" ry="7" fill="#fff1a8"/>
      <ellipse cx="50" cy="66" rx="18" ry="17" fill="#f5872b" stroke="#8d3f12" stroke-width="3"/>
      <ellipse cx="40" cy="84" rx="9" ry="5.5" fill="#f5872b" stroke="#8d3f12" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="9" ry="5.5" fill="#f5872b" stroke="#8d3f12" stroke-width="3"/>
      <circle cx="50" cy="32" r="21" fill="#f5872b" stroke="#8d3f12" stroke-width="3"/>`,

  squirtleFront: `
      <path d="M 34 79 C 12 83 4 67 16 61 C 25 56 29 67 21 70" fill="none" stroke="#15618f" stroke-width="10" stroke-linecap="round"/>
      <path d="M 34 79 C 12 83 4 67 16 61 C 25 56 29 67 21 70" fill="none" stroke="#4ec3f0" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="50" cy="66" rx="18" ry="17" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <ellipse cx="50" cy="68" rx="11" ry="12" fill="#fbe7a6" stroke="#dfb264" stroke-width="2"/>
      <circle cx="27" cy="56" r="7.5" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <circle cx="73" cy="56" r="7.5" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <ellipse cx="40" cy="84" rx="9" ry="5.5" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="9" ry="5.5" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <circle cx="50" cy="32" r="21" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <ellipse cx="43" cy="31" rx="3.6" ry="5" fill="#a5271b"/>
      <circle cx="41.8" cy="29" r="1.5" fill="#ffffff"/>
      <ellipse cx="57" cy="31" rx="3.6" ry="5" fill="#a5271b"/>
      <circle cx="55.8" cy="29" r="1.5" fill="#ffffff"/>
      <path d="M 45 40 Q 50 45 55 40" fill="none" stroke="#15618f" stroke-width="2.6" stroke-linecap="round"/>`,

  squirtleBack: `
      <path d="M 66 79 C 88 83 96 67 84 61 C 75 56 71 67 79 70" fill="none" stroke="#15618f" stroke-width="10" stroke-linecap="round"/>
      <path d="M 66 79 C 88 83 96 67 84 61 C 75 56 71 67 79 70" fill="none" stroke="#4ec3f0" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="50" cy="66" rx="18" ry="17" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <ellipse cx="40" cy="84" rx="9" ry="5.5" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="9" ry="5.5" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <ellipse cx="50" cy="66" rx="16.5" ry="15.5" fill="#9a5f2a" stroke="#5a3416" stroke-width="3"/>
      <ellipse cx="50" cy="66" rx="9.5" ry="9" fill="#fbe7a6" stroke="#5a3416" stroke-width="2"/>
      <circle cx="50" cy="32" r="21" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>`,

  // Mega Blastoise, back view: huge shell, four rockets, two shoulder cannons.
  megaBlastoiseBack: `
      <line x1="31" y1="52" x2="22" y2="15" stroke="#5a3416" stroke-width="15" stroke-linecap="round"/>
      <line x1="31" y1="52" x2="22" y2="15" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="21" cy="14" rx="8" ry="4.5" fill="#475569" stroke="#15618f" stroke-width="2.5"/>
      <ellipse cx="21" cy="14" rx="3.4" ry="2" fill="#0f172a"/>
      <line x1="69" y1="52" x2="78" y2="15" stroke="#5a3416" stroke-width="15" stroke-linecap="round"/>
      <line x1="69" y1="52" x2="78" y2="15" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="79" cy="14" rx="8" ry="4.5" fill="#475569" stroke="#15618f" stroke-width="2.5"/>
      <ellipse cx="79" cy="14" rx="3.4" ry="2" fill="#0f172a"/>
      <path d="M 50 76 C 64 88 80 84 84 72 C 76 68 66 72 64 80" fill="none" stroke="#15618f" stroke-width="12" stroke-linecap="round"/>
      <path d="M 50 76 C 64 88 80 84 84 72 C 76 68 66 72 64 80" fill="none" stroke="#4ec3f0" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="28" cy="91" rx="14" ry="8" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <ellipse cx="72" cy="91" rx="14" ry="8" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <ellipse cx="50" cy="64" rx="33" ry="30" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <circle cx="12" cy="68" r="11" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <circle cx="88" cy="68" r="11" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <path d="M 7 59 l -3 -6 l 7 2 Z M 93 59 l 3 -6 l -7 2 Z" fill="#cbd5e1" stroke="#15618f" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="50" cy="24" r="16" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>
      <path d="M 39 16 Q 50 9 61 16" fill="none" stroke="#15618f" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="50" cy="64" rx="25" ry="22" fill="#9a5f2a" stroke="#5a3416" stroke-width="3"/>
      <ellipse cx="50" cy="64" rx="18" ry="15.5" fill="#b5763a" stroke="#5a3416" stroke-width="2"/>
      <path d="M 42 58 q 8 -6 16 0 M 36 70 q 14 8 28 0" fill="none" stroke="#5a3416" stroke-width="1.8" opacity="0.6"/>
      <g transform="translate(35 52) rotate(-30)">
        <rect x="-5" y="-4" width="10" height="18" rx="4.5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <path d="M -5 -4 L 0 -14 L 5 -4 Z" fill="#ef4444" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
        <path d="M -5 9 l -5 5 h 5 Z M 5 9 l 5 5 h -5 Z" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
      </g>
      <g transform="translate(65 52) rotate(30)">
        <rect x="-5" y="-4" width="10" height="18" rx="4.5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <path d="M -5 -4 L 0 -14 L 5 -4 Z" fill="#ef4444" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
        <path d="M -5 9 l -5 5 h 5 Z M 5 9 l 5 5 h -5 Z" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
      </g>
      <g transform="translate(36 75) rotate(-12)">
        <rect x="-5" y="-4" width="10" height="18" rx="4.5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <path d="M -5 -4 L 0 -14 L 5 -4 Z" fill="#ef4444" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
        <path d="M -5 9 l -5 5 h 5 Z M 5 9 l 5 5 h -5 Z" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
      </g>
      <g transform="translate(64 75) rotate(12)">
        <rect x="-5" y="-4" width="10" height="18" rx="4.5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <path d="M -5 -4 L 0 -14 L 5 -4 Z" fill="#ef4444" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
        <path d="M -5 9 l -5 5 h 5 Z M 5 9 l 5 5 h -5 Z" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
      </g>`,

  // Machop, front view: three head ridges, wide chest, big fists.
  machopFront: `
      <circle cx="22" cy="66" r="8.5" fill="#aab6ca" stroke="#555f76" stroke-width="3"/>
      <circle cx="78" cy="66" r="8.5" fill="#aab6ca" stroke="#555f76" stroke-width="3"/>
      <ellipse cx="24" cy="56" rx="8.5" ry="10" fill="#9aa7bd" stroke="#555f76" stroke-width="3"/>
      <ellipse cx="76" cy="56" rx="8.5" ry="10" fill="#9aa7bd" stroke="#555f76" stroke-width="3"/>
      <ellipse cx="40" cy="84" rx="10" ry="5.5" fill="#9aa7bd" stroke="#555f76" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="10" ry="5.5" fill="#9aa7bd" stroke="#555f76" stroke-width="3"/>
      <ellipse cx="50" cy="64" rx="21" ry="19" fill="#aab6ca" stroke="#555f76" stroke-width="3"/>
      <path d="M 40 62 Q 50 56 60 62 M 40 71 Q 50 77 60 71" fill="none" stroke="#7d8aa3" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="50" cy="32" r="20" fill="#aab6ca" stroke="#555f76" stroke-width="3"/>
      <path d="M 38 15 L 44 23 M 50 11 L 50 21 M 62 15 L 56 23" fill="none" stroke="#555f76" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="43" cy="33" rx="3.4" ry="4.6" fill="#20202a"/>
      <circle cx="41.9" cy="31.2" r="1.4" fill="#ffffff"/>
      <ellipse cx="57" cy="33" rx="3.4" ry="4.6" fill="#20202a"/>
      <circle cx="55.9" cy="31.2" r="1.4" fill="#ffffff"/>
      <path d="M 45 42 Q 50 46 55 42" fill="none" stroke="#555f76" stroke-width="2.6" stroke-linecap="round"/>`,

  machopBack: `
      <circle cx="22" cy="66" r="8.5" fill="#aab6ca" stroke="#555f76" stroke-width="3"/>
      <circle cx="78" cy="66" r="8.5" fill="#aab6ca" stroke="#555f76" stroke-width="3"/>
      <ellipse cx="24" cy="56" rx="8.5" ry="10" fill="#9aa7bd" stroke="#555f76" stroke-width="3"/>
      <ellipse cx="76" cy="56" rx="8.5" ry="10" fill="#9aa7bd" stroke="#555f76" stroke-width="3"/>
      <ellipse cx="40" cy="84" rx="10" ry="5.5" fill="#9aa7bd" stroke="#555f76" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="10" ry="5.5" fill="#9aa7bd" stroke="#555f76" stroke-width="3"/>
      <ellipse cx="50" cy="64" rx="21" ry="19" fill="#aab6ca" stroke="#555f76" stroke-width="3"/>
      <path d="M 42 56 Q 50 68 58 56" fill="none" stroke="#7d8aa3" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="50" cy="32" r="20" fill="#aab6ca" stroke="#555f76" stroke-width="3"/>
      <path d="M 38 15 L 44 23 M 50 11 L 50 21 M 62 15 L 56 23" fill="none" stroke="#555f76" stroke-width="3" stroke-linecap="round"/>`,

  // Mew, front view: small pink body, long curled tail, big blue eyes.
  mewFront: `
      <path d="M 50 74 C 66 86 86 84 88 68 C 89 56 78 54 74 63" fill="none" stroke="#b0607f" stroke-width="7" stroke-linecap="round"/>
      <path d="M 50 74 C 66 86 86 84 88 68 C 89 56 78 54 74 63" fill="none" stroke="#f6bcd6" stroke-width="3.6" stroke-linecap="round"/>
      <ellipse cx="40" cy="85" rx="10" ry="6" fill="#f6bcd6" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="60" cy="85" rx="10" ry="6" fill="#f6bcd6" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="50" cy="66" rx="17" ry="16" fill="#f9cfe2" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="50" cy="68" rx="10" ry="10" fill="#fbe3ee" stroke="#d79ab4" stroke-width="2"/>
      <ellipse cx="25" cy="62" rx="6.5" ry="8" fill="#f6bcd6" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="75" cy="62" rx="6.5" ry="8" fill="#f6bcd6" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="33" cy="17" rx="7" ry="12" fill="#f6bcd6" stroke="#b0607f" stroke-width="3" transform="rotate(-18 33 17)"/>
      <ellipse cx="67" cy="17" rx="7" ry="12" fill="#f6bcd6" stroke="#b0607f" stroke-width="3" transform="rotate(18 67 17)"/>
      <circle cx="50" cy="34" r="22" fill="#f9cfe2" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="41" cy="35" rx="5.5" ry="7.5" fill="#2f7fb8"/>
      <circle cx="39.4" cy="32" r="2.2" fill="#ffffff"/>
      <ellipse cx="59" cy="35" rx="5.5" ry="7.5" fill="#2f7fb8"/>
      <circle cx="57.4" cy="32" r="2.2" fill="#ffffff"/>
      <path d="M 45 44 Q 50 48 55 44" fill="none" stroke="#b0607f" stroke-width="2.4" stroke-linecap="round"/>`,

  mewBack: `
      <path d="M 50 74 C 34 86 14 84 12 68 C 11 56 22 54 26 63" fill="none" stroke="#b0607f" stroke-width="7" stroke-linecap="round"/>
      <path d="M 50 74 C 34 86 14 84 12 68 C 11 56 22 54 26 63" fill="none" stroke="#f6bcd6" stroke-width="3.6" stroke-linecap="round"/>
      <ellipse cx="40" cy="85" rx="10" ry="6" fill="#f6bcd6" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="60" cy="85" rx="10" ry="6" fill="#f6bcd6" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="50" cy="66" rx="17" ry="16" fill="#f9cfe2" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="25" cy="62" rx="6.5" ry="8" fill="#f6bcd6" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="75" cy="62" rx="6.5" ry="8" fill="#f6bcd6" stroke="#b0607f" stroke-width="3"/>
      <ellipse cx="33" cy="17" rx="7" ry="12" fill="#f6bcd6" stroke="#b0607f" stroke-width="3" transform="rotate(-18 33 17)"/>
      <ellipse cx="67" cy="17" rx="7" ry="12" fill="#f6bcd6" stroke="#b0607f" stroke-width="3" transform="rotate(18 67 17)"/>
      <circle cx="50" cy="34" r="22" fill="#f9cfe2" stroke="#b0607f" stroke-width="3"/>`,

  // Pikachu, front view: long black-tipped ears, red cheeks, bolt tail.
  pikachuFront: `
      <path d="M 65 72 L 80 62 L 74 52 L 90 40" fill="none" stroke="#b4801b" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M 65 72 L 80 62 L 74 52 L 90 40" fill="none" stroke="#ffd84d" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M 65 72 L 70 68" fill="none" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>
      <path d="M 87 42 L 93 34" fill="none" stroke="#b4801b" stroke-width="12" stroke-linecap="round"/>
      <path d="M 87 42 L 93 34" fill="none" stroke="#ffd84d" stroke-width="7" stroke-linecap="round"/>
      <line x1="41" y1="21" x2="24" y2="2" stroke="#b4801b" stroke-width="14" stroke-linecap="round"/>
      <line x1="41" y1="21" x2="24" y2="2" stroke="#ffd84d" stroke-width="9" stroke-linecap="round"/>
      <line x1="30" y1="8" x2="24" y2="2" stroke="#b4801b" stroke-width="12" stroke-linecap="round"/>
      <line x1="30" y1="8" x2="24" y2="2" stroke="#2e2a24" stroke-width="9" stroke-linecap="round"/>
      <line x1="59" y1="21" x2="76" y2="2" stroke="#b4801b" stroke-width="14" stroke-linecap="round"/>
      <line x1="59" y1="21" x2="76" y2="2" stroke="#ffd84d" stroke-width="9" stroke-linecap="round"/>
      <line x1="70" y1="8" x2="76" y2="2" stroke="#b4801b" stroke-width="12" stroke-linecap="round"/>
      <line x1="70" y1="8" x2="76" y2="2" stroke="#2e2a24" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="40" cy="84" rx="9" ry="5.5" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="9" ry="5.5" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <ellipse cx="50" cy="66" rx="16" ry="16" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <circle cx="27" cy="58" r="7" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <circle cx="73" cy="58" r="7" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <circle cx="50" cy="32" r="21" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <circle cx="33" cy="41" r="5.5" fill="#e8503a"/>
      <circle cx="67" cy="41" r="5.5" fill="#e8503a"/>
      <ellipse cx="43" cy="30" rx="3.6" ry="5" fill="#20202a"/>
      <circle cx="41.8" cy="28" r="1.5" fill="#ffffff"/>
      <ellipse cx="57" cy="30" rx="3.6" ry="5" fill="#20202a"/>
      <circle cx="55.8" cy="28" r="1.5" fill="#ffffff"/>
      <ellipse cx="50" cy="38" rx="1.6" ry="1.2" fill="#20202a"/>
      <path d="M 45 42 Q 47.5 45 50 42 Q 52.5 45 55 42" fill="none" stroke="#b4801b" stroke-width="2.4" stroke-linecap="round"/>`,

  pikachuBack: `
      <path d="M 35 72 L 20 62 L 26 52 L 10 40" fill="none" stroke="#b4801b" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M 35 72 L 20 62 L 26 52 L 10 40" fill="none" stroke="#ffd84d" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M 35 72 L 30 68" fill="none" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>
      <path d="M 13 42 L 7 34" fill="none" stroke="#b4801b" stroke-width="12" stroke-linecap="round"/>
      <path d="M 13 42 L 7 34" fill="none" stroke="#ffd84d" stroke-width="7" stroke-linecap="round"/>
      <line x1="41" y1="21" x2="24" y2="2" stroke="#b4801b" stroke-width="14" stroke-linecap="round"/>
      <line x1="41" y1="21" x2="24" y2="2" stroke="#ffd84d" stroke-width="9" stroke-linecap="round"/>
      <line x1="30" y1="8" x2="24" y2="2" stroke="#b4801b" stroke-width="12" stroke-linecap="round"/>
      <line x1="30" y1="8" x2="24" y2="2" stroke="#2e2a24" stroke-width="9" stroke-linecap="round"/>
      <line x1="59" y1="21" x2="76" y2="2" stroke="#b4801b" stroke-width="14" stroke-linecap="round"/>
      <line x1="59" y1="21" x2="76" y2="2" stroke="#ffd84d" stroke-width="9" stroke-linecap="round"/>
      <line x1="70" y1="8" x2="76" y2="2" stroke="#b4801b" stroke-width="12" stroke-linecap="round"/>
      <line x1="70" y1="8" x2="76" y2="2" stroke="#2e2a24" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="40" cy="84" rx="9" ry="5.5" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="9" ry="5.5" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <ellipse cx="50" cy="66" rx="16" ry="16" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <circle cx="27" cy="58" r="7" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <circle cx="73" cy="58" r="7" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>
      <path d="M 44 56 Q 50 66 56 56" fill="none" stroke="#e8b93a" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="50" cy="32" r="21" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>`,

  // Bulbasaur, front view: teal body, red eyes, two small ears and the green
  // bulb above the head.
  bulbasaurFront: `
      <ellipse cx="50" cy="12" rx="16" ry="11" fill="#7cc85c" stroke="#3f7a2e" stroke-width="3"/>
      <path d="M 50 3 L 50 21 M 38 7 Q 50 12 62 7" fill="none" stroke="#4f9a3a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 36 19 L 30 6 L 44 15 Z" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 64 19 L 70 6 L 56 15 Z" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="38" cy="85" rx="10" ry="5.5" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3"/>
      <ellipse cx="62" cy="85" rx="10" ry="5.5" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3"/>
      <ellipse cx="50" cy="67" rx="18" ry="17" fill="#9ce6c8" stroke="#3f8f70" stroke-width="3"/>
      <ellipse cx="24" cy="62" rx="7" ry="9" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3"/>
      <ellipse cx="76" cy="62" rx="7" ry="9" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3"/>
      <ellipse cx="50" cy="34" rx="21" ry="18" fill="#a4ebcf" stroke="#3f8f70" stroke-width="3"/>
      <circle cx="38" cy="56" r="3" fill="#7cc9ac"/>
      <circle cx="62" cy="56" r="3" fill="#7cc9ac"/>
      <circle cx="50" cy="70" r="3.4" fill="#7cc9ac"/>
      <ellipse cx="41" cy="33" rx="4.2" ry="5.4" fill="#c93b3b"/>
      <circle cx="39.8" cy="31" r="1.5" fill="#ffffff"/>
      <ellipse cx="59" cy="33" rx="4.2" ry="5.4" fill="#c93b3b"/>
      <circle cx="57.8" cy="31" r="1.5" fill="#ffffff"/>
      <path d="M 44 43 Q 50 47 56 43" fill="none" stroke="#3f8f70" stroke-width="2.4" stroke-linecap="round"/>`,

  bulbasaurBack: `
      <ellipse cx="50" cy="46" rx="28" ry="24" fill="#7cc85c" stroke="#3f7a2e" stroke-width="3"/>
      <path d="M 50 24 L 50 68 M 28 40 Q 50 48 72 40 M 30 56 Q 50 62 70 56" fill="none" stroke="#4f9a3a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 36 19 L 30 6 L 44 15 Z" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 64 19 L 70 6 L 56 15 Z" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="38" cy="85" rx="10" ry="5.5" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3"/>
      <ellipse cx="62" cy="85" rx="10" ry="5.5" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3"/>
      <ellipse cx="20" cy="64" rx="7" ry="9" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3"/>
      <ellipse cx="80" cy="64" rx="7" ry="9" fill="#8fdfc0" stroke="#3f8f70" stroke-width="3"/>
      <ellipse cx="50" cy="20" rx="21" ry="14" fill="#a4ebcf" stroke="#3f8f70" stroke-width="3"/>
      <circle cx="41" cy="17" r="2.6" fill="#7cc9ac"/>
      <circle cx="59" cy="17" r="2.6" fill="#7cc9ac"/>`,

  // Tyranitar, front view: dark green rock skin, red belly plate, head spikes.
  tyranitarFront: `
      <path d="M 30 22 L 26 6 L 42 16 Z" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 70 22 L 74 6 L 58 16 Z" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 22 40 L 12 34 L 20 52 Z" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 78 40 L 88 34 L 80 52 Z" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="38" cy="86" rx="11" ry="5.5" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3"/>
      <ellipse cx="62" cy="86" rx="11" ry="5.5" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3"/>
      <ellipse cx="50" cy="67" rx="21" ry="18" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3"/>
      <path d="M 36 62 L 64 62 L 60 82 L 40 82 Z" fill="#c1553f" stroke="#7f2f22" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="24" cy="58" rx="7.5" ry="11" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" transform="rotate(-14 24 58)"/>
      <ellipse cx="76" cy="58" rx="7.5" ry="11" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" transform="rotate(14 76 58)"/>
      <ellipse cx="50" cy="33" rx="22" ry="18" fill="#57a066" stroke="#2f5c39" stroke-width="3"/>
      <path d="M 42 17 L 46 6 L 50 17 L 54 6 L 58 17" fill="#4e8f5c" stroke="#2f5c39" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="41" cy="31" rx="5" ry="6" fill="#f2d24b" stroke="#2f5c39" stroke-width="2"/>
      <ellipse cx="41" cy="31" rx="2" ry="4.4" fill="#20302a"/>
      <ellipse cx="59" cy="31" rx="5" ry="6" fill="#f2d24b" stroke="#2f5c39" stroke-width="2"/>
      <ellipse cx="59" cy="31" rx="2" ry="4.4" fill="#20302a"/>
      <path d="M 40 43 L 60 43 L 56 49 L 52 45 L 48 49 L 44 45 Z" fill="#f4f1e4" stroke="#2f5c39" stroke-width="2.2" stroke-linejoin="round"/>`,

  tyranitarBack: `
      <path d="M 50 70 L 62 84 L 44 86 Z" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 34 20 L 30 6 L 44 16 Z" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 66 20 L 70 6 L 56 16 Z" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 42 17 L 46 7 L 50 17 L 54 7 L 58 17" fill="#4e8f5c" stroke="#2f5c39" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="38" cy="86" rx="11" ry="5.5" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3"/>
      <ellipse cx="62" cy="86" rx="11" ry="5.5" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3"/>
      <ellipse cx="50" cy="66" rx="22" ry="19" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3"/>
      <path d="M 50 48 L 58 58 L 50 68 L 42 58 Z" fill="#3d7a4b" stroke="#2f5c39" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 30 74 L 24 82 L 34 82 Z" fill="#3d7a4b" stroke="#2f5c39" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 70 74 L 76 82 L 66 82 Z" fill="#3d7a4b" stroke="#2f5c39" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="22" cy="60" rx="7.5" ry="11" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" transform="rotate(-14 22 60)"/>
      <ellipse cx="78" cy="60" rx="7.5" ry="11" fill="#4e8f5c" stroke="#2f5c39" stroke-width="3" transform="rotate(14 78 60)"/>
      <ellipse cx="50" cy="24" rx="21" ry="15" fill="#57a066" stroke="#2f5c39" stroke-width="3"/>`,

  // Steelix: a stack of rock segments under a steel head. Front view.
  steelixFront: `
      <path d="M 30 88 L 20 94 L 34 96 Z" fill="#8b9199" stroke="#4b4f57" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="82" rx="19" ry="11" fill="#8b9199" stroke="#4b4f57" stroke-width="3"/>
      <path d="M 78 76 L 90 72 L 80 84 Z" fill="#6f757d" stroke="#4b4f57" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="64" rx="22" ry="12" fill="#9aa0a8" stroke="#4b4f57" stroke-width="3"/>
      <path d="M 20 62 L 8 58 L 18 70 Z" fill="#6f757d" stroke="#4b4f57" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="46" rx="19" ry="11" fill="#8b9199" stroke="#4b4f57" stroke-width="3"/>
      <path d="M 76 44 L 88 38 L 78 50 Z" fill="#6f757d" stroke="#4b4f57" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="27" rx="20" ry="14" fill="#a7adb5" stroke="#4b4f57" stroke-width="3"/>
      <path d="M 36 14 L 50 2 L 64 14 Z" fill="#b9c0c8" stroke="#4b4f57" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 34 34 L 66 34 L 60 44 L 54 38 L 50 44 L 46 38 L 40 44 Z" fill="#f0f2f4" stroke="#4b4f57" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="41" cy="24" rx="4.6" ry="5" fill="#c0392b" stroke="#4b4f57" stroke-width="1.8"/>
      <ellipse cx="59" cy="24" rx="4.6" ry="5" fill="#c0392b" stroke="#4b4f57" stroke-width="1.8"/>
      <ellipse cx="38" cy="90" rx="8" ry="5" fill="#9aa0a8" stroke="#4b4f57" stroke-width="2.4"/>
      <ellipse cx="62" cy="90" rx="8" ry="5" fill="#9aa0a8" stroke="#4b4f57" stroke-width="2.4"/>`,

  // Steelix, back view: the same segments with the tail toward the camera.
  steelixBack: `
      <path d="M 70 88 L 80 94 L 66 96 Z" fill="#8b9199" stroke="#4b4f57" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="82" rx="19" ry="11" fill="#8b9199" stroke="#4b4f57" stroke-width="3"/>
      <ellipse cx="50" cy="64" rx="22" ry="12" fill="#9aa0a8" stroke="#4b4f57" stroke-width="3"/>
      <path d="M 80 62 L 92 58 L 82 70 Z" fill="#6f757d" stroke="#4b4f57" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="46" rx="19" ry="11" fill="#8b9199" stroke="#4b4f57" stroke-width="3"/>
      <path d="M 24 44 L 12 38 L 22 50 Z" fill="#6f757d" stroke="#4b4f57" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="27" rx="20" ry="14" fill="#a7adb5" stroke="#4b4f57" stroke-width="3"/>
      <path d="M 36 14 L 50 2 L 64 14 Z" fill="#b9c0c8" stroke="#4b4f57" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 50 34 L 56 42 L 50 50 L 44 42 Z" fill="#8b9199" stroke="#4b4f57" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="38" cy="90" rx="8" ry="5" fill="#9aa0a8" stroke="#4b4f57" stroke-width="2.4"/>
      <ellipse cx="62" cy="90" rx="8" ry="5" fill="#9aa0a8" stroke="#4b4f57" stroke-width="2.4"/>`,

  // Vulpix, front view: a small fox with six curled tails, a cream face and muzzle.
  vulpixFront: `
      <path d="M 34 70 C 14 74 4 58 14 46 C 20 39 30 43 26 52" fill="none" stroke="#7a3a17" stroke-width="10" stroke-linecap="round"/>
      <path d="M 34 70 C 14 74 4 58 14 46 C 20 39 30 43 26 52" fill="none" stroke="#e8874a" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 66 70 C 86 74 96 58 86 46 C 80 39 70 43 74 52" fill="none" stroke="#7a3a17" stroke-width="10" stroke-linecap="round"/>
      <path d="M 66 70 C 86 74 96 58 86 46 C 80 39 70 43 74 52" fill="none" stroke="#e8874a" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 40 76 C 24 84 12 78 14 66" fill="none" stroke="#7a3a17" stroke-width="9" stroke-linecap="round"/>
      <path d="M 40 76 C 24 84 12 78 14 66" fill="none" stroke="#d9733c" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M 60 76 C 76 84 88 78 86 66" fill="none" stroke="#7a3a17" stroke-width="9" stroke-linecap="round"/>
      <path d="M 60 76 C 76 84 88 78 86 66" fill="none" stroke="#d9733c" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M 37 20 L 31 3 L 47 15 Z" fill="#d9733c" stroke="#7a3a17" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 63 20 L 69 3 L 53 15 Z" fill="#d9733c" stroke="#7a3a17" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 38 17 L 35 8 L 44 15 Z" fill="#f6dfc0"/>
      <path d="M 62 17 L 65 8 L 56 15 Z" fill="#f6dfc0"/>
      <ellipse cx="40" cy="85" rx="9" ry="5.5" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <ellipse cx="60" cy="85" rx="9" ry="5.5" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <ellipse cx="50" cy="67" rx="18" ry="17" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <ellipse cx="50" cy="71" rx="10" ry="11" fill="#f6dfc0" stroke="#c9a77c" stroke-width="2"/>
      <circle cx="27" cy="62" r="7" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <circle cx="73" cy="62" r="7" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <circle cx="50" cy="33" r="20" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <path d="M 40 26 Q 50 20 60 26 Q 62 38 50 38 Q 38 38 40 26 Z" fill="#f6dfc0"/>
      <ellipse cx="51" cy="41" rx="9" ry="6" fill="#f6dfc0" stroke="#c9a77c" stroke-width="2"/>
      <ellipse cx="41" cy="32" rx="3.6" ry="4.8" fill="#5a2a12"/>
      <circle cx="39.9" cy="30.2" r="1.4" fill="#ffffff"/>
      <ellipse cx="59" cy="32" rx="3.6" ry="4.8" fill="#5a2a12"/>
      <circle cx="57.9" cy="30.2" r="1.4" fill="#ffffff"/>
      <circle cx="51" cy="38" r="2.2" fill="#3a2418"/>
      <path d="M 47 45 Q 51 48 55 45" fill="none" stroke="#7a3a17" stroke-width="2.2" stroke-linecap="round"/>`,

  // Vulpix, back view: the six tails fill the frame and the head shows the ears.
  vulpixBack: `
      <path d="M 34 66 C 12 66 4 48 16 38 C 24 32 32 40 26 48" fill="none" stroke="#7a3a17" stroke-width="10" stroke-linecap="round"/>
      <path d="M 34 66 C 12 66 4 48 16 38 C 24 32 32 40 26 48" fill="none" stroke="#e8874a" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 66 66 C 88 66 96 48 84 38 C 76 32 68 40 74 48" fill="none" stroke="#7a3a17" stroke-width="10" stroke-linecap="round"/>
      <path d="M 66 66 C 88 66 96 48 84 38 C 76 32 68 40 74 48" fill="none" stroke="#e8874a" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 30 90 C 10 90 6 74 20 68" fill="none" stroke="#7a3a17" stroke-width="9" stroke-linecap="round"/>
      <path d="M 30 90 C 10 90 6 74 20 68" fill="none" stroke="#d9733c" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M 70 90 C 90 90 94 74 80 68" fill="none" stroke="#7a3a17" stroke-width="9" stroke-linecap="round"/>
      <path d="M 70 90 C 90 90 94 74 80 68" fill="none" stroke="#d9733c" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M 37 20 L 31 3 L 47 15 Z" fill="#d9733c" stroke="#7a3a17" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 63 20 L 69 3 L 53 15 Z" fill="#d9733c" stroke="#7a3a17" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="40" cy="85" rx="9" ry="5.5" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <ellipse cx="60" cy="85" rx="9" ry="5.5" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <ellipse cx="50" cy="66" rx="19" ry="18" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <circle cx="26" cy="62" r="7" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <circle cx="74" cy="62" r="7" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>
      <circle cx="50" cy="32" r="20" fill="#d9733c" stroke="#7a3a17" stroke-width="3"/>`,

  // Oddish, front view: a round blue body under a fan of green leaves.
  oddishFront: `
      <path d="M 50 46 C 34 44 26 30 30 16 C 38 20 46 30 50 46 Z" fill="#5aa34a" stroke="#2f6b28" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 50 46 C 66 44 74 30 70 16 C 62 20 54 30 50 46 Z" fill="#5aa34a" stroke="#2f6b28" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 50 46 C 44 32 46 16 54 4 C 60 16 58 32 50 46 Z" fill="#6cbb58" stroke="#2f6b28" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 50 46 L 50 20" fill="none" stroke="#3f8a34" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="34" cy="86" rx="10" ry="5.5" fill="#5b6fbf" stroke="#2f3d75" stroke-width="3"/>
      <ellipse cx="66" cy="86" rx="10" ry="5.5" fill="#5b6fbf" stroke="#2f3d75" stroke-width="3"/>
      <circle cx="50" cy="66" r="23" fill="#5b6fbf" stroke="#2f3d75" stroke-width="3"/>
      <circle cx="39" cy="62" r="3.4" fill="#42518f"/>
      <circle cx="61" cy="62" r="3.4" fill="#42518f"/>
      <ellipse cx="40" cy="58" rx="4.6" ry="5.6" fill="#c8342f"/>
      <circle cx="38.7" cy="56" r="1.5" fill="#ffffff"/>
      <ellipse cx="60" cy="58" rx="4.6" ry="5.6" fill="#c8342f"/>
      <circle cx="58.7" cy="56" r="1.5" fill="#ffffff"/>
      <path d="M 45 68 Q 50 72 55 68" fill="none" stroke="#2f3d75" stroke-width="2.4" stroke-linecap="round"/>`,

  // Oddish, back view: the leaves and the round back, no face.
  oddishBack: `
      <path d="M 50 46 C 34 44 26 30 30 16 C 38 20 46 30 50 46 Z" fill="#5aa34a" stroke="#2f6b28" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 50 46 C 66 44 74 30 70 16 C 62 20 54 30 50 46 Z" fill="#5aa34a" stroke="#2f6b28" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 50 46 C 44 32 46 16 54 4 C 60 16 58 32 50 46 Z" fill="#6cbb58" stroke="#2f6b28" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="34" cy="86" rx="10" ry="5.5" fill="#5b6fbf" stroke="#2f3d75" stroke-width="3"/>
      <ellipse cx="66" cy="86" rx="10" ry="5.5" fill="#5b6fbf" stroke="#2f3d75" stroke-width="3"/>
      <circle cx="50" cy="66" r="23" fill="#5b6fbf" stroke="#2f3d75" stroke-width="3"/>
      <path d="M 39 60 Q 50 68 61 60" fill="none" stroke="#42518f" stroke-width="2.4" stroke-linecap="round"/>`,

  // Psyduck, front view: a yellow duck with three hairs, a flat stare and a pale beak.
  psyduckFront: `
      <path d="M 42 18 Q 40 4 50 2" fill="none" stroke="#b98f18" stroke-width="4" stroke-linecap="round"/>
      <path d="M 50 17 Q 52 3 60 6" fill="none" stroke="#b98f18" stroke-width="4" stroke-linecap="round"/>
      <path d="M 44 22 Q 34 16 28 22" fill="none" stroke="#b98f18" stroke-width="4" stroke-linecap="round"/>
      <path d="M 30 88 l -10 8 h 20 z M 70 88 l 10 8 h -20 z" fill="#e0b83a" stroke="#b98f18" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="40" cy="86" rx="11" ry="6" fill="#f4cf4a" stroke="#b98f18" stroke-width="3"/>
      <ellipse cx="60" cy="86" rx="11" ry="6" fill="#f4cf4a" stroke="#b98f18" stroke-width="3"/>
      <ellipse cx="50" cy="67" rx="19" ry="17" fill="#f4cf4a" stroke="#b98f18" stroke-width="3"/>
      <ellipse cx="50" cy="71" rx="10" ry="10" fill="#fbe9a8" stroke="#d8bc60" stroke-width="2"/>
      <ellipse cx="24" cy="55" rx="7" ry="9" fill="#f4cf4a" stroke="#b98f18" stroke-width="3" transform="rotate(-20 24 55)"/>
      <ellipse cx="76" cy="55" rx="7" ry="9" fill="#f4cf4a" stroke="#b98f18" stroke-width="3" transform="rotate(20 76 55)"/>
      <circle cx="50" cy="34" r="21" fill="#f4cf4a" stroke="#b98f18" stroke-width="3"/>
      <ellipse cx="41" cy="32" rx="3.2" ry="3.4" fill="#20202a"/>
      <ellipse cx="59" cy="32" rx="3.2" ry="3.4" fill="#20202a"/>
      <ellipse cx="50" cy="41" rx="10" ry="5.4" fill="#efe1bb" stroke="#b9a06a" stroke-width="2"/>
      <path d="M 41 41 Q 50 45 59 41" fill="none" stroke="#b9a06a" stroke-width="1.8" stroke-linecap="round"/>`,

  // Psyduck, back view: the round yellow back, the hairs and a small tail.
  psyduckBack: `
      <path d="M 42 18 Q 40 4 50 2" fill="none" stroke="#b98f18" stroke-width="4" stroke-linecap="round"/>
      <path d="M 50 17 Q 52 3 60 6" fill="none" stroke="#b98f18" stroke-width="4" stroke-linecap="round"/>
      <path d="M 44 22 Q 34 16 28 22" fill="none" stroke="#b98f18" stroke-width="4" stroke-linecap="round"/>
      <path d="M 30 88 l -10 8 h 20 z M 70 88 l 10 8 h -20 z" fill="#e0b83a" stroke="#b98f18" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 50 78 q 14 6 8 14 q -8 2 -8 -14 Z" fill="#e0b83a" stroke="#b98f18" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="40" cy="86" rx="11" ry="6" fill="#f4cf4a" stroke="#b98f18" stroke-width="3"/>
      <ellipse cx="60" cy="86" rx="11" ry="6" fill="#f4cf4a" stroke="#b98f18" stroke-width="3"/>
      <ellipse cx="50" cy="67" rx="19" ry="17" fill="#f4cf4a" stroke="#b98f18" stroke-width="3"/>
      <ellipse cx="24" cy="55" rx="7" ry="9" fill="#f4cf4a" stroke="#b98f18" stroke-width="3" transform="rotate(-20 24 55)"/>
      <ellipse cx="76" cy="55" rx="7" ry="9" fill="#f4cf4a" stroke="#b98f18" stroke-width="3" transform="rotate(20 76 55)"/>
      <circle cx="50" cy="34" r="21" fill="#f4cf4a" stroke="#b98f18" stroke-width="3"/>
      <path d="M 43 44 q 7 5 14 0" fill="none" stroke="#d8bc60" stroke-width="2.2" stroke-linecap="round"/>`,

  // Gengar, front view: the wide grin, the red eyes and the big pointed ears.
  gengarFront: `
      <path d="M 30 44 L 16 22 L 36 30 Z" fill="#a87fb0" stroke="#4b3c90" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 70 44 L 84 22 L 64 30 Z" fill="#a87fb0" stroke="#4b3c90" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 28 64 L 18 58 L 24 70 Z M 72 64 L 82 58 L 76 70 Z" fill="#a87fb0" stroke="#4b3c90" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="38" cy="88" rx="9" ry="5.5" fill="#735e89" stroke="#4b3c90" stroke-width="2.6"/>
      <ellipse cx="62" cy="88" rx="9" ry="5.5" fill="#735e89" stroke="#4b3c90" stroke-width="2.6"/>
      <ellipse cx="50" cy="68" rx="22" ry="21" fill="#8764ad" stroke="#4b3c90" stroke-width="3"/>
      <path d="M 29 66 Q 14 70 16 82 Q 22 84 26 78" fill="#8764ad" stroke="#4b3c90" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 71 66 Q 86 70 84 82 Q 78 84 74 78" fill="#8764ad" stroke="#4b3c90" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="50" cy="38" r="22" fill="#8764ad" stroke="#4b3c90" stroke-width="3"/>
      <ellipse cx="41" cy="35" rx="4.4" ry="5.2" fill="#ec4a5b"/>
      <ellipse cx="59" cy="35" rx="4.4" ry="5.2" fill="#ec4a5b"/>
      <circle cx="39.6" cy="33.2" r="1.6" fill="#ffffff"/>
      <circle cx="57.6" cy="33.2" r="1.6" fill="#ffffff"/>
      <path d="M 29 43 Q 50 60 71 43 Q 62 60 50 60 Q 38 60 29 43 Z" fill="#3b2457" stroke="#4b3c90" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 33 46 L 39 51 L 44 47 L 50 52 L 56 47 L 61 51 L 67 46" fill="none" stroke="#efe9f6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,

  // Gengar, back view: the round purple back, the ears and the head spikes.
  gengarBack: `
      <path d="M 30 44 L 16 22 L 36 30 Z" fill="#9473b4" stroke="#3b2b66" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 70 44 L 84 22 L 64 30 Z" fill="#9473b4" stroke="#3b2b66" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 28 64 L 18 58 L 24 70 Z M 72 64 L 82 58 L 76 70 Z" fill="#9473b4" stroke="#3b2b66" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 40 18 L 44 8 L 50 16 L 56 8 L 60 18" fill="#b48bbd" stroke="#3b2b66" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="38" cy="88" rx="9" ry="5.5" fill="#4a294a" stroke="#3b2b66" stroke-width="2.6"/>
      <ellipse cx="62" cy="88" rx="9" ry="5.5" fill="#4a294a" stroke="#3b2b66" stroke-width="2.6"/>
      <ellipse cx="50" cy="68" rx="22" ry="21" fill="#5a4a9c" stroke="#3b2b66" stroke-width="3"/>
      <path d="M 29 66 Q 14 70 16 82 Q 22 84 26 78" fill="#5a4a9c" stroke="#3b2b66" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 71 66 Q 86 70 84 82 Q 78 84 74 78" fill="#5a4a9c" stroke="#3b2b66" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="50" cy="38" r="22" fill="#5a4a9c" stroke="#3b2b66" stroke-width="3"/>`,

  // Sandshrew, front view: golden scaled body, pale belly, small ears and claws.
  sandshrewFront: `
      <path d="M 66 76 Q 86 82 90 66 Q 80 66 74 72 Z" fill="#f0c34a" stroke="#8a6416" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 32 20 L 28 4 L 44 14 Z" fill="#f0c34a" stroke="#8a6416" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 68 20 L 72 4 L 56 14 Z" fill="#f0c34a" stroke="#8a6416" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="40" cy="85" rx="10" ry="5.5" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <ellipse cx="60" cy="85" rx="10" ry="5.5" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <path d="M 31 87 L 27 92 M 37 88 L 35 93" fill="none" stroke="#f8f2e2" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 69 87 L 73 92 M 63 88 L 65 93" fill="none" stroke="#f8f2e2" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="50" cy="67" rx="20" ry="18" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <ellipse cx="50" cy="70" rx="11" ry="12" fill="#fbe7b0" stroke="#c9a24a" stroke-width="2"/>
      <path d="M 42 65 Q 50 68 58 65 M 41 72 Q 50 75 59 72" fill="none" stroke="#d8b45f" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="26" cy="62" rx="7" ry="8.5" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <ellipse cx="74" cy="62" rx="7" ry="8.5" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <path d="M 22 66 L 18 71 M 27 68 L 25 73" fill="none" stroke="#f8f2e2" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 78 66 L 82 71 M 73 68 L 75 73" fill="none" stroke="#f8f2e2" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="50" cy="33" r="21" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <path d="M 34 23 Q 41 29 48 24 M 52 24 Q 59 29 66 23 M 40 17 Q 47 21 54 17" fill="none" stroke="#c4952c" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="42" cy="34" rx="3.4" ry="4.8" fill="#3a2a12"/>
      <circle cx="40.8" cy="32.2" r="1.4" fill="#ffffff"/>
      <ellipse cx="58" cy="34" rx="3.4" ry="4.8" fill="#3a2a12"/>
      <circle cx="56.8" cy="32.2" r="1.4" fill="#ffffff"/>
      <ellipse cx="50" cy="43" rx="10" ry="6" fill="#fbe7b0" stroke="#c9a24a" stroke-width="2"/>
      <ellipse cx="50" cy="39.5" rx="2" ry="1.5" fill="#3a2a12"/>
      <path d="M 45 45 Q 50 48 55 45" fill="none" stroke="#8a6416" stroke-width="2.2" stroke-linecap="round"/>`,

  // Sandshrew, back view: the brick-patterned back, small ears and tail.
  sandshrewBack: `
      <path d="M 34 76 Q 14 82 10 66 Q 20 66 26 72 Z" fill="#f0c34a" stroke="#8a6416" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 32 20 L 28 4 L 44 14 Z" fill="#f0c34a" stroke="#8a6416" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 68 20 L 72 4 L 56 14 Z" fill="#f0c34a" stroke="#8a6416" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="40" cy="85" rx="10" ry="5.5" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <ellipse cx="60" cy="85" rx="10" ry="5.5" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <ellipse cx="50" cy="67" rx="21" ry="19" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <path d="M 33 60 Q 50 54 67 60 M 30 70 Q 50 65 70 70 M 36 79 Q 50 75 64 79 M 40 54 L 40 84 M 50 51 L 50 86 M 60 54 L 60 84" fill="none" stroke="#c4952c" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="25" cy="63" rx="7" ry="8.5" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <ellipse cx="75" cy="63" rx="7" ry="8.5" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <circle cx="50" cy="33" r="21" fill="#f0c34a" stroke="#8a6416" stroke-width="3"/>
      <path d="M 35 22 Q 42 27 49 23 M 51 23 Q 58 27 65 22 M 41 14 Q 50 19 59 14" fill="none" stroke="#c4952c" stroke-width="2.2" stroke-linecap="round"/>`,

  // Snorunt, front view: a yellow snow hood with an orange rim, a dark face with blue eyes and white jagged teeth, small dark hands and feet.
  snoruntFront: `
      <ellipse cx="36" cy="86" rx="9" ry="5.5" fill="#4b5563" stroke="#1f2937" stroke-width="3"/>
      <ellipse cx="64" cy="86" rx="9" ry="5.5" fill="#4b5563" stroke="#1f2937" stroke-width="3"/>
      <path d="M 50 8 Q 36 30 25 68 Q 20 84 34 86 L 66 86 Q 80 84 75 68 Q 64 30 50 8 Z" fill="#f2d065" stroke="#8a6416" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 50 22 Q 41 42 34 70 Q 32 79 40 80 L 60 80 Q 68 79 66 70 Q 59 42 50 22 Z" fill="#ef7a4a" stroke="#b3492a" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 50 30 Q 42 46 39 68 Q 42 76 50 76 Q 58 76 61 68 Q 58 46 50 30 Z" fill="#374151" stroke="#1f2937" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="44.5" cy="52" rx="2.4" ry="3" fill="#38bdf8"/>
      <ellipse cx="55.5" cy="52" rx="2.4" ry="3" fill="#38bdf8"/>
      <path d="M 40 63 L 60 63 L 58.5 70 L 55.5 66 L 53 71 L 50 66 L 47 71 L 44.5 66 L 41.5 70 Z" fill="#f3f1e7" stroke="#c9c4b0" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="41" cy="79" r="6" fill="#4b5563" stroke="#1f2937" stroke-width="2.6"/>
      <circle cx="59" cy="79" r="6" fill="#4b5563" stroke="#1f2937" stroke-width="2.6"/>
      <path d="M 32 70 Q 31 76 33 80 M 68 70 Q 69 76 67 80" fill="none" stroke="#c9a227" stroke-width="2.2" stroke-linecap="round"/>`,

  // Snorunt, back view: the plain yellow cone with orange-red spots and dark feet.
  snoruntBack: `
      <ellipse cx="36" cy="86" rx="9" ry="5.5" fill="#4b5563" stroke="#1f2937" stroke-width="3"/>
      <ellipse cx="64" cy="86" rx="9" ry="5.5" fill="#4b5563" stroke="#1f2937" stroke-width="3"/>
      <path d="M 50 8 Q 36 30 25 68 Q 20 84 34 86 L 66 86 Q 80 84 75 68 Q 64 30 50 8 Z" fill="#e9c45a" stroke="#8a6416" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="46" cy="40" r="4.6" fill="#ef5a3c"/>
      <circle cx="55" cy="34" r="3.6" fill="#ef5a3c"/>
      <circle cx="57" cy="50" r="4.4" fill="#ef5a3c"/>
      <circle cx="45" cy="55" r="3.4" fill="#ef5a3c"/>
      <path d="M 36 76 L 36 82 M 50 74 L 50 84 M 64 76 L 64 82" fill="none" stroke="#b89434" stroke-width="2.2" stroke-linecap="round"/>`,

  // Misdreavus, front view: a dark teal ghost head with pink-purple hair spikes, yellow eyes with red pupils and a red-pink bead necklace.
  misdreavusFront: `
      <path d="M 36 30 L 28 10 L 45 21 Z" fill="#b84a8c" stroke="#5b2346" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 49 26 L 50 6 L 59 22 Z" fill="#a63f7a" stroke="#5b2346" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 62 28 L 76 9 L 69 30 Z" fill="#b84a8c" stroke="#5b2346" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 26 42 L 10 34 L 30 52 Z" fill="#a63f7a" stroke="#5b2346" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 76 44 L 92 36 L 76 54 Z" fill="#b84a8c" stroke="#5b2346" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 38 70 Q 34 84 28 90 Q 38 88 44 78 Z" fill="#35688a" stroke="#142b3d" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 56 74 Q 62 86 70 90 Q 64 78 62 70 Z" fill="#35688a" stroke="#142b3d" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="50" cy="48" rx="27" ry="24" fill="#33688c" stroke="#142b3d" stroke-width="3"/>
      <path d="M 30 38 Q 48 22 68 36 Q 58 32 50 32 Q 40 32 30 38 Z" fill="#6fa3c4"/>
      <ellipse cx="41" cy="49" rx="5" ry="4.6" fill="#f4c542" stroke="#142b3d" stroke-width="1.8"/>
      <ellipse cx="59" cy="49" rx="5" ry="4.6" fill="#f4c542" stroke="#142b3d" stroke-width="1.8"/>
      <circle cx="41" cy="49" r="2" fill="#c0392b"/>
      <circle cx="59" cy="49" r="2" fill="#c0392b"/>
      <circle cx="40" cy="47.8" r="0.8" fill="#ffffff"/>
      <circle cx="58" cy="47.8" r="0.8" fill="#ffffff"/>
      <circle cx="31" cy="68" r="3.6" fill="#e0559a" stroke="#7a1f4e" stroke-width="1.8"/>
      <circle cx="41" cy="73" r="3.8" fill="#e0559a" stroke="#7a1f4e" stroke-width="1.8"/>
      <circle cx="50" cy="75" r="4" fill="#e0559a" stroke="#7a1f4e" stroke-width="1.8"/>
      <circle cx="59" cy="73" r="3.8" fill="#e0559a" stroke="#7a1f4e" stroke-width="1.8"/>
      <circle cx="69" cy="68" r="3.6" fill="#e0559a" stroke="#7a1f4e" stroke-width="1.8"/>`,

  // Misdreavus, back view: the dark teal back, the pink-purple hair spikes and the lower wisps.
  misdreavusBack: `
      <path d="M 36 30 L 28 10 L 45 21 Z" fill="#b84a8c" stroke="#5b2346" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 50 26 L 51 6 L 60 22 Z" fill="#a63f7a" stroke="#5b2346" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 63 29 L 76 9 L 70 31 Z" fill="#b84a8c" stroke="#5b2346" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 26 42 L 10 34 L 30 52 Z" fill="#a63f7a" stroke="#5b2346" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 76 44 L 92 36 L 76 54 Z" fill="#b84a8c" stroke="#5b2346" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 40 70 Q 34 84 28 90 Q 38 88 45 78 Z" fill="#2e5c7c" stroke="#142b3d" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 58 72 Q 64 86 72 90 Q 66 78 63 68 Z" fill="#2e5c7c" stroke="#142b3d" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="50" cy="48" rx="27" ry="24" fill="#2b5b7c" stroke="#142b3d" stroke-width="3"/>
      <path d="M 30 38 Q 48 22 68 36 Q 58 32 50 32 Q 40 32 30 38 Z" fill="#5b8fb0"/>
      <path d="M 50 28 Q 55 44 50 62" fill="none" stroke="#a63f7a" stroke-width="3" stroke-linecap="round"/>`,

  // Snubbull, front view: pink bulldog head with dark teal floppy ears, a cream muzzle with an underbite, a blue ruff, small arms and tan feet.
  snubbullFront: `
      <path d="M 35 22 Q 14 20 12 38 Q 12 47 24 47 Q 30 38 35 30 Z" fill="#3d4b52" stroke="#1f272b" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 24 27 Q 17 30 18 39 Q 22 40 26 34 Z" fill="#e36a8c"/>
      <path d="M 65 22 Q 86 20 88 38 Q 88 47 76 47 Q 70 38 65 30 Z" fill="#3d4b52" stroke="#1f272b" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 76 27 Q 83 30 82 39 Q 78 40 74 34 Z" fill="#e36a8c"/>
      <ellipse cx="36" cy="89" rx="9" ry="5" fill="#d9852b" stroke="#7c4a16" stroke-width="3"/>
      <ellipse cx="64" cy="89" rx="9" ry="5" fill="#d9852b" stroke="#7c4a16" stroke-width="3"/>
      <path d="M 30 91 l 3 4 M 37 91 l 2 4 M 61 91 l 2 4 M 68 91 l 3 4" fill="none" stroke="#7c4a16" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="50" cy="79" rx="17" ry="12" fill="#f17a9a" stroke="#9d3657" stroke-width="3"/>
      <path d="M 50 74 L 46 78 L 50 82 L 54 78 Z M 38 82 L 36 85 L 39 87 L 41 84 Z M 63 82 L 61 85 L 64 87 L 66 84 Z" fill="#7bb6e8" stroke="#3f7fb5" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M 28 62 Q 32 68 38 65 Q 43 71 50 67 Q 57 71 62 65 Q 68 68 72 62 L 66 76 Q 58 72 50 77 Q 42 72 34 76 Z" fill="#3f8fc9" stroke="#1f4e7a" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="31" cy="75" rx="6.5" ry="4.5" fill="#f17a9a" stroke="#9d3657" stroke-width="3"/>
      <ellipse cx="69" cy="75" rx="6.5" ry="4.5" fill="#f17a9a" stroke="#9d3657" stroke-width="3"/>
      <path d="M 28 32 Q 28 20 50 20 Q 72 20 72 32 Q 72 48 64 55 Q 57 61 50 61 Q 43 61 36 55 Q 28 48 28 32 Z" fill="#f27a9a" stroke="#9d3657" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 31 28 Q 37 24 43 27 M 57 27 Q 63 24 69 28" fill="none" stroke="#9d3657" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="41.5" cy="39" rx="3" ry="3.6" fill="#20202a"/>
      <ellipse cx="58.5" cy="39" rx="3" ry="3.6" fill="#20202a"/>
      <circle cx="40.5" cy="38" r="1.1" fill="#ffffff"/>
      <circle cx="57.5" cy="38" r="1.1" fill="#ffffff"/>
      <ellipse cx="50" cy="50" rx="15" ry="10" fill="#fbd0da" stroke="#9d3657" stroke-width="2.4"/>
      <path d="M 45 44 Q 50 41 55 44 Q 53 48 50 48 Q 47 48 45 44 Z" fill="#2b2f36" stroke="#161a1f" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M 40 53 Q 50 58 60 53" fill="none" stroke="#9d3657" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 45 54 L 45 60 L 48 56 Z M 55 54 L 55 60 L 52 56 Z" fill="#fff8ea" stroke="#b89f8a" stroke-width="1.4" stroke-linejoin="round"/>`,

  // Snubbull, back view: the pink back with blue diamond spots, dark teal ears, blue ruff and tan feet.
  snubbullBack: `
      <path d="M 35 22 Q 14 20 12 38 Q 12 47 24 47 Q 30 38 35 30 Z" fill="#3d4b52" stroke="#1f272b" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 65 22 Q 86 20 88 38 Q 88 47 76 47 Q 70 38 65 30 Z" fill="#3d4b52" stroke="#1f272b" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="36" cy="89" rx="9" ry="5" fill="#d9852b" stroke="#7c4a16" stroke-width="3"/>
      <ellipse cx="64" cy="89" rx="9" ry="5" fill="#d9852b" stroke="#7c4a16" stroke-width="3"/>
      <ellipse cx="50" cy="78" rx="16" ry="12" fill="#e96c8f" stroke="#9d3657" stroke-width="3"/>
      <path d="M 50 72 L 46 76 L 50 80 L 54 76 Z M 37 80 L 35 83 L 38 85 L 40 82 Z M 64 80 L 62 83 L 65 85 L 67 82 Z" fill="#7bb6e8" stroke="#3f7fb5" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M 28 62 Q 32 68 38 65 Q 43 71 50 67 Q 57 71 62 65 Q 68 68 72 62 L 66 76 Q 58 72 50 77 Q 42 72 34 76 Z" fill="#3f8fc9" stroke="#1f4e7a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 33 73 Q 28 77 30 82 Q 36 83 38 77 Z" fill="#e96c8f" stroke="#9d3657" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 67 73 Q 72 77 70 82 Q 64 83 62 77 Z" fill="#e96c8f" stroke="#9d3657" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 28 32 Q 28 20 50 20 Q 72 20 72 32 Q 72 48 64 55 Q 57 60 50 60 Q 43 60 36 55 Q 28 48 28 32 Z" fill="#ef7494" stroke="#9d3657" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 40 28 Q 50 24 60 28" fill="none" stroke="#f9a7bd" stroke-width="3" stroke-linecap="round"/>`,
};

// The foe faces the player, so its Mega Blastoise needs a front view. It follows the
// real look, in the same colours and outline as the back view: a blue body, a brown shell
// with a pale rim on its own right, one big grey cannon over that shoulder, and a cannon
// muzzle on each arm. Inline SVG, like the rest of the art.
window.POCKET_ART.megaBlastoiseFront =
  // The tail, low on his right.
  '<path d="M 78 74 q 14 4 15 -8 q -9 0 -13 5 Z" fill="#4ec3f0" stroke="#15618f" stroke-width="3" stroke-linejoin="round"/>' +
  // The shell sits behind him on his right, brown with a pale rim, as on the back view.
  '<ellipse cx="67" cy="54" rx="27" ry="23" transform="rotate(-18 67 54)" fill="#dfe4ea" stroke="#5a3416" stroke-width="3"/>' +
  '<ellipse cx="67" cy="54" rx="21" ry="17" transform="rotate(-18 67 54)" fill="#9a5f2a" stroke="#5a3416" stroke-width="2.4"/>' +
  '<ellipse cx="67" cy="54" rx="14" ry="11" transform="rotate(-18 67 54)" fill="#b5763a" stroke="#5a3416" stroke-width="2" opacity="0.9"/>' +
  '<path d="M 56 42 q 15 -6 25 5" fill="none" stroke="#5a3416" stroke-width="2.2" opacity="0.6"/>' +
  // The big cannon over his right shoulder, aimed up and away from the player.
  '<g transform="translate(66 48) rotate(-41)">' +
    '<rect x="-10" y="-8" width="20" height="16" rx="5" fill="#9a5f2a" stroke="#5a3416" stroke-width="2.2"/>' +
    '<rect x="-9.5" y="-44" width="19" height="46" rx="9" fill="#5a3416" stroke="#5a3416" stroke-width="2.2"/>' +
    '<rect x="-5" y="-44" width="10" height="46" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
    '<ellipse cx="0" cy="-44" rx="9.5" ry="7" fill="#475569" stroke="#15618f" stroke-width="2.4"/>' +
    '<ellipse cx="0" cy="-44" rx="4.6" ry="3.4" fill="#0f172a"/>' +
  '</g>' +
  // Back arm, on his left, with its cannon toward the player.
  '<g transform="translate(28 66) rotate(-90)">' +
    '<rect x="-7.5" y="-22" width="15" height="22" rx="7" fill="#5a3416" stroke="#5a3416" stroke-width="2"/>' +
    '<rect x="-5" y="-22" width="10" height="22" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
    '<ellipse cx="0" cy="-22" rx="6" ry="5.2" fill="#475569" stroke="#15618f" stroke-width="1.8"/>' +
    '<ellipse cx="0" cy="-22" rx="3" ry="2.6" fill="#0f172a"/>' +
  '</g>' +
  '<ellipse cx="28" cy="66" rx="11" ry="10" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>' +
  // Feet, with white claws.
  '<ellipse cx="36" cy="88" rx="11" ry="6.5" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>' +
  '<ellipse cx="66" cy="88" rx="11" ry="6.5" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>' +
  '<ellipse cx="32" cy="91" rx="3.6" ry="2.1" fill="#eef2f6"/>' +
  '<ellipse cx="39" cy="91" rx="3.6" ry="2.1" fill="#eef2f6"/>' +
  '<ellipse cx="62" cy="91" rx="3.6" ry="2.1" fill="#eef2f6"/>' +
  '<ellipse cx="69" cy="91" rx="3.6" ry="2.1" fill="#eef2f6"/>' +
  // Body and the tan belly plates, in the Squirtle colours.
  '<ellipse cx="48" cy="64" rx="22" ry="22" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>' +
  '<ellipse cx="46" cy="66" rx="14" ry="14" fill="#fbe7a6" stroke="#dfb264" stroke-width="2.2"/>' +
  '<path d="M 35 62 q 11 -5 22 0 M 33 70 q 13 6 26 0" fill="none" stroke="#dfb264" stroke-width="1.8" opacity="0.9"/>' +
  // Front arm, on his right, cannon toward the player.
  '<g transform="translate(72 62) rotate(90)">' +
    '<rect x="-7.5" y="-24" width="15" height="24" rx="7" fill="#5a3416" stroke="#5a3416" stroke-width="2"/>' +
    '<rect x="-5" y="-24" width="10" height="24" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
    '<ellipse cx="0" cy="-24" rx="6" ry="5.2" fill="#475569" stroke="#15618f" stroke-width="1.8"/>' +
    '<ellipse cx="0" cy="-24" rx="3" ry="2.6" fill="#0f172a"/>' +
  '</g>' +
  '<ellipse cx="72" cy="62" rx="11" ry="10" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>' +
  // Head: brow, red eyes, a snout and an open mouth with a red tongue.
  '<circle cx="42" cy="34" r="16" fill="#4ec3f0" stroke="#15618f" stroke-width="3"/>' +
  '<path d="M 29 27 q 13 -8 26 0" fill="none" stroke="#15618f" stroke-width="3.2" stroke-linecap="round"/>' +
  '<ellipse cx="35" cy="33" rx="4" ry="4.8" fill="#a5271b"/>' +
  '<circle cx="33.7" cy="31.2" r="1.5" fill="#ffffff"/>' +
  '<ellipse cx="50" cy="33" rx="4" ry="4.8" fill="#a5271b"/>' +
  '<circle cx="48.7" cy="31.2" r="1.5" fill="#ffffff"/>' +
  '<path d="M 30 40 q 12 -5 24 0" fill="none" stroke="#15618f" stroke-width="2.4" stroke-linecap="round"/>' +
  '<path d="M 33 44 q 9 -3 18 0 q -3 10 -9 10 q -6 0 -9 -10 Z" fill="#7a1f28" stroke="#15618f" stroke-width="2.2" stroke-linejoin="round"/>' +
  '<path d="M 38 50 q 4 3 8 0 q -4 6 -8 0 Z" fill="#e0526a"/>';

/* The visible body of each drawing, as a square viewBox. The box holds the
   longest side of the body plus the same one-pixel pad as the cut files, so a
   drawing fills its box the way a cut file fills its own. Rebuild it with
   `node tools/art-box.cjs --write` after a drawing changes. */
window.POCKET_ART_BOX = {
  charmanderFront: '2.50 8.50 83.50 83.50',
  charmanderBack: '19.75 8.50 83.50 83.50',
  squirtleFront: '1.96 8.50 83.50 83.50',
  squirtleBack: '19.29 8.50 83.50 83.50',
  megaBlastoiseBack: '-1.50 2.00 103.00 103.00',
  machopFront: '8.25 8.50 83.50 83.50',
  machopBack: '8.25 8.50 83.50 83.50',
  mewFront: '8.97 2.88 90.62 90.62',
  mewBack: '0.41 2.88 90.62 90.62',
  pikachuFront: '9.00 -6.00 98.00 98.00',
  pikachuBack: '-7.00 -6.00 98.00 98.00',
  bulbasaurFront: '2.75 -1.50 94.50 94.50',
  bulbasaurBack: '5.25 3.50 89.50 89.50',
  tyranitarFront: '4.75 3.50 90.50 90.50',
  tyranitarBack: '4.75 3.50 90.50 90.50',
  steelixFront: '-0.25 -0.30 98.50 98.50',
  steelixBack: '2.75 -0.30 98.50 98.50',
  vulpixFront: '3.75 0.50 92.50 92.50',
  vulpixBack: '2.50 0.50 95.00 95.00',
  oddishFront: '3.75 1.50 92.50 92.50',
  oddishBack: '3.75 1.50 92.50 92.50',
  psyduckFront: '0.35 -1.00 99.30 99.30',
  psyduckBack: '0.35 -1.00 99.30 99.30',
  gengarFront: '8.85 13.50 82.30 82.30',
  gengarBack: '4.95 5.70 90.10 90.10',
  sandshrewFront: '7.30 1.50 93.70 93.70',
  sandshrewBack: '0.25 1.50 91.50 91.50',
  snoruntFront: '5.75 5.50 88.50 88.50',
  snoruntBack: '5.75 5.50 88.50 88.50',
  misdreavusFront: '6.70 3.70 88.60 88.60',
  misdreavusBack: '6.70 3.70 88.60 88.60',
  snubbullFront: '9.50 16.75 81.00 81.00',
  snubbullBack: '9.50 16.50 81.00 81.00',
  megaBlastoiseFront: '-1.10 -1.39 104.20 104.20',
};
