/* =========================================================
   Critter Multiply! — Untimed 1–12 Multiplication Adventure
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "critter_multiply_save_v1";

  // ---------------------------------------------------------
  // 12 Adorable Custom SVG Critters (Unlock every 1 hour!)
  // ---------------------------------------------------------
  const CRITTERS = [
    {
      id: "axolotl",
      name: "Pip the Axolotl",
      minutesNeeded: 0,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#d85a8a" stroke-width="5" stroke-linecap="round">
          <line x1="25" y1="45" x2="10" y2="34"/>
          <line x1="22" y1="58" x2="6" y2="58"/>
          <line x1="25" y1="71" x2="11" y2="80"/>
          <line x1="95" y1="45" x2="110" y2="34"/>
          <line x1="98" y1="58" x2="114" y2="58"/>
          <line x1="95" y1="71" x2="109" y2="80"/>
        </g>
        <ellipse cx="60" cy="64" rx="38" ry="34" fill="#ffb3cf" stroke="#e478a2" stroke-width="3"/>
        <ellipse cx="60" cy="74" rx="22" ry="15" fill="#ffd9e8"/>
        <circle cx="44" cy="57" r="5.5" fill="#253652"/>
        <circle cx="76" cy="57" r="5.5" fill="#253652"/>
        <circle cx="46" cy="55" r="2" fill="#fff"/>
        <circle cx="78" cy="55" r="2" fill="#fff"/>
        <ellipse cx="36" cy="66" rx="5.5" ry="3.5" fill="#ff7aa8" opacity="0.65"/>
        <ellipse cx="84" cy="66" rx="5.5" ry="3.5" fill="#ff7aa8" opacity="0.65"/>
        <path d="M51 67 Q60 75 69 67" fill="none" stroke="#253652" stroke-width="3.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "bunny",
      name: "Mochi the Bunny",
      minutesNeeded: 60,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="30" rx="11" ry="25" transform="rotate(-10 42 30)" fill="#fff5e6" stroke="#d9c3a9" stroke-width="3"/>
        <ellipse cx="42" cy="32" rx="5.5" ry="16" transform="rotate(-10 42 32)" fill="#ffc2d1"/>
        <ellipse cx="78" cy="30" rx="11" ry="25" transform="rotate(10 78 30)" fill="#fff5e6" stroke="#d9c3a9" stroke-width="3"/>
        <ellipse cx="78" cy="32" rx="5.5" ry="16" transform="rotate(10 78 32)" fill="#ffc2d1"/>
        <circle cx="60" cy="70" r="34" fill="#fff5e6" stroke="#d9c3a9" stroke-width="3"/>
        <circle cx="46" cy="66" r="5" fill="#253652"/>
        <circle cx="74" cy="66" r="5" fill="#253652"/>
        <circle cx="48" cy="64" r="1.8" fill="#fff"/>
        <circle cx="76" cy="64" r="1.8" fill="#fff"/>
        <ellipse cx="38" cy="75" rx="6" ry="3.5" fill="#ffb3c6" opacity="0.7"/>
        <ellipse cx="82" cy="75" rx="6" ry="3.5" fill="#ffb3c6" opacity="0.7"/>
        <polygon points="56,73 64,73 60,78" fill="#ff8fab"/>
        <path d="M54 81 Q60 86 66 81" fill="none" stroke="#253652" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "fox",
      name: "Rusty the Fox",
      minutesNeeded: 120,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <polygon points="26,52 30,16 54,38" fill="#ff8c42" stroke="#d96722" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="32,46 34,25 48,39" fill="#ffe4cc"/>
        <polygon points="94,52 90,16 66,38" fill="#ff8c42" stroke="#d96722" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="88,46 86,25 72,39" fill="#ffe4cc"/>
        <ellipse cx="60" cy="68" rx="37" ry="32" fill="#ff8c42" stroke="#d96722" stroke-width="3"/>
        <path d="M26 70 Q42 64 60 84 Q78 64 94 70 Q90 98 60 100 Q30 98 26 70 Z" fill="#fff7ee"/>
        <circle cx="45" cy="62" r="5" fill="#253652"/>
        <circle cx="75" cy="62" r="5" fill="#253652"/>
        <circle cx="47" cy="60" r="1.8" fill="#fff"/>
        <circle cx="77" cy="60" r="1.8" fill="#fff"/>
        <ellipse cx="60" cy="74" rx="5.5" ry="4" fill="#253652"/>
        <path d="M53 82 Q60 87 67 82" fill="none" stroke="#253652" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "frog",
      name: "Hopper the Frog",
      minutesNeeded: 180,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="38" cy="40" r="15" fill="#7ae582" stroke="#3eb559" stroke-width="3"/>
        <circle cx="82" cy="40" r="15" fill="#7ae582" stroke="#3eb559" stroke-width="3"/>
        <ellipse cx="60" cy="70" rx="39" ry="30" fill="#7ae582" stroke="#3eb559" stroke-width="3"/>
        <ellipse cx="60" cy="80" rx="26" ry="15" fill="#d8f9c8"/>
        <circle cx="38" cy="40" r="8" fill="#fff"/>
        <circle cx="82" cy="40" r="8" fill="#fff"/>
        <circle cx="39" cy="40" r="4.5" fill="#253652"/>
        <circle cx="81" cy="40" r="4.5" fill="#253652"/>
        <circle cx="40.5" cy="38.5" r="1.6" fill="#fff"/>
        <circle cx="82.5" cy="38.5" r="1.6" fill="#fff"/>
        <ellipse cx="34" cy="68" rx="6" ry="3.5" fill="#ff9ebb" opacity="0.7"/>
        <ellipse cx="86" cy="68" rx="6" ry="3.5" fill="#ff9ebb" opacity="0.7"/>
        <path d="M44 71 Q60 83 76 71" fill="none" stroke="#253652" stroke-width="3.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "owl",
      name: "Hoot the Starry Owl",
      minutesNeeded: 240,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <polygon points="30,36 24,18 46,28" fill="#8b7cf6" stroke="#6252cf" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="90,36 96,18 74,28" fill="#8b7cf6" stroke="#6252cf" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="60" cy="66" rx="36" ry="38" fill="#8b7cf6" stroke="#6252cf" stroke-width="3"/>
        <ellipse cx="60" cy="80" rx="22" ry="20" fill="#ede9fe"/>
        <circle cx="45" cy="54" r="13" fill="#fff" stroke="#6252cf" stroke-width="2.5"/>
        <circle cx="75" cy="54" r="13" fill="#fff" stroke="#6252cf" stroke-width="2.5"/>
        <circle cx="46" cy="54" r="6" fill="#253652"/>
        <circle cx="74" cy="54" r="6" fill="#253652"/>
        <circle cx="48" cy="52" r="2.2" fill="#fff"/>
        <circle cx="76" cy="52" r="2.2" fill="#fff"/>
        <polygon points="54,62 66,62 60,72" fill="#ffbe0b" stroke="#d99a00" stroke-width="2" stroke-linejoin="round"/>
        <path d="M51 82 Q55 86 59 82 M61 82 Q65 86 69 82" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "panda",
      name: "Bamboo the Panda",
      minutesNeeded: 300,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="31" cy="34" r="13" fill="#2d3748"/>
        <circle cx="89" cy="34" r="13" fill="#2d3748"/>
        <circle cx="60" cy="64" r="36" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
        <ellipse cx="44" cy="60" rx="11" ry="13" transform="rotate(-14 44 60)" fill="#2d3748"/>
        <ellipse cx="76" cy="60" rx="11" ry="13" transform="rotate(14 76 60)" fill="#2d3748"/>
        <circle cx="45" cy="59" r="3.8" fill="#fff"/>
        <circle cx="75" cy="59" r="3.8" fill="#fff"/>
        <circle cx="46" cy="59" r="1.8" fill="#253652"/>
        <circle cx="74" cy="59" r="1.8" fill="#253652"/>
        <ellipse cx="34" cy="73" rx="6" ry="3.5" fill="#ffb3c6" opacity="0.8"/>
        <ellipse cx="86" cy="73" rx="6" ry="3.5" fill="#ffb3c6" opacity="0.8"/>
        <ellipse cx="60" cy="71" rx="5.5" ry="4" fill="#2d3748"/>
        <path d="M53 78 Q60 84 67 78" fill="none" stroke="#2d3748" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "duck",
      name: "Sunny the Duckling",
      minutesNeeded: 360,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M55 24 Q60 12 66 24 Q72 16 70 28" fill="none" stroke="#f5b700" stroke-width="4" stroke-linecap="round"/>
        <circle cx="60" cy="64" r="36" fill="#ffe156" stroke="#ebb200" stroke-width="3"/>
        <circle cx="45" cy="58" r="5.5" fill="#253652"/>
        <circle cx="75" cy="58" r="5.5" fill="#253652"/>
        <circle cx="47" cy="56" r="2" fill="#fff"/>
        <circle cx="77" cy="56" r="2" fill="#fff"/>
        <ellipse cx="35" cy="68" rx="6" ry="3.5" fill="#ff9e7d" opacity="0.7"/>
        <ellipse cx="85" cy="68" rx="6" ry="3.5" fill="#ff9e7d" opacity="0.7"/>
        <ellipse cx="60" cy="72" rx="14" ry="8" fill="#ff8c42" stroke="#d96722" stroke-width="2.5"/>
        <path d="M52 72 Q60 77 68 72" fill="none" stroke="#a64308" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "octopus",
      name: "Coral the Octopus",
      minutesNeeded: 420,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <g fill="#ff758f" stroke="#d94b68" stroke-width="2.5">
          <ellipse cx="30" cy="92" rx="10" ry="7" transform="rotate(-25 30 92)"/>
          <ellipse cx="48" cy="98" rx="10" ry="7" transform="rotate(-10 48 98)"/>
          <ellipse cx="72" cy="98" rx="10" ry="7" transform="rotate(10 72 98)"/>
          <ellipse cx="90" cy="92" rx="10" ry="7" transform="rotate(25 90 92)"/>
        </g>
        <ellipse cx="60" cy="58" rx="35" ry="34" fill="#ff758f" stroke="#d94b68" stroke-width="3"/>
        <circle cx="45" cy="56" r="6" fill="#253652"/>
        <circle cx="75" cy="56" r="6" fill="#253652"/>
        <circle cx="47" cy="54" r="2.2" fill="#fff"/>
        <circle cx="77" cy="54" r="2.2" fill="#fff"/>
        <ellipse cx="36" cy="66" rx="5.5" ry="3.5" fill="#ffc2d1" opacity="0.8"/>
        <ellipse cx="84" cy="66" rx="5.5" ry="3.5" fill="#ffc2d1" opacity="0.8"/>
        <path d="M51 67 Q60 75 69 67" fill="none" stroke="#253652" stroke-width="3" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "dragon",
      name: "Ember the Baby Dragon",
      minutesNeeded: 480,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <polygon points="34,36 26,16 46,28" fill="#ffd166" stroke="#d9a026" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="86,36 94,16 74,28" fill="#ffd166" stroke="#d9a026" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="60" cy="66" rx="36" ry="34" fill="#4ecdc4" stroke="#2ba39b" stroke-width="3"/>
        <ellipse cx="60" cy="79" rx="22" ry="15" fill="#cbf3f0"/>
        <circle cx="45" cy="58" r="5.5" fill="#253652"/>
        <circle cx="75" cy="58" r="5.5" fill="#253652"/>
        <circle cx="47" cy="56" r="2" fill="#fff"/>
        <circle cx="77" cy="56" r="2" fill="#fff"/>
        <circle cx="53" cy="68" r="2" fill="#2ba39b"/>
        <circle cx="67" cy="68" r="2" fill="#2ba39b"/>
        <path d="M50 75 Q60 82 70 75" fill="none" stroke="#253652" stroke-width="3" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "unicorn",
      name: "Cloud the Unicorn",
      minutesNeeded: 540,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <polygon points="60,8 51,38 69,38" fill="#ffd166" stroke="#e0a400" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="36" cy="40" rx="9" ry="16" transform="rotate(-24 36 40)" fill="#fff" stroke="#d9c9f0" stroke-width="3"/>
        <ellipse cx="84" cy="40" rx="9" ry="16" transform="rotate(24 84 40)" fill="#fff" stroke="#d9c9f0" stroke-width="3"/>
        <circle cx="60" cy="68" r="34" fill="#ffffff" stroke="#d9c9f0" stroke-width="3"/>
        <path d="M36 46 Q48 34 60 44 Q72 34 84 46" fill="none" stroke="#ff8fab" stroke-width="7" stroke-linecap="round"/>
        <circle cx="46" cy="64" r="5" fill="#253652"/>
        <circle cx="74" cy="64" r="5" fill="#253652"/>
        <circle cx="48" cy="62" r="1.8" fill="#fff"/>
        <circle cx="76" cy="62" r="1.8" fill="#fff"/>
        <ellipse cx="38" cy="74" rx="6" ry="3.5" fill="#ffb3c6" opacity="0.75"/>
        <ellipse cx="82" cy="74" rx="6" ry="3.5" fill="#ffb3c6" opacity="0.75"/>
        <path d="M52 77 Q60 83 68 77" fill="none" stroke="#253652" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "penguin",
      name: "Pebble the Penguin",
      minutesNeeded: 600,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="60" cy="64" rx="36" ry="38" fill="#3a506b" stroke="#253652" stroke-width="3"/>
        <path d="M32 68 Q34 42 50 48 Q60 54 70 48 Q86 42 88 68 Q88 96 60 98 Q32 96 32 68 Z" fill="#ffffff"/>
        <circle cx="46" cy="58" r="5" fill="#253652"/>
        <circle cx="74" cy="58" r="5" fill="#253652"/>
        <circle cx="48" cy="56" r="1.8" fill="#fff"/>
        <circle cx="76" cy="56" r="1.8" fill="#fff"/>
        <ellipse cx="38" cy="67" rx="5.5" ry="3.2" fill="#ffb3c6" opacity="0.75"/>
        <ellipse cx="82" cy="67" rx="5.5" ry="3.2" fill="#ffb3c6" opacity="0.75"/>
        <polygon points="52,65 68,65 60,76" fill="#ff9f1c" stroke="#d97b00" stroke-width="2" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: "spacecat",
      name: "Cosmo the Space Cat",
      minutesNeeded: 660,
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <polygon points="28,50 32,20 52,38" fill="#c7b8ff" stroke="#8a74e8" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="92,50 88,20 68,38" fill="#c7b8ff" stroke="#8a74e8" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="60" cy="66" r="35" fill="#c7b8ff" stroke="#8a74e8" stroke-width="3"/>
        <circle cx="46" cy="63" r="5.5" fill="#253652"/>
        <circle cx="74" cy="63" r="5.5" fill="#253652"/>
        <circle cx="48" cy="61" r="2" fill="#fff"/>
        <circle cx="76" cy="61" r="2" fill="#fff"/>
        <polygon points="56,70 64,70 60,75" fill="#ff8fab"/>
        <path d="M52 78 Q56 82 60 78 Q64 82 68 78" fill="none" stroke="#253652" stroke-width="2.6" stroke-linecap="round"/>
        <polygon points="60,36 62.5,42 69,42.5 64,46.5 65.5,53 60,49.5 54.5,53 56,46.5 51,42.5 57.5,42" fill="#ffca3a"/>
      </svg>`
    }
  ];

  const DOT_COLORS = [
    "#ff7b54",
    "#4ea8de",
    "#38c172",
    "#a864fd",
    "#ff9f1c",
    "#f15bb5",
    "#00bbf9",
    "#00c49a",
    "#ff6b6b",
    "#6c63ff",
    "#f4a261",
    "#2ec4b6"
  ];

  const PRAISE_MESSAGES = [
    "Awesome job! You nailed it! ⭐",
    "Woohoo! Your math brain is shining! ✨",
    "Superstar! Way to go! 🌟",
    "Yes! You figured it out! 🎉",
    "Brilliant! Keep having fun! 🎈",
    "High five! That's spot on! 🙌",
    "Amazing work! Your critter buddy is cheering! 🐾"
  ];

  const ENCOURAGE_MESSAGES = [
    "Not quite yet — give it another try! You've got this!",
    "Good try! Want to tap the Visual Helper 💡 to see the groups?",
    "Almost there! Take your time and try again.",
    "No worries! Mistakes help our brains grow. Try another one!"
  ];

  const INTRO_MESSAGES = [
    "Take all the time you need. You've got this!",
    "No rush at all! What do you think this one equals?",
    "Let's solve this together! Tap Visual Helper 💡 anytime.",
    "You're doing great! Ready for the next one?"
  ];

  // ---------------------------------------------------------
  // Critter Shop Catalog (Hats, Style, Backdrops, Treats)
  // ---------------------------------------------------------
  const SHOP_ITEMS = [
    // HATS
    {
      id: "hat-party",
      category: "hat",
      name: "Party Hat",
      price: 4,
      desc: "A festive striped cone with a fluffy pom-pom!",
      reaction: "Woohoo! Every math problem is a party now! 🎉",
      layerSvg: `<g>
        <polygon points="40,36 60,-4 80,36" fill="#ff758f" stroke="#d94b68" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M46,24 L74,24 M51,14 L69,14" stroke="#ffca3a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="60" cy="-5" r="7" fill="#ffca3a" stroke="#e0a400" stroke-width="2"/>
      </g>`,
      iconSvg: `<svg viewBox="20 -16 80 65" xmlns="http://www.w3.org/2000/svg">
        <polygon points="40,36 60,-4 80,36" fill="#ff758f" stroke="#d94b68" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M46,24 L74,24 M51,14 L69,14" stroke="#ffca3a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="60" cy="-5" r="7" fill="#ffca3a" stroke="#e0a400" stroke-width="2"/>
      </svg>`
    },
    {
      id: "hat-cap",
      category: "hat",
      name: "Sporty Cap",
      price: 5,
      desc: "A cool red baseball cap for math champs!",
      reaction: "Looking sporty and ready to multiply! 🧢",
      layerSvg: `<g>
        <path d="M32,36 Q36,10 60,10 Q84,10 88,36 Z" fill="#ff595e" stroke="#c9363b" stroke-width="2.5"/>
        <path d="M28,36 Q60,30 96,38 Q92,44 60,41 Q30,41 28,36 Z" fill="#ffca3a" stroke="#d99a00" stroke-width="2.2"/>
        <circle cx="60" cy="10" r="4" fill="#ffca3a"/>
      </g>`,
      iconSvg: `<svg viewBox="20 0 84 54" xmlns="http://www.w3.org/2000/svg">
        <path d="M32,36 Q36,10 60,10 Q84,10 88,36 Z" fill="#ff595e" stroke="#c9363b" stroke-width="2.5"/>
        <path d="M28,36 Q60,30 96,38 Q92,44 60,41 Q30,41 28,36 Z" fill="#ffca3a" stroke="#d99a00" stroke-width="2.2"/>
        <circle cx="60" cy="10" r="4" fill="#ffca3a"/>
      </svg>`
    },
    {
      id: "hat-flower",
      category: "hat",
      name: "Flower Crown",
      price: 6,
      desc: "A sweet wreath of sunny spring daisies!",
      reaction: "Aww, it smells like a sunny meadow! 🌸",
      layerSvg: `<g>
        <path d="M30,36 Q60,24 90,36" fill="none" stroke="#52b788" stroke-width="6" stroke-linecap="round"/>
        <g transform="translate(38,32)"><circle r="6" fill="#ff9ebb"/><circle r="2.6" fill="#ffca3a"/></g>
        <g transform="translate(52,27)"><circle r="6.5" fill="#ffffff" stroke="#e2d9f3" stroke-width="1.5"/><circle r="2.8" fill="#ffca3a"/></g>
        <g transform="translate(68,27)"><circle r="6.5" fill="#a8dadc"/><circle r="2.8" fill="#ffca3a"/></g>
        <g transform="translate(82,32)"><circle r="6" fill="#ffd166"/><circle r="2.6" fill="#ff7b54"/></g>
      </g>`,
      iconSvg: `<svg viewBox="20 12 80 38" xmlns="http://www.w3.org/2000/svg">
        <path d="M30,36 Q60,24 90,36" fill="none" stroke="#52b788" stroke-width="6" stroke-linecap="round"/>
        <g transform="translate(38,32)"><circle r="6" fill="#ff9ebb"/><circle r="2.6" fill="#ffca3a"/></g>
        <g transform="translate(52,27)"><circle r="6.5" fill="#ffffff" stroke="#e2d9f3" stroke-width="1.5"/><circle r="2.8" fill="#ffca3a"/></g>
        <g transform="translate(68,27)"><circle r="6.5" fill="#a8dadc"/><circle r="2.8" fill="#ffca3a"/></g>
        <g transform="translate(82,32)"><circle r="6" fill="#ffd166"/><circle r="2.6" fill="#ff7b54"/></g>
      </svg>`
    },
    {
      id: "hat-chef",
      category: "hat",
      name: "Chef Hat",
      price: 7,
      desc: "A puffy white hat for cooking up math facts!",
      reaction: "Chef reporting for duty! Let's bake some answers! 👨‍🍳",
      layerSvg: `<g>
        <circle cx="44" cy="14" r="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
        <circle cx="60" cy="9" r="15" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
        <circle cx="76" cy="14" r="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
        <rect x="38" y="22" width="44" height="14" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
      </g>`,
      iconSvg: `<svg viewBox="22 -12 76 56" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="14" r="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
        <circle cx="60" cy="9" r="15" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
        <circle cx="76" cy="14" r="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
        <rect x="38" y="22" width="44" height="14" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
      </svg>`
    },
    {
      id: "hat-crown",
      category: "hat",
      name: "Royal Crown",
      price: 8,
      desc: "A shiny golden crown with sparkling jewels!",
      reaction: "Ooh, so fancy! Feeling like multiplication royalty! 👑",
      layerSvg: `<g>
        <polygon points="34,34 38,10 50,22 60,6 70,22 82,10 86,34" fill="#ffca3a" stroke="#d99a00" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="60" cy="24" r="4" fill="#ff595e"/>
        <circle cx="46" cy="26" r="3" fill="#4ea8de"/>
        <circle cx="74" cy="26" r="3" fill="#38c172"/>
      </g>`,
      iconSvg: `<svg viewBox="22 -2 76 46" xmlns="http://www.w3.org/2000/svg">
        <polygon points="34,34 38,10 50,22 60,6 70,22 82,10 86,34" fill="#ffca3a" stroke="#d99a00" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="60" cy="24" r="4" fill="#ff595e"/>
        <circle cx="46" cy="26" r="3" fill="#4ea8de"/>
        <circle cx="74" cy="26" r="3" fill="#38c172"/>
      </svg>`
    },
    {
      id: "hat-wizard",
      category: "hat",
      name: "Wizard Hat",
      price: 10,
      desc: "A starry purple hat for math magic!",
      reaction: "Abracadabra! Watch me solve these times tables! 🧙",
      layerSvg: `<g>
        <ellipse cx="60" cy="34" rx="34" ry="8" fill="#7e3fd6" stroke="#532399" stroke-width="2.5"/>
        <polygon points="38,33 62,-8 82,33" fill="#8b5cf6" stroke="#532399" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="60,8 62,13 67,13.5 63,16.5 64.5,21.5 60,18.5 55.5,21.5 57,16.5 53,13.5 58,13" fill="#ffca3a"/>
      </g>`,
      iconSvg: `<svg viewBox="18 -14 84 62" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="60" cy="34" rx="34" ry="8" fill="#7e3fd6" stroke="#532399" stroke-width="2.5"/>
        <polygon points="38,33 62,-8 82,33" fill="#8b5cf6" stroke="#532399" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="60,8 62,13 67,13.5 63,16.5 64.5,21.5 60,18.5 55.5,21.5 57,16.5 53,13.5 58,13" fill="#ffca3a"/>
      </svg>`
    },

    // STYLE / ACCESSORIES
    {
      id: "acc-bowtie",
      category: "accessory",
      name: "Polka Bow Tie",
      price: 4,
      desc: "A super snazzy bow tie for your buddy!",
      reaction: "How dapper do I look?! Ready to shine! 🎀",
      layerSvg: `<g transform="translate(0, 2)">
        <polygon points="60,92 42,83 42,101" fill="#ff595e" stroke="#c9363b" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="60,92 78,83 78,101" fill="#ff595e" stroke="#c9363b" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="49" cy="92" r="2.2" fill="#fff"/>
        <circle cx="71" cy="92" r="2.2" fill="#fff"/>
        <circle cx="60" cy="92" r="5" fill="#ffca3a" stroke="#d99a00" stroke-width="2"/>
      </g>`,
      iconSvg: `<svg viewBox="32 74 56 36" xmlns="http://www.w3.org/2000/svg">
        <polygon points="60,92 42,83 42,101" fill="#ff595e" stroke="#c9363b" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="60,92 78,83 78,101" fill="#ff595e" stroke="#c9363b" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="49" cy="92" r="2.2" fill="#fff"/>
        <circle cx="71" cy="92" r="2.2" fill="#fff"/>
        <circle cx="60" cy="92" r="5" fill="#ffca3a" stroke="#d99a00" stroke-width="2"/>
      </svg>`
    },
    {
      id: "acc-shades",
      category: "accessory",
      name: "Cool Sunglasses",
      price: 5,
      desc: "Sunny shades for extra-cool math vibes!",
      reaction: "Whoa, too cool for school! 😎",
      layerSvg: `<g>
        <rect x="33" y="51" width="23" height="15" rx="6" fill="#253652" stroke="#ffca3a" stroke-width="2.6"/>
        <rect x="64" y="51" width="23" height="15" rx="6" fill="#253652" stroke="#ffca3a" stroke-width="2.6"/>
        <line x1="56" y1="57" x2="64" y2="57" stroke="#ffca3a" stroke-width="3"/>
        <line x1="38" y1="55" x2="44" y2="61" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
        <line x1="69" y1="55" x2="75" y2="61" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
      </g>`,
      iconSvg: `<svg viewBox="25 42 70 34" xmlns="http://www.w3.org/2000/svg">
        <rect x="33" y="51" width="23" height="15" rx="6" fill="#253652" stroke="#ffca3a" stroke-width="2.6"/>
        <rect x="64" y="51" width="23" height="15" rx="6" fill="#253652" stroke="#ffca3a" stroke-width="2.6"/>
        <line x1="56" y1="57" x2="64" y2="57" stroke="#ffca3a" stroke-width="3"/>
        <line x1="38" y1="55" x2="44" y2="61" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
        <line x1="69" y1="55" x2="75" y2="61" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
      </svg>`
    },
    {
      id: "acc-hearts",
      category: "accessory",
      name: "Heart Glasses",
      price: 6,
      desc: "Sparkly rosy heart-shaped glasses!",
      reaction: "I heart multiplication — and I heart you! 💖",
      layerSvg: `<g>
        <path d="M45,67 C45,67 33,59 33,53 C33,49 36,47 40,47 C42.5,47 44,49 45,51 C46,49 47.5,47 50,47 C54,47 57,49 57,53 C57,59 45,67 45,67 Z" fill="#ff758f" fill-opacity="0.82" stroke="#d94b68" stroke-width="2.4"/>
        <path d="M75,67 C75,67 63,59 63,53 C63,49 66,47 70,47 C72.5,47 74,49 75,51 C76,49 77.5,47 80,47 C84,47 87,49 87,53 C87,59 75,67 75,67 Z" fill="#ff758f" fill-opacity="0.82" stroke="#d94b68" stroke-width="2.4"/>
        <line x1="56" y1="54" x2="64" y2="54" stroke="#d94b68" stroke-width="2.6"/>
      </g>`,
      iconSvg: `<svg viewBox="25 40 70 36" xmlns="http://www.w3.org/2000/svg">
        <path d="M45,67 C45,67 33,59 33,53 C33,49 36,47 40,47 C42.5,47 44,49 45,51 C46,49 47.5,47 50,47 C54,47 57,49 57,53 C57,59 45,67 45,67 Z" fill="#ff758f" fill-opacity="0.85" stroke="#d94b68" stroke-width="2.4"/>
        <path d="M75,67 C75,67 63,59 63,53 C63,49 66,47 70,47 C72.5,47 74,49 75,51 C76,49 77.5,47 80,47 C84,47 87,49 87,53 C87,59 75,67 75,67 Z" fill="#ff758f" fill-opacity="0.85" stroke="#d94b68" stroke-width="2.4"/>
        <line x1="56" y1="54" x2="64" y2="54" stroke="#d94b68" stroke-width="2.6"/>
      </svg>`
    },
    {
      id: "acc-scarf",
      category: "accessory",
      name: "Cozy Scarf",
      price: 6,
      desc: "A warm striped scarf for snuggly study time!",
      reaction: "So soft and cozy! Thanks, friend! 🧣",
      layerSvg: `<g>
        <path d="M32,86 Q60,98 88,86 L86,98 Q60,110 34,98 Z" fill="#4ea8de" stroke="#2d82b7" stroke-width="2.4"/>
        <rect x="68" y="92" width="13" height="20" rx="4" fill="#4ea8de" stroke="#2d82b7" stroke-width="2.4"/>
        <line x1="46" y1="92" x2="46" y2="102" stroke="#ffca3a" stroke-width="4"/>
        <line x1="60" y1="94" x2="60" y2="104" stroke="#ffca3a" stroke-width="4"/>
        <line x1="69" y1="103" x2="80" y2="103" stroke="#ffca3a" stroke-width="4"/>
      </g>`,
      iconSvg: `<svg viewBox="24 76 72 44" xmlns="http://www.w3.org/2000/svg">
        <path d="M32,86 Q60,98 88,86 L86,98 Q60,110 34,98 Z" fill="#4ea8de" stroke="#2d82b7" stroke-width="2.4"/>
        <rect x="68" y="92" width="13" height="20" rx="4" fill="#4ea8de" stroke="#2d82b7" stroke-width="2.4"/>
        <line x1="46" y1="92" x2="46" y2="102" stroke="#ffca3a" stroke-width="4"/>
        <line x1="60" y1="94" x2="60" y2="104" stroke="#ffca3a" stroke-width="4"/>
        <line x1="69" y1="103" x2="80" y2="103" stroke="#ffca3a" stroke-width="4"/>
      </svg>`
    },

    // BACKDROPS
    {
      id: "bg-meadow",
      category: "backdrop",
      name: "Sunny Meadow",
      price: 6,
      desc: "A bright sunny sky and soft green grass!",
      reaction: "What a beautiful sunny day outside! ☀️",
      layerSvg: `<g>
        <circle cx="60" cy="60" r="56" fill="#d9f3ff"/>
        <circle cx="94" cy="22" r="12" fill="#ffca3a"/>
        <path d="M8,84 Q60,64 112,84 A56,56 0 0,1 8,84 Z" fill="#8ce99a"/>
      </g>`,
      iconSvg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#d9f3ff" stroke="#a5dff8" stroke-width="3"/>
        <circle cx="88" cy="30" r="12" fill="#ffca3a"/>
        <path d="M12,84 Q60,64 108,84 A54,54 0 0,1 12,84 Z" fill="#8ce99a"/>
      </svg>`
    },
    {
      id: "bg-rainbow",
      category: "backdrop",
      name: "Rainbow Sky",
      price: 8,
      desc: "A cheerful rainbow arch behind your buddy!",
      reaction: "Look at all those bright rainbow colors! 🌈",
      layerSvg: `<g>
        <circle cx="60" cy="60" r="56" fill="#eef8ff"/>
        <path d="M14,74 A46,46 0 0,1 106,74" fill="none" stroke="#ff7b54" stroke-width="8"/>
        <path d="M22,74 A38,38 0 0,1 98,74" fill="none" stroke="#ffca3a" stroke-width="8"/>
        <path d="M30,74 A30,30 0 0,1 90,74" fill="none" stroke="#38c172" stroke-width="8"/>
        <path d="M38,74 A22,22 0 0,1 82,74" fill="none" stroke="#4ea8de" stroke-width="8"/>
      </g>`,
      iconSvg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#eef8ff" stroke="#cde7fb" stroke-width="3"/>
        <path d="M16,78 A44,44 0 0,1 104,78" fill="none" stroke="#ff7b54" stroke-width="8"/>
        <path d="M24,78 A36,36 0 0,1 96,78" fill="none" stroke="#ffca3a" stroke-width="8"/>
        <path d="M32,78 A28,28 0 0,1 88,78" fill="none" stroke="#38c172" stroke-width="8"/>
        <path d="M40,78 A20,20 0 0,1 80,78" fill="none" stroke="#4ea8de" stroke-width="8"/>
      </svg>`
    },
    {
      id: "bg-galaxy",
      category: "backdrop",
      name: "Starry Galaxy",
      price: 10,
      desc: "A sparkling purple space nebula!",
      reaction: "Blast off! We're exploring the math galaxy! 🚀",
      layerSvg: `<g>
        <circle cx="60" cy="60" r="56" fill="#2d1e5f"/>
        <circle cx="24" cy="30" r="3" fill="#ffca3a"/>
        <circle cx="96" cy="26" r="3.5" fill="#fff"/>
        <circle cx="102" cy="76" r="2.5" fill="#ffca3a"/>
        <circle cx="20" cy="80" r="2.5" fill="#a5f3fc"/>
        <circle cx="44" cy="14" r="2" fill="#f9a8d4"/>
        <circle cx="82" cy="96" r="2.5" fill="#fff"/>
      </g>`,
      iconSvg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#2d1e5f" stroke="#6d52c7" stroke-width="3"/>
        <circle cx="32" cy="36" r="4" fill="#ffca3a"/>
        <circle cx="86" cy="34" r="4.5" fill="#fff"/>
        <circle cx="76" cy="78" r="3.5" fill="#ffca3a"/>
        <circle cx="38" cy="82" r="3" fill="#a5f3fc"/>
        <polygon points="60,42 63,51 72,52 65,58 67,67 60,62 53,67 55,58 48,52 57,51" fill="#ffca3a"/>
      </svg>`
    },

    // YUMMY TREATS (Consumable joy!)
    {
      id: "treat-cookie",
      category: "treat",
      name: "Choco Cookie",
      price: 2,
      desc: "Feed your buddy a warm crunchy cookie!",
      reaction: "Munch, crunch! That cookie was SO yummy! 🍪💕",
      hearts: ["🍪", "💛", "✨"],
      iconSvg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="36" fill="#e6a96b" stroke="#b87b3e" stroke-width="3.5"/>
        <circle cx="36" cy="38" r="5" fill="#5c3a21"/>
        <circle cx="60" cy="34" r="4.5" fill="#5c3a21"/>
        <circle cx="66" cy="56" r="5.5" fill="#5c3a21"/>
        <circle cx="42" cy="64" r="5" fill="#5c3a21"/>
        <circle cx="52" cy="49" r="3.8" fill="#5c3a21"/>
      </svg>`
    },
    {
      id: "treat-cupcake",
      category: "treat",
      name: "Rainbow Cupcake",
      price: 3,
      desc: "A frosted cupcake with sprinkles on top!",
      reaction: "YUM! Best cupcake ever! Thank you!! 🧁💖",
      hearts: ["🧁", "💖", "🌟"],
      iconSvg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <polygon points="28,54 72,54 64,86 36,86" fill="#4ea8de" stroke="#2d82b7" stroke-width="3" stroke-linejoin="round"/>
        <path d="M22,56 Q22,34 38,34 Q42,20 52,22 Q64,20 66,34 Q80,36 78,56 Z" fill="#ff9ebb" stroke="#d94b68" stroke-width="3"/>
        <circle cx="50" cy="20" r="6" fill="#ff595e"/>
        <circle cx="36" cy="44" r="2.5" fill="#ffca3a"/>
        <circle cx="52" cy="40" r="2.5" fill="#38c172"/>
        <circle cx="65" cy="46" r="2.5" fill="#a864fd"/>
      </svg>`
    },
    {
      id: "treat-starberry",
      category: "treat",
      name: "Magic Star Berry",
      price: 4,
      desc: "A glowing berry that makes your buddy sparkle!",
      reaction: "WHOA! I'm sparkling with math superpowers! ✨🍓",
      hearts: ["⭐", "✨", "💜"],
      iconSvg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M50,26 C68,26 78,42 74,60 C70,76 58,86 50,86 C42,86 30,76 26,60 C22,42 32,26 50,26 Z" fill="#a864fd" stroke="#7e3fd6" stroke-width="3"/>
        <path d="M36,28 Q50,14 64,28 Q56,34 50,28 Q44,34 36,28 Z" fill="#38c172" stroke="#249b57" stroke-width="2.5"/>
        <polygon points="50,42 53,51 62,52 55,58 57,67 50,62 43,67 45,58 38,52 47,51" fill="#ffca3a"/>
      </svg>`
    }
  ];

  // ---------------------------------------------------------
  // State & Persistence
  // ---------------------------------------------------------
  let saveData = loadSave();

  let selectedTables = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  let playMode = "choice"; // "choice" | "type"
  let sessionMinutes = 10; // Default 10-minute practice round
  let previousScreen = "home";

  // Active Timed Practice Session State
  let questionQueue = [];
  let currentQuestion = null;
  let lastQuestionKey = "";
  let questionsSolvedInRound = 0;
  let currentSolved = false;
  let currentMissed = false;
  let roundFirstTryWins = 0;
  let roundStarsEarned = 0;
  let roundCoinsEarned = 0;
  let roundTrickyFacts = [];
  let prevUnlockedCount = 1;
  let shopCategory = "all";

  let sessionTotalSec = 600;
  let sessionElapsedSec = 0;
  let sessionTimerId = null;
  let sessionPaused = false;
  let sessionTimeUp = false;

  function loadSave() {
    const fallback = {
      totalStars: 0,
      completedRounds: 0,
      totalPracticeSeconds: 0,
      coins: 5, // Welcome gift so students can try the shop right away!
      tableStars: {},
      activeBuddyId: "axolotl",
      ownedItems: [],
      outfits: {},
      soundOn: true
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const totalStars = Number(parsed.totalStars) || 0;
      const completedRounds = Number(parsed.completedRounds) || 0;
      const totalPracticeSeconds = Number(parsed.totalPracticeSeconds) || 0;
      const coins =
        typeof parsed.coins === "number" && !Number.isNaN(parsed.coins)
          ? parsed.coins
          : totalStars * 2 + 5;
      return {
        totalStars,
        completedRounds,
        totalPracticeSeconds,
        coins,
        tableStars: parsed.tableStars && typeof parsed.tableStars === "object" ? parsed.tableStars : {},
        activeBuddyId: parsed.activeBuddyId || "axolotl",
        ownedItems: Array.isArray(parsed.ownedItems) ? parsed.ownedItems : [],
        outfits: parsed.outfits && typeof parsed.outfits === "object" ? parsed.outfits : {},
        soundOn: parsed.soundOn !== false
      };
    } catch {
      return fallback;
    }
  }

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
    } catch {
      // Ignore storage quota errors
    }
  }

  function formatMinutes(totalMinutes) {
    const mins = Math.max(0, Math.round(totalMinutes));
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    if (hrs === 0) return `${rem} min`;
    if (rem === 0) return `${hrs} ${hrs === 1 ? "hr" : "hrs"}`;
    return `${hrs} ${hrs === 1 ? "hr" : "hrs"} ${rem} min`;
  }

  function getTotalPracticeMinutes() {
    return saveData.totalPracticeSeconds / 60;
  }

  function getUnlockedCritters() {
    const practicedMins = getTotalPracticeMinutes();
    return CRITTERS.filter((c) => practicedMins >= c.minutesNeeded);
  }

  function getActiveBuddy() {
    const unlocked = getUnlockedCritters();
    const found = unlocked.find((c) => c.id === saveData.activeBuddyId);
    return found || unlocked[0];
  }

  function getBuddyOutfit(critterId) {
    if (!saveData.outfits[critterId]) {
      saveData.outfits[critterId] = { hat: null, accessory: null, backdrop: null };
    }
    return saveData.outfits[critterId];
  }

  function extractInnerSvg(svgString) {
    return svgString.replace(/^<svg[^>]*>/i, "").replace(/<\/svg>\s*$/i, "");
  }

  function renderCritterSvg(critter, includeGear = true) {
    const inner = extractInnerSvg(critter.svg);
    if (!includeGear) {
      return `<svg viewBox="0 -14 120 134" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
    }

    const outfit = getBuddyOutfit(critter.id);
    const bgItem = outfit.backdrop ? SHOP_ITEMS.find((i) => i.id === outfit.backdrop) : null;
    const accItem = outfit.accessory ? SHOP_ITEMS.find((i) => i.id === outfit.accessory) : null;
    const hatItem = outfit.hat ? SHOP_ITEMS.find((i) => i.id === outfit.hat) : null;

    return `<svg viewBox="0 -14 120 134" xmlns="http://www.w3.org/2000/svg">
      ${bgItem ? bgItem.layerSvg : ""}
      ${inner}
      ${accItem ? accItem.layerSvg : ""}
      ${hatItem ? hatItem.layerSvg : ""}
    </svg>`;
  }

  // ---------------------------------------------------------
  // Web Audio API Cheerful Sounds
  // ---------------------------------------------------------
  let audioCtx = null;

  function getAudioCtx() {
    if (!saveData.soundOn) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type = "sine", gainPeak = 0.14) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playCorrectSound() {
    playTone(523.25, 0, 0.14, "triangle", 0.16);      // C5
    playTone(659.25, 0.09, 0.14, "triangle", 0.16);   // E5
    playTone(783.99, 0.18, 0.22, "triangle", 0.18);   // G5
  }

  function playGentleRetrySound() {
    playTone(330, 0, 0.12, "sine", 0.09);
    playTone(293.66, 0.09, 0.16, "sine", 0.08);
  }

  function playCelebrateSound() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      playTone(n, i * 0.11, 0.28, "triangle", 0.18);
    });
  }

  function playTapSound() {
    playTone(440, 0, 0.06, "sine", 0.06);
  }

  // ---------------------------------------------------------
  // Confetti Celebration Canvas
  // ---------------------------------------------------------
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");
  let confettiPieces = [];
  let confettiAnimId = null;

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeConfetti);
  resizeConfetti();

  function launchConfetti(count = 45) {
    const colors = ["#ff7b54", "#ffca3a", "#38c172", "#4ea8de", "#a864fd", "#ff758f"];
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.35 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 10,
        vy: -5 - Math.random() * 7,
        size: 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1
      });
    }
    if (!confettiAnimId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces = confettiPieces.filter((p) => p.life > 0.02 && p.y < confettiCanvas.height + 20);
    for (const p of confettiPieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rot += p.vrot;
      p.life -= 0.012;

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      confettiCtx.restore();
    }

    if (confettiPieces.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimId = null;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  // ---------------------------------------------------------
  // DOM Elements
  // ---------------------------------------------------------
  const screens = {
    home: document.getElementById("screen-home"),
    play: document.getElementById("screen-play"),
    celebrate: document.getElementById("screen-celebrate"),
    critters: document.getElementById("screen-critters"),
    shop: document.getElementById("screen-shop")
  };

  const elTotalStars = document.getElementById("total-stars");
  const elTotalCoins = document.getElementById("total-coins");
  const elCritterBadge = document.getElementById("critter-count-badge");
  const elSoundBtn = document.getElementById("btn-sound");
  const elSoundIcon = document.getElementById("sound-icon");
  const elHomeBuddy = document.getElementById("home-buddy-svg");
  const elPlayBuddy = document.getElementById("play-buddy-svg");

  const elShopCoinBalance = document.getElementById("shop-coin-balance");
  const elShopCoinLabel = document.getElementById("shop-coin-label");
  const elShopBuddySvg = document.getElementById("shop-buddy-svg");
  const elShopBuddyName = document.getElementById("shop-buddy-name");
  const elShopSpeech = document.getElementById("shop-speech");
  const elShopHeartsLayer = document.getElementById("shop-hearts-layer");
  const elShopGrid = document.getElementById("shop-grid");
  const shopTabs = document.querySelectorAll(".shop-tab");

  const elTableGrid = document.getElementById("table-grid");
  const elSelectionHint = document.getElementById("selection-hint");
  const presetChips = document.querySelectorAll(".preset-chip:not(.duration-chip)");
  const durationChips = document.querySelectorAll(".duration-chip");
  const modeBtns = document.querySelectorAll(".mode-btn");
  const elStartBtn = document.getElementById("btn-start");

  const elSessionBarFill = document.getElementById("session-bar-fill");
  const elSessionTimeLabel = document.getElementById("session-time-label");
  const elSessionSolvedPill = document.getElementById("session-solved-pill");
  const elPauseBtn = document.getElementById("btn-pause");
  const elResumeBtn = document.getElementById("btn-resume");
  const elPauseBanner = document.getElementById("pause-banner");
  const elWrapUpBanner = document.getElementById("wrap-up-banner");
  const elGameCard = document.querySelector(".game-card");
  const elSpeechBubble = document.getElementById("speech-bubble");
  const elFactorA = document.getElementById("factor-a");
  const elFactorB = document.getElementById("factor-b");
  const elAnswerSlot = document.getElementById("answer-slot");

  const elHintBtn = document.getElementById("btn-hint");
  const elHintPanel = document.getElementById("hint-panel");
  const elHintCaption = document.getElementById("hint-caption");
  const elHintArray = document.getElementById("hint-array");
  const elHintSkip = document.getElementById("hint-skip");

  const elChoiceContainer = document.getElementById("choice-container");
  const elTypeContainer = document.getElementById("type-container");
  const elTypeInput = document.getElementById("type-input");
  const elSubmitType = document.getElementById("btn-submit-type");
  const elNextRow = document.getElementById("next-row");
  const elNextBtn = document.getElementById("btn-next");

  const elCelebrateTitle = document.getElementById("celebrate-title");
  const elCelebrateSubtitle = document.getElementById("celebrate-subtitle");
  const elRoundStarsEarned = document.getElementById("round-stars-earned");
  const elRoundCoinsEarned = document.getElementById("round-coins-earned");
  const elRoundFirstTry = document.getElementById("round-first-try");
  const elUnlockBanner = document.getElementById("unlock-banner");
  const elUnlockSvg = document.getElementById("unlock-critter-svg");
  const elUnlockName = document.getElementById("unlock-critter-name");
  const elNextCritterBox = document.getElementById("next-critter-progress");
  const elNextCritterText = document.getElementById("next-critter-text");
  const elNextCritterFill = document.getElementById("next-critter-fill");
  const elTrickyReview = document.getElementById("tricky-review");
  const elTrickyList = document.getElementById("tricky-list");

  const elCritterGrid = document.getElementById("critter-grid");
  const elCritterProgressText = document.getElementById("critter-progress-text");

  // ---------------------------------------------------------
  // Screen Navigation & Header Updates
  // ---------------------------------------------------------
  function showScreen(name) {
    if (name !== "play") {
      stopSessionTimer();
    }
    Object.entries(screens).forEach(([key, sec]) => {
      sec.classList.toggle("active", key === name);
    });
    if (name !== "critters" && name !== "shop") {
      previousScreen = name;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function refreshHeaderAndBuddies() {
    elTotalStars.textContent = String(saveData.totalStars);
    elTotalCoins.textContent = String(saveData.coins);
    if (elShopCoinBalance) {
      elShopCoinBalance.textContent = String(saveData.coins);
    }
    if (elShopCoinLabel) {
      elShopCoinLabel.textContent = saveData.coins === 1 ? "Coin to Spend" : "Coins to Spend";
    }
    const unlockedCount = getUnlockedCritters().length;
    elCritterBadge.textContent = `${unlockedCount}/${CRITTERS.length}`;

    elSoundIcon.textContent = saveData.soundOn ? "🔊" : "🔇";
    elSoundBtn.setAttribute("aria-pressed", String(saveData.soundOn));

    const buddy = getActiveBuddy();
    const buddyMarkup = renderCritterSvg(buddy, true);
    elHomeBuddy.innerHTML = buddyMarkup;
    elPlayBuddy.innerHTML = buddyMarkup;
    if (elShopBuddySvg) {
      elShopBuddySvg.innerHTML = buddyMarkup;
      elShopBuddyName.textContent = buddy.name;
    }
  }

  // ---------------------------------------------------------
  // Home Screen: 1–12 Table Picker
  // ---------------------------------------------------------
  function renderTableGrid() {
    elTableGrid.innerHTML = "";
    for (let n = 1; n <= 12; n++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "table-btn" + (selectedTables.has(n) ? " selected" : "");
      btn.dataset.table = String(n);
      btn.setAttribute("aria-pressed", String(selectedTables.has(n)));

      const stars = saveData.tableStars[n] || 0;
      const starLabel = stars > 0 ? `⭐ ${stars}` : "×" + n;

      btn.innerHTML = `
        <span class="table-btn-num">×${n}</span>
        <span class="table-btn-stars">${stars > 0 ? `⭐ ${stars}` : "Ready"}</span>
      `;

      btn.addEventListener("click", () => {
        playTapSound();
        if (selectedTables.has(n)) {
          // Keep at least one table selected
          if (selectedTables.size > 1) {
            selectedTables.delete(n);
          }
        } else {
          selectedTables.add(n);
        }
        syncPresetHighlight();
        renderTableGrid();
        updateSelectionHint();
      });

      elTableGrid.appendChild(btn);
    }
    updateSelectionHint();
  }

  function updateSelectionHint() {
    const sorted = Array.from(selectedTables).sort((a, b) => a - b);
    if (sorted.length === 12) {
      elSelectionHint.textContent = "Practicing all times tables from 1 to 12!";
    } else if (sorted.length === 1) {
      elSelectionHint.textContent = `Focusing on the ×${sorted[0]} times table!`;
    } else {
      elSelectionHint.textContent = `Practicing tables: ${sorted.map((n) => "×" + n).join(", ")}`;
    }
  }

  function syncPresetHighlight() {
    const arr = Array.from(selectedTables).sort((a, b) => a - b).join(",");
    presetChips.forEach((chip) => {
      const p = chip.dataset.preset;
      const match =
        (p === "easy" && arr === "1,2,3,4,5") ||
        (p === "mid" && arr === "6,7,8,9") ||
        (p === "hard" && arr === "10,11,12") ||
        (p === "all" && arr === "1,2,3,4,5,6,7,8,9,10,11,12");
      chip.classList.toggle("active", match);
    });
  }

  presetChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      playTapSound();
      const preset = chip.dataset.preset;
      if (preset === "easy") selectedTables = new Set([1, 2, 3, 4, 5]);
      else if (preset === "mid") selectedTables = new Set([6, 7, 8, 9]);
      else if (preset === "hard") selectedTables = new Set([10, 11, 12]);
      else selectedTables = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);

      syncPresetHighlight();
      renderTableGrid();
    });
  });

  durationChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      playTapSound();
      sessionMinutes = Number(chip.dataset.minutes) || 10;
      durationChips.forEach((c) => c.classList.toggle("active", c === chip));
      const labelSpan = elStartBtn.querySelector("span");
      if (labelSpan) {
        labelSpan.textContent = `Start ${sessionMinutes}-Minute Practice!`;
      }
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      playTapSound();
      playMode = btn.dataset.mode;
      modeBtns.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  // ---------------------------------------------------------
  // Continuous Question Queue (1–12 Facts)
  // ---------------------------------------------------------
  function refillQuestionQueue() {
    const tables = Array.from(selectedTables);
    const pool = [];

    for (const t of tables) {
      for (let other = 1; other <= 12; other++) {
        const flip = Math.random() < 0.5;
        const a = flip ? other : t;
        const b = flip ? t : other;
        pool.push({ a, b, answer: a * b, table: t });
      }
    }

    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    questionQueue.push(...pool);
  }

  function pullNextQuestion() {
    if (questionQueue.length < 3) {
      refillQuestionQueue();
    }
    let next = questionQueue.shift();
    let key = `${Math.min(next.a, next.b)}x${Math.max(next.a, next.b)}`;

    // Avoid repeating the exact same fact back-to-back
    if (key === lastQuestionKey && questionQueue.length > 0) {
      questionQueue.push(next);
      next = questionQueue.shift();
      key = `${Math.min(next.a, next.b)}x${Math.max(next.a, next.b)}`;
    }
    lastQuestionKey = key;
    return next;
  }

  function generateChoices(a, b, correct) {
    const set = new Set([correct]);
    const candidates = [
      a * (b + 1),
      a * Math.max(1, b - 1),
      (a + 1) * b,
      Math.max(1, a - 1) * b,
      correct + a,
      correct - a,
      correct + b,
      correct - b,
      correct + 2,
      correct - 2,
      correct + 10,
      correct - 10,
      a + b
    ].filter((val) => val > 0 && val !== correct && val <= 156);

    // Shuffle candidates
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }

    for (const c of candidates) {
      set.add(c);
      if (set.size === 4) break;
    }

    // Ensure 4 choices always
    let offset = 1;
    while (set.size < 4) {
      if (correct + offset > 0) set.add(correct + offset);
      offset++;
    }

    const arr = Array.from(set);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // ---------------------------------------------------------
  // Calm Practice Timer & Gameplay
  // ---------------------------------------------------------
  function stopSessionTimer() {
    if (sessionTimerId) {
      clearInterval(sessionTimerId);
      sessionTimerId = null;
      persistSave();
    }
  }

  function updateSessionUI() {
    const pct = Math.min(100, Math.round((sessionElapsedSec / sessionTotalSec) * 100));
    elSessionBarFill.style.width = `${pct}%`;

    const remainingSec = Math.max(0, sessionTotalSec - sessionElapsedSec);
    if (sessionTimeUp || remainingSec === 0) {
      elSessionTimeLabel.textContent = "Final problem!";
    } else if (remainingSec < 60) {
      elSessionTimeLabel.textContent = "Almost done!";
    } else {
      const minsLeft = Math.ceil(remainingSec / 60);
      elSessionTimeLabel.textContent = `${minsLeft} min left`;
    }

    elSessionSolvedPill.textContent = `⭐ ${questionsSolvedInRound} solved`;
  }

  function setSessionPaused(paused) {
    sessionPaused = paused;
    elPauseBanner.classList.toggle("hidden", !paused);
    elGameCard.classList.toggle("is-paused", paused);
    elPauseBtn.textContent = paused ? "▶️ Resume" : "⏸️ Pause";
    if (paused) persistSave();
  }

  function startSessionTimer() {
    stopSessionTimer();
    sessionTimerId = setInterval(() => {
      if (sessionPaused || sessionTimeUp) return;
      sessionElapsedSec += 1;
      saveData.totalPracticeSeconds += 1;

      if (sessionElapsedSec % 5 === 0) {
        persistSave();
        refreshHeaderAndBuddies();
      }

      if (sessionElapsedSec >= sessionTotalSec) {
        sessionTimeUp = true;
        stopSessionTimer();
        elWrapUpBanner.textContent = `🌟 Awesome ${sessionMinutes} minutes! Finish this last problem to collect your round rewards!`;
        if (currentSolved) {
          elNextBtn.textContent = "See My Rewards! 🎉";
        } else {
          elWrapUpBanner.classList.remove("hidden");
        }
      }
      updateSessionUI();
    }, 1000);
  }

  function startRound() {
    playTapSound();
    questionQueue = [];
    lastQuestionKey = "";
    questionsSolvedInRound = 0;
    roundFirstTryWins = 0;
    roundStarsEarned = 0;
    roundCoinsEarned = 0;
    roundTrickyFacts = [];
    prevUnlockedCount = getUnlockedCritters().length;

    sessionTotalSec = sessionMinutes * 60;
    sessionElapsedSec = 0;
    sessionTimeUp = false;
    setSessionPaused(false);
    elWrapUpBanner.classList.add("hidden");

    refreshHeaderAndBuddies();
    showScreen("play");
    updateSessionUI();
    startSessionTimer();
    renderCurrentQuestion();
  }

  function setSpeech(text, tone = "neutral") {
    elSpeechBubble.textContent = text;
    elSpeechBubble.classList.remove("success", "encourage");
    if (tone === "success") elSpeechBubble.classList.add("success");
    if (tone === "encourage") elSpeechBubble.classList.add("encourage");
  }

  function renderCurrentQuestion() {
    const q = pullNextQuestion();
    currentQuestion = q;
    currentSolved = false;
    currentMissed = false;

    updateSessionUI();

    elFactorA.textContent = String(q.a);
    elFactorB.textContent = String(q.b);
    elAnswerSlot.textContent = "?";
    elAnswerSlot.classList.remove("solved");

    // Reset Hint Panel
    elHintPanel.classList.add("hidden");
    elHintBtn.innerHTML = `<span aria-hidden="true">💡</span> Show Visual Helper`;
    buildVisualHint(q.a, q.b);

    // Reset Next Button
    elNextRow.classList.add("hidden");

    const introMsg = INTRO_MESSAGES[questionsSolvedInRound % INTRO_MESSAGES.length];
    setSpeech(introMsg, "neutral");

    if (playMode === "choice") {
      elChoiceContainer.classList.remove("hidden");
      elTypeContainer.classList.add("hidden");
      renderChoiceButtons(q);
    } else {
      elChoiceContainer.classList.add("hidden");
      elTypeContainer.classList.remove("hidden");
      elTypeInput.value = "";
      elTypeInput.disabled = false;
      elSubmitType.disabled = false;
      setTimeout(() => elTypeInput.focus(), 60);
    }
  }

  function renderChoiceButtons(q) {
    const choices = generateChoices(q.a, q.b, q.answer);
    elChoiceContainer.innerHTML = "";

    choices.forEach((val) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = String(val);

      btn.addEventListener("click", () => {
        if (currentSolved) return;
        if (val === q.answer) {
          btn.classList.add("correct");
          // Disable all choice buttons
          elChoiceContainer.querySelectorAll(".choice-btn").forEach((b) => {
            b.disabled = true;
          });
          handleCorrectAnswer(q);
        } else {
          btn.classList.add("tried");
          btn.disabled = true;
          handleWrongAttempt(q);
        }
      });

      elChoiceContainer.appendChild(btn);
    });
  }

  function buildVisualHint(a, b) {
    elHintCaption.textContent = `${a} ${a === 1 ? "group" : "groups"} of ${b}:`;
    elHintArray.innerHTML = "";

    const dotSize = b > 9 || a > 9 ? 12 : 16;

    for (let r = 0; r < a; r++) {
      const row = document.createElement("div");
      row.className = "hint-row";

      const label = document.createElement("span");
      label.className = "hint-row-label";
      label.textContent = `${r + 1}.`;
      row.appendChild(label);

      const color = DOT_COLORS[r % DOT_COLORS.length];
      for (let c = 0; c < b; c++) {
        const dot = document.createElement("span");
        dot.className = "hint-dot";
        dot.style.backgroundColor = color;
        dot.style.width = `${dotSize}px`;
        dot.style.height = `${dotSize}px`;
        row.appendChild(dot);
      }

      elHintArray.appendChild(row);
    }

    // Repeated addition prompt (helps students count without immediately spoiling)
    const addParts = Array(a).fill(String(b)).join(" + ");
    elHintSkip.textContent = `Add ${b} ${a} ${a === 1 ? "time" : "times"}: ${addParts}`;
  }

  function handleCorrectAnswer(q) {
    currentSolved = true;
    playCorrectSound();
    launchConfetti(32);

    elAnswerSlot.textContent = String(q.answer);
    elAnswerSlot.classList.add("solved");

    // Happy buddy jump
    elPlayBuddy.classList.remove("happy-jump");
    void elPlayBuddy.offsetWidth;
    elPlayBuddy.classList.add("happy-jump");

    // Award star + shop coins (every solved problem earns rewards!)
    const coinsWon = currentMissed ? 2 : 3;
    saveData.totalStars += 1;
    saveData.coins += coinsWon;
    saveData.tableStars[q.table] = (saveData.tableStars[q.table] || 0) + 1;
    questionsSolvedInRound += 1;
    roundStarsEarned += 1;
    roundCoinsEarned += coinsWon;

    if (!currentMissed) {
      roundFirstTryWins += 1;
    }

    persistSave();
    refreshHeaderAndBuddies();
    updateSessionUI();

    const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
    setSpeech(`${praise} (${q.a} × ${q.b} = ${q.answer}) +${coinsWon} 🪙`, "success");

    // Update next button text
    elNextBtn.textContent = sessionTimeUp ? "See My Rewards! 🎉" : "Next Question →";
    elNextRow.classList.remove("hidden");
  }

  function handleWrongAttempt(q) {
    if (!currentMissed) {
      currentMissed = true;
      roundTrickyFacts.push(`${q.a} × ${q.b} = ${q.answer}`);
    }
    playGentleRetrySound();
    const msg = ENCOURAGE_MESSAGES[Math.floor(Math.random() * ENCOURAGE_MESSAGES.length)];
    setSpeech(msg, "encourage");
  }

  function checkTypedAnswer() {
    if (currentSolved || sessionPaused) return;
    const raw = elTypeInput.value.trim();
    if (!raw) return;

    const val = parseInt(raw, 10);
    const q = currentQuestion;

    if (val === q.answer) {
      elTypeInput.disabled = true;
      elSubmitType.disabled = true;
      handleCorrectAnswer(q);
    } else {
      elTypeInput.classList.remove("wiggle");
      void elTypeInput.offsetWidth;
      elTypeInput.classList.add("wiggle");
      elTypeInput.value = "";
      elTypeInput.focus();
      handleWrongAttempt(q);
    }
  }

  function advanceQuestion() {
    playTapSound();
    if (!sessionTimeUp) {
      renderCurrentQuestion();
    } else {
      showCelebrationScreen();
    }
  }

  // ---------------------------------------------------------
  // Celebration Screen
  // ---------------------------------------------------------
  function showCelebrationScreen() {
    stopSessionTimer();
    playCelebrateSound();
    launchConfetti(90);

    // Record completed practice round + bonus 10 shop coins!
    saveData.completedRounds += 1;
    saveData.coins += 10;
    roundCoinsEarned += 10;
    persistSave();
    refreshHeaderAndBuddies();

    elRoundStarsEarned.textContent = `${questionsSolvedInRound} ⭐`;
    elRoundCoinsEarned.textContent = `+${roundCoinsEarned} 🪙`;
    elRoundFirstTry.textContent = `${roundFirstTryWins} / ${questionsSolvedInRound}`;

    const ratio = questionsSolvedInRound > 0 ? roundFirstTryWins / questionsSolvedInRound : 1;
    if (ratio >= 0.9 && questionsSolvedInRound > 0) {
      elCelebrateTitle.textContent = `Awesome ${sessionMinutes}-Minute Practice!`;
      elCelebrateSubtitle.textContent = `You practiced for ${sessionMinutes} minutes and solved ${questionsSolvedInRound} multiplication facts!`;
    } else if (ratio >= 0.65) {
      elCelebrateTitle.textContent = "Superstar Effort!";
      elCelebrateSubtitle.textContent = `You stayed focused for ${sessionMinutes} minutes and completed Round #${saveData.completedRounds}!`;
    } else {
      elCelebrateTitle.textContent = "Awesome Stick-With-It Power!";
      elCelebrateSubtitle.textContent = `You kept trying all ${sessionMinutes} minutes — that's how math muscles grow!`;
    }

    // Check if a new critter was unlocked during this practice time (every 1 hour!)
    const unlockedNow = getUnlockedCritters();
    if (unlockedNow.length > prevUnlockedCount) {
      const newest = unlockedNow[unlockedNow.length - 1];
      elUnlockSvg.innerHTML = renderCritterSvg(newest, false);
      elUnlockName.textContent = newest.name;
      elUnlockBanner.classList.remove("hidden");
      elNextCritterBox.classList.add("hidden");
    } else {
      elUnlockBanner.classList.add("hidden");
      const practicedMins = getTotalPracticeMinutes();
      const nextLocked = CRITTERS.find((c) => practicedMins < c.minutesNeeded);
      if (nextLocked) {
        const prevThreshold = unlockedNow[unlockedNow.length - 1].minutesNeeded;
        const minsLeft = Math.max(1, Math.ceil(nextLocked.minutesNeeded - practicedMins));
        const span = Math.max(1, nextLocked.minutesNeeded - prevThreshold);
        const doneInSpan = Math.max(0, practicedMins - prevThreshold);
        const pct = Math.min(100, Math.round((doneInSpan / span) * 100));

        elNextCritterText.textContent = `🐾 ${formatMinutes(minsLeft)} of practice left until a new critter friend joins your sticker book!`;
        elNextCritterFill.style.width = `${Math.max(8, pct)}%`;
        elNextCritterBox.classList.remove("hidden");
      } else {
        elNextCritterBox.classList.add("hidden");
      }
    }

    // Show facts they practiced extra on
    if (roundTrickyFacts.length > 0) {
      elTrickyList.innerHTML = "";
      roundTrickyFacts.forEach((fact) => {
        const pill = document.createElement("span");
        pill.className = "tricky-pill";
        pill.textContent = fact;
        elTrickyList.appendChild(pill);
      });
      elTrickyReview.classList.remove("hidden");
    } else {
      elTrickyReview.classList.add("hidden");
    }

    renderTableGrid();
    showScreen("celebrate");
  }

  // ---------------------------------------------------------
  // Critter Sticker Book Screen
  // ---------------------------------------------------------
  function renderCritterBook() {
    const unlocked = getUnlockedCritters();
    const activeBuddy = getActiveBuddy();
    const practicedMins = getTotalPracticeMinutes();
    const practicedLabel =
      saveData.totalPracticeSeconds > 0 && practicedMins < 1
        ? "< 1 min practiced"
        : `${formatMinutes(Math.floor(practicedMins))} practiced`;

    elCritterProgressText.textContent = `${unlocked.length} of ${CRITTERS.length} Critters • ${practicedLabel}`;

    elCritterGrid.innerHTML = "";

    CRITTERS.forEach((critter) => {
      const isUnlocked = practicedMins >= critter.minutesNeeded;
      const isActive = isUnlocked && activeBuddy.id === critter.id;

      const tile = document.createElement("div");
      tile.className = "critter-tile " + (isUnlocked ? "unlocked" : "locked") + (isActive ? " active-buddy" : "");

      const minsLeft = Math.max(1, Math.ceil(critter.minutesNeeded - practicedMins));
      const statusText = isActive
        ? "Your Study Buddy!"
        : isUnlocked
        ? "Tap to choose buddy"
        : `Unlock at ${formatMinutes(critter.minutesNeeded)} (${formatMinutes(minsLeft)} left)`;

      tile.innerHTML = `
        ${isActive ? `<span class="active-tag">Buddy ★</span>` : ""}
        <div class="critter-tile-svg">${renderCritterSvg(critter, isUnlocked)}</div>
        <div class="critter-tile-name">${isUnlocked ? critter.name : "Mystery Critter"}</div>
        <div class="critter-tile-status">${statusText}</div>
      `;

      if (isUnlocked) {
        tile.setAttribute("role", "button");
        tile.tabIndex = 0;
        const choose = () => {
          playCorrectSound();
          saveData.activeBuddyId = critter.id;
          persistSave();
          refreshHeaderAndBuddies();
          renderCritterBook();
        };
        tile.addEventListener("click", choose);
        tile.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            choose();
          }
        });
      }

      elCritterGrid.appendChild(tile);
    });
  }

  // ---------------------------------------------------------
  // Critter Shop Screen
  // ---------------------------------------------------------
  function bounceShopBuddy() {
    elShopBuddySvg.classList.remove("happy-jump");
    void elShopBuddySvg.offsetWidth;
    elShopBuddySvg.classList.add("happy-jump");
  }

  function spawnShopHearts(symbols = ["💖", "✨", "⭐"]) {
    symbols.forEach((sym, idx) => {
      setTimeout(() => {
        const span = document.createElement("span");
        span.className = "float-heart";
        span.textContent = sym;
        span.style.left = `${20 + Math.random() * 60}%`;
        span.style.bottom = `${35 + Math.random() * 25}%`;
        elShopHeartsLayer.appendChild(span);
        setTimeout(() => span.remove(), 1200);
      }, idx * 120);
    });
  }

  function renderShop() {
    const buddy = getActiveBuddy();
    const outfit = getBuddyOutfit(buddy.id);

    elShopCoinBalance.textContent = String(saveData.coins);
    elShopBuddyName.textContent = buddy.name;
    elShopBuddySvg.innerHTML = renderCritterSvg(buddy, true);

    shopTabs.forEach((tab) => {
      const active = tab.dataset.category === shopCategory;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const filtered =
      shopCategory === "all"
        ? SHOP_ITEMS
        : SHOP_ITEMS.filter((item) => item.category === shopCategory);

    elShopGrid.innerHTML = "";

    filtered.forEach((item) => {
      const isTreat = item.category === "treat";
      const isOwned = !isTreat && saveData.ownedItems.includes(item.id);
      const isWearing = !isTreat && outfit[item.category] === item.id;
      const canAfford = saveData.coins >= item.price;

      const card = document.createElement("div");
      card.className =
        "shop-item-card" +
        (isOwned ? " owned" : "") +
        (isWearing ? " wearing" : "");

      let badgeHtml = "";
      if (isWearing) {
        badgeHtml = `<span class="shop-item-badge wearing-badge">Wearing ★</span>`;
      } else if (isOwned) {
        badgeHtml = `<span class="shop-item-badge">Owned ✓</span>`;
      }

      card.innerHTML = `
        ${badgeHtml}
        <div class="shop-item-icon">${item.iconSvg}</div>
        <div class="shop-item-name">${item.name}</div>
        <p class="shop-item-desc">${item.desc}</p>
      `;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shop-action-btn";

      if (isTreat) {
        btn.classList.add("treat-btn");
        if (canAfford) {
          btn.textContent = `Feed Buddy! (${item.price} 🪙)`;
          btn.addEventListener("click", () => {
            saveData.coins -= item.price;
            persistSave();
            playCelebrateSound();
            launchConfetti(28);
            bounceShopBuddy();
            spawnShopHearts(item.hearts || ["💖", "✨", "⭐"]);
            elShopSpeech.textContent = item.reaction;
            refreshHeaderAndBuddies();
            renderShop();
          });
        } else {
          btn.disabled = true;
          btn.textContent = `Need ${item.price - saveData.coins} more 🪙`;
        }
      } else if (isOwned) {
        if (isWearing) {
          btn.classList.add("wearing-btn");
          btn.textContent = "Wearing ✓ (Tap to remove)";
          btn.addEventListener("click", () => {
            playTapSound();
            outfit[item.category] = null;
            persistSave();
            elShopSpeech.textContent = `Took off the ${item.name}!`;
            refreshHeaderAndBuddies();
            renderShop();
          });
        } else {
          btn.classList.add("wear-btn");
          btn.textContent = "Put On! ✨";
          btn.addEventListener("click", () => {
            playCorrectSound();
            outfit[item.category] = item.id;
            persistSave();
            bounceShopBuddy();
            elShopSpeech.textContent = item.reaction;
            refreshHeaderAndBuddies();
            renderShop();
          });
        }
      } else {
        if (canAfford) {
          btn.textContent = `Buy for ${item.price} 🪙`;
          btn.addEventListener("click", () => {
            saveData.coins -= item.price;
            saveData.ownedItems.push(item.id);
            outfit[item.category] = item.id;
            persistSave();
            playCelebrateSound();
            launchConfetti(36);
            bounceShopBuddy();
            spawnShopHearts(["✨", "🎉", "⭐"]);
            elShopSpeech.textContent = item.reaction;
            refreshHeaderAndBuddies();
            renderShop();
          });
        } else {
          btn.disabled = true;
          btn.textContent = `Need ${item.price - saveData.coins} more 🪙`;
        }
      }

      card.appendChild(btn);
      elShopGrid.appendChild(card);
    });
  }

  // ---------------------------------------------------------
  // Event Listeners
  // ---------------------------------------------------------
  document.getElementById("btn-start").addEventListener("click", startRound);
  document.getElementById("btn-play-again").addEventListener("click", startRound);

  document.getElementById("btn-home").addEventListener("click", () => {
    playTapSound();
    renderTableGrid();
    showScreen("home");
  });

  document.getElementById("btn-back-home").addEventListener("click", () => {
    playTapSound();
    renderTableGrid();
    showScreen("home");
  });

  document.getElementById("btn-celebrate-home").addEventListener("click", () => {
    playTapSound();
    renderTableGrid();
    showScreen("home");
  });

  document.getElementById("btn-critters").addEventListener("click", () => {
    playTapSound();
    renderCritterBook();
    showScreen("critters");
  });

  document.getElementById("btn-view-critters").addEventListener("click", () => {
    playTapSound();
    renderCritterBook();
    showScreen("critters");
  });

  document.getElementById("btn-critters-back").addEventListener("click", () => {
    playTapSound();
    showScreen(previousScreen || "home");
  });

  document.getElementById("btn-shop").addEventListener("click", () => {
    playTapSound();
    elShopSpeech.textContent =
      "Welcome to the Critter Shop! Buy hats, cool glasses, backdrops, or yummy treats with your coins!";
    renderShop();
    showScreen("shop");
  });

  document.getElementById("btn-celebrate-shop").addEventListener("click", () => {
    playTapSound();
    elShopSpeech.textContent = "Yay! You earned coins! Pick something fun for your critter!";
    renderShop();
    showScreen("shop");
  });

  document.getElementById("btn-shop-back").addEventListener("click", () => {
    playTapSound();
    showScreen(previousScreen || "home");
  });

  document.getElementById("btn-shop-switch-buddy").addEventListener("click", () => {
    playTapSound();
    renderCritterBook();
    showScreen("critters");
  });

  document.getElementById("btn-shop-clear-outfit").addEventListener("click", () => {
    playTapSound();
    const buddy = getActiveBuddy();
    saveData.outfits[buddy.id] = { hat: null, accessory: null, backdrop: null };
    persistSave();
    elShopSpeech.textContent = "Fresh and ready for a brand new look!";
    refreshHeaderAndBuddies();
    renderShop();
  });

  shopTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      playTapSound();
      shopCategory = tab.dataset.category;
      renderShop();
    });
  });

  elSoundBtn.addEventListener("click", () => {
    saveData.soundOn = !saveData.soundOn;
    persistSave();
    refreshHeaderAndBuddies();
    if (saveData.soundOn) playTapSound();
  });

  elHintBtn.addEventListener("click", () => {
    playTapSound();
    const isHidden = elHintPanel.classList.toggle("hidden");
    elHintBtn.innerHTML = isHidden
      ? `<span aria-hidden="true">💡</span> Show Visual Helper`
      : `<span aria-hidden="true">💡</span> Hide Visual Helper`;
  });

  elNextBtn.addEventListener("click", advanceQuestion);

  elPauseBtn.addEventListener("click", () => {
    playTapSound();
    setSessionPaused(!sessionPaused);
  });

  elResumeBtn.addEventListener("click", () => {
    playTapSound();
    setSessionPaused(false);
  });

  elSubmitType.addEventListener("click", checkTypedAnswer);

  elTypeInput.addEventListener("input", () => {
    elTypeInput.value = elTypeInput.value.replace(/[^0-9]/g, "");
  });

  // Number pad clicks
  document.querySelectorAll(".num-key").forEach((keyBtn) => {
    keyBtn.addEventListener("click", () => {
      if (currentSolved) return;
      playTapSound();
      const key = keyBtn.dataset.key;
      if (key === "clear") {
        elTypeInput.value = "";
      } else if (key === "back") {
        elTypeInput.value = elTypeInput.value.slice(0, -1);
      } else if (elTypeInput.value.length < 3) {
        elTypeInput.value += key;
      }
      elTypeInput.focus();
    });
  });

  // Keyboard support for Enter (submit or advance)
  document.addEventListener("keydown", (e) => {
    if (!screens.play.classList.contains("active")) return;
    if (e.key === "Enter") {
      if (currentSolved) {
        e.preventDefault();
        advanceQuestion();
      } else if (playMode === "type") {
        e.preventDefault();
        checkTypedAnswer();
      }
    }
  });

  // ---------------------------------------------------------
  // Initial Boot
  // ---------------------------------------------------------
  refreshHeaderAndBuddies();
  renderTableGrid();
  syncPresetHighlight();
})();
