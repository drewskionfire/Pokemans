'use strict';

/* Character art. Each entry is the inner markup of a 100x100 SVG. */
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
      <circle cx="50" cy="32" r="21" fill="#ffd84d" stroke="#b4801b" stroke-width="3"/>`
};
