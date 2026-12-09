/* =========================================================
   Critter Multiply! — Untimed 1–12 Multiplication Adventure
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "critter_multiply_save_v1";

  // ---------------------------------------------------------
  // 12 Adorable Custom SVG Critters (Adopt with Stars!)
  // Each critter has its own unique curated outfit catalog.
  // ---------------------------------------------------------
  const CRITTERS = [
    {
      id: "axolotl",
      shortName: "Alex",
      name: "Alex the Axolotl",
      price: 0,
      shopItemIds: ["hat-bubble", "hat-party", "hat-flower", "acc-starshades", "acc-pearl", "bg-coral", "bg-rainbow", "treat-cookie", "treat-starberry"],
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
      shortName: "Bella",
      name: "Bella the Bunny",
      price: 40,
      shopItemIds: ["hat-sunhat", "hat-flower", "hat-party", "acc-hearts", "acc-bowtie", "bg-meadow", "bg-clouds", "treat-cupcake", "treat-cookie"],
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
      id: "duck",
      shortName: "Daisy",
      name: "Daisy the Duckling",
      price: 80,
      shopItemIds: ["hat-lily", "hat-cap", "hat-sunhat", "acc-shades", "acc-bowtie", "bg-meadow", "bg-rainbow", "treat-cookie", "treat-cupcake"],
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
      id: "frog",
      shortName: "Freddie",
      name: "Freddie the Frog",
      price: 130,
      shopItemIds: ["hat-lily", "hat-crown", "hat-cap", "acc-shades", "acc-bowtie", "bg-bamboo", "bg-rainbow", "treat-cupcake", "treat-starberry"],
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
      id: "fox",
      shortName: "Felix",
      name: "Felix the Fox",
      price: 170,
      shopItemIds: ["hat-beanie", "hat-pirate", "hat-cap", "acc-scarf", "acc-shades", "bg-forest", "bg-meadow", "treat-cookie", "treat-starberry"],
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
      id: "penguin",
      shortName: "Penny",
      name: "Penny the Penguin",
      price: 220,
      shopItemIds: ["hat-beanie", "hat-chef", "hat-party", "acc-scarf", "acc-bowtie", "bg-snow", "bg-galaxy", "treat-cookie", "treat-cupcake"],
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
      id: "panda",
      shortName: "Poppy",
      name: "Poppy the Panda",
      price: 260,
      shopItemIds: ["hat-chef", "hat-sunhat", "hat-cap", "acc-scholar", "acc-scarf", "bg-bamboo", "bg-meadow", "treat-cookie", "treat-cupcake"],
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
      id: "octopus",
      shortName: "Ollie",
      name: "Ollie the Octopus",
      price: 310,
      shopItemIds: ["hat-pirate", "hat-bubble", "hat-crown", "acc-starshades", "acc-pearl", "bg-coral", "bg-galaxy", "treat-cupcake", "treat-starberry"],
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
      id: "owl",
      shortName: "Oliver",
      name: "Oliver the Owl",
      price: 350,
      shopItemIds: ["hat-wizard", "hat-astronaut", "hat-crown", "acc-scholar", "acc-scarf", "bg-galaxy", "bg-forest", "treat-starberry", "treat-cookie"],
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
      id: "dragon",
      shortName: "Dexter",
      name: "Dexter the Dragon",
      price: 400,
      shopItemIds: ["hat-crown", "hat-wizard", "hat-pirate", "acc-starshades", "acc-scarf", "bg-galaxy", "bg-rainbow", "treat-starberry", "treat-cookie"],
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
      shortName: "Una",
      name: "Una the Unicorn",
      price: 450,
      shopItemIds: ["hat-flower", "hat-bubble", "hat-party", "acc-hearts", "acc-pearl", "bg-clouds", "bg-rainbow", "treat-cupcake", "treat-starberry"],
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
      id: "spacecat",
      shortName: "Cleo",
      name: "Cleo the Cosmic Cat",
      price: 500,
      shopItemIds: ["hat-astronaut", "hat-wizard", "hat-crown", "acc-starshades", "acc-bowtie", "bg-galaxy", "bg-clouds", "treat-starberry", "treat-cupcake"],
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
    {
      id: "hat-bubble",
      category: "hat",
      name: "Bubble Tiara",
      price: 6,
      desc: "A shimmering aquatic pearl & bubble crown!",
      reaction: "Splash-tastic! Look at these shiny bubbles! 🫧",
      layerSvg: `<g>
        <path d="M34,34 Q60,22 86,34" fill="none" stroke="#48cae4" stroke-width="4" stroke-linecap="round"/>
        <circle cx="44" cy="24" r="6" fill="#caf0f8" stroke="#00b4d8" stroke-width="2"/>
        <circle cx="60" cy="17" r="8.5" fill="#90e0ef" stroke="#0096c7" stroke-width="2.2"/>
        <circle cx="76" cy="24" r="6" fill="#caf0f8" stroke="#00b4d8" stroke-width="2"/>
        <circle cx="57" cy="14" r="2.2" fill="#ffffff"/>
      </g>`,
      iconSvg: `<svg viewBox="22 2 76 42" xmlns="http://www.w3.org/2000/svg">
        <path d="M34,34 Q60,22 86,34" fill="none" stroke="#48cae4" stroke-width="4" stroke-linecap="round"/>
        <circle cx="44" cy="24" r="6" fill="#caf0f8" stroke="#00b4d8" stroke-width="2"/>
        <circle cx="60" cy="17" r="8.5" fill="#90e0ef" stroke="#0096c7" stroke-width="2.2"/>
        <circle cx="76" cy="24" r="6" fill="#caf0f8" stroke="#00b4d8" stroke-width="2"/>
        <circle cx="57" cy="14" r="2.2" fill="#ffffff"/>
      </svg>`
    },
    {
      id: "hat-lily",
      category: "hat",
      name: "Lily Pad Hat",
      price: 6,
      desc: "A fresh green lily pad with a pink lotus blossom!",
      reaction: "Ribbit-worthy style! Ready for pond math! 🪷",
      layerSvg: `<g>
        <ellipse cx="60" cy="31" rx="34" ry="10" fill="#52b788" stroke="#2d6a4f" stroke-width="2.5"/>
        <path d="M60,31 L84,26" stroke="#2d6a4f" stroke-width="2.2"/>
        <ellipse cx="60" cy="20" rx="10" ry="7" fill="#ff9ebb" stroke="#d94b68" stroke-width="2"/>
        <circle cx="60" cy="18" r="3.5" fill="#ffca3a"/>
      </g>`,
      iconSvg: `<svg viewBox="18 6 84 40" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="60" cy="31" rx="34" ry="10" fill="#52b788" stroke="#2d6a4f" stroke-width="2.5"/>
        <ellipse cx="60" cy="20" rx="10" ry="7" fill="#ff9ebb" stroke="#d94b68" stroke-width="2"/>
        <circle cx="60" cy="18" r="3.5" fill="#ffca3a"/>
      </svg>`
    },
    {
      id: "hat-pirate",
      category: "hat",
      name: "Captain Hat",
      price: 9,
      desc: "A bold sea captain hat with a golden star!",
      reaction: "Ahoy, matey! Let's hunt for math treasure! 🏴‍☠️",
      layerSvg: `<g>
        <path d="M26,34 Q42,8 60,12 Q78,8 94,34 Q60,40 26,34 Z" fill="#2b2d42" stroke="#141624" stroke-width="2.5"/>
        <path d="M28,33 Q60,38 92,33" fill="none" stroke="#ffca3a" stroke-width="3"/>
        <polygon points="60,17 62,22 67,22.5 63,25.5 64.5,30 60,27.5 55.5,30 57,25.5 53,22.5 58,22" fill="#ffca3a"/>
      </g>`,
      iconSvg: `<svg viewBox="18 2 84 46" xmlns="http://www.w3.org/2000/svg">
        <path d="M26,34 Q42,8 60,12 Q78,8 94,34 Q60,40 26,34 Z" fill="#2b2d42" stroke="#141624" stroke-width="2.5"/>
        <path d="M28,33 Q60,38 92,33" fill="none" stroke="#ffca3a" stroke-width="3"/>
        <polygon points="60,17 62,22 67,22.5 63,25.5 64.5,30 60,27.5 55.5,30 57,25.5 53,22.5 58,22" fill="#ffca3a"/>
      </svg>`
    },
    {
      id: "hat-beanie",
      category: "hat",
      name: "Cozy Beanie",
      price: 5,
      desc: "A warm striped knit beanie with a fluffy pom!",
      reaction: "Brrr-illiant! My ears feel super toasty! 🧶",
      layerSvg: `<g>
        <path d="M32,35 Q36,8 60,8 Q84,8 88,35 Z" fill="#4ea8de" stroke="#2d82b7" stroke-width="2.5"/>
        <path d="M35,24 L85,24" stroke="#ffca3a" stroke-width="5"/>
        <rect x="30" y="30" width="60" height="9" rx="4.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="60" cy="5" r="7" fill="#ff758f" stroke="#d94b68" stroke-width="2"/>
      </g>`,
      iconSvg: `<svg viewBox="22 -6 76 54" xmlns="http://www.w3.org/2000/svg">
        <path d="M32,35 Q36,8 60,8 Q84,8 88,35 Z" fill="#4ea8de" stroke="#2d82b7" stroke-width="2.5"/>
        <path d="M35,24 L85,24" stroke="#ffca3a" stroke-width="5"/>
        <rect x="30" y="30" width="60" height="9" rx="4.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="60" cy="5" r="7" fill="#ff758f" stroke="#d94b68" stroke-width="2"/>
      </svg>`
    },
    {
      id: "hat-astronaut",
      category: "hat",
      name: "Space Antenna",
      price: 8,
      desc: "Glowing cosmic star antennae for space explorers!",
      reaction: "Beep boop! Receiving multiplication signals from Mars! 🛸",
      layerSvg: `<g>
        <path d="M46,32 Q40,14 34,6" fill="none" stroke="#8a74e8" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M74,32 Q80,14 86,6" fill="none" stroke="#8a74e8" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="34" cy="5" r="6" fill="#ffca3a" stroke="#e0a400" stroke-width="2"/>
        <circle cx="86" cy="5" r="6" fill="#48cae4" stroke="#0096c7" stroke-width="2"/>
      </g>`,
      iconSvg: `<svg viewBox="20 -6 80 46" xmlns="http://www.w3.org/2000/svg">
        <path d="M46,32 Q40,14 34,6" fill="none" stroke="#8a74e8" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M74,32 Q80,14 86,6" fill="none" stroke="#8a74e8" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="34" cy="5" r="6" fill="#ffca3a" stroke="#e0a400" stroke-width="2"/>
        <circle cx="86" cy="5" r="6" fill="#48cae4" stroke="#0096c7" stroke-width="2"/>
      </svg>`
    },
    {
      id: "hat-sunhat",
      category: "hat",
      name: "Sunny Straw Hat",
      price: 6,
      desc: "A breezy straw hat with a pastel pink ribbon!",
      reaction: "Ready for a sunny picnic in the meadow! 👒",
      layerSvg: `<g>
        <ellipse cx="60" cy="34" rx="38" ry="9" fill="#ffe599" stroke="#d9a638" stroke-width="2.5"/>
        <path d="M38,32 Q40,12 60,12 Q80,12 82,32 Z" fill="#ffe599" stroke="#d9a638" stroke-width="2.5"/>
        <path d="M39,28 Q60,32 81,28" fill="none" stroke="#ff758f" stroke-width="5" stroke-linecap="round"/>
      </g>`,
      iconSvg: `<svg viewBox="16 4 88 44" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="60" cy="34" rx="38" ry="9" fill="#ffe599" stroke="#d9a638" stroke-width="2.5"/>
        <path d="M38,32 Q40,12 60,12 Q80,12 82,32 Z" fill="#ffe599" stroke="#d9a638" stroke-width="2.5"/>
        <path d="M39,28 Q60,32 81,28" fill="none" stroke="#ff758f" stroke-width="5" stroke-linecap="round"/>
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
    {
      id: "acc-pearl",
      category: "accessory",
      name: "Pearl Necklace",
      price: 6,
      desc: "A shiny string of pastel ocean pearls!",
      reaction: "Ooh, so sparkly and elegant! ✨",
      layerSvg: `<g fill="#ffffff" stroke="#b8d8eb" stroke-width="1.8">
        <circle cx="40" cy="91" r="4.5"/>
        <circle cx="49" cy="96" r="4.8"/>
        <circle cx="60" cy="98" r="5.2" fill="#ffe3f1"/>
        <circle cx="71" cy="96" r="4.8"/>
        <circle cx="80" cy="91" r="4.5"/>
      </g>`,
      iconSvg: `<svg viewBox="28 80 64 30" xmlns="http://www.w3.org/2000/svg">
        <g fill="#ffffff" stroke="#b8d8eb" stroke-width="1.8">
          <circle cx="40" cy="91" r="4.5"/>
          <circle cx="49" cy="96" r="4.8"/>
          <circle cx="60" cy="98" r="5.2" fill="#ffe3f1"/>
          <circle cx="71" cy="96" r="4.8"/>
          <circle cx="80" cy="91" r="4.5"/>
        </g>
      </svg>`
    },
    {
      id: "acc-scholar",
      category: "accessory",
      name: "Scholar Glasses",
      price: 5,
      desc: "Smart golden round glasses for math whizzes!",
      reaction: "Hmm, yes, quite elementary! Ready to solve! 🤓",
      layerSvg: `<g fill="none" stroke="#e0a400" stroke-width="3">
        <circle cx="45" cy="58" r="11" fill="#ffffff" fill-opacity="0.28"/>
        <circle cx="75" cy="58" r="11" fill="#ffffff" fill-opacity="0.28"/>
        <line x1="56" y1="58" x2="64" y2="58"/>
      </g>`,
      iconSvg: `<svg viewBox="24 40 72 36" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" stroke="#e0a400" stroke-width="3">
          <circle cx="45" cy="58" r="11" fill="#ffffff" fill-opacity="0.5"/>
          <circle cx="75" cy="58" r="11" fill="#ffffff" fill-opacity="0.5"/>
          <line x1="56" y1="58" x2="64" y2="58"/>
        </g>
      </svg>`
    },
    {
      id: "acc-starshades",
      category: "accessory",
      name: "Star Shades",
      price: 7,
      desc: "Superstar golden star-shaped sunglasses!",
      reaction: "Feeling like a true multiplication rockstar! 🌟😎",
      layerSvg: `<g>
        <polygon points="45,45 48,53 56,54 50,59 52,67 45,62 38,67 40,59 34,54 42,53" fill="#ffca3a" stroke="#d99a00" stroke-width="2"/>
        <polygon points="75,45 78,53 86,54 80,59 82,67 75,62 68,67 70,59 64,54 72,53" fill="#ffca3a" stroke="#d99a00" stroke-width="2"/>
        <line x1="55" y1="55" x2="65" y2="55" stroke="#d99a00" stroke-width="3"/>
      </g>`,
      iconSvg: `<svg viewBox="26 40 68 34" xmlns="http://www.w3.org/2000/svg">
        <polygon points="45,45 48,53 56,54 50,59 52,67 45,62 38,67 40,59 34,54 42,53" fill="#ffca3a" stroke="#d99a00" stroke-width="2"/>
        <polygon points="75,45 78,53 86,54 80,59 82,67 75,62 68,67 70,59 64,54 72,53" fill="#ffca3a" stroke="#d99a00" stroke-width="2"/>
        <line x1="55" y1="55" x2="65" y2="55" stroke="#d99a00" stroke-width="3"/>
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
    {
      id: "bg-coral",
      category: "backdrop",
      name: "Coral Reef",
      price: 7,
      desc: "A bubbly turquoise ocean reef!",
      reaction: "Just keep swimming — and multiplying! 🪸",
      layerSvg: `<g>
        <circle cx="60" cy="60" r="56" fill="#90e0ef"/>
        <circle cx="24" cy="34" r="5" fill="#ffffff" opacity="0.7"/>
        <circle cx="96" cy="40" r="6" fill="#ffffff" opacity="0.7"/>
        <circle cx="88" cy="24" r="3.5" fill="#ffffff" opacity="0.7"/>
        <path d="M12,86 Q60,72 108,86 A56,56 0 0,1 12,86 Z" fill="#ffd166"/>
      </g>`,
      iconSvg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#90e0ef" stroke="#48cae4" stroke-width="3"/>
        <circle cx="34" cy="36" r="6" fill="#ffffff" opacity="0.8"/>
        <circle cx="84" cy="42" r="7" fill="#ffffff" opacity="0.8"/>
        <path d="M14,86 Q60,72 106,86 A54,54 0 0,1 14,86 Z" fill="#ffd166"/>
      </svg>`
    },
    {
      id: "bg-snow",
      category: "backdrop",
      name: "Snowy Wonderland",
      price: 7,
      desc: "Sparkling snowflakes and cozy winter hills!",
      reaction: "Snow much fun! Ready for frosty facts! ❄️",
      layerSvg: `<g>
        <circle cx="60" cy="60" r="56" fill="#cfe8ff"/>
        <circle cx="26" cy="28" r="3.5" fill="#fff"/>
        <circle cx="94" cy="32" r="4" fill="#fff"/>
        <circle cx="42" cy="18" r="2.5" fill="#fff"/>
        <circle cx="78" cy="20" r="3" fill="#fff"/>
        <path d="M10,84 Q60,68 110,84 A56,56 0 0,1 10,84 Z" fill="#ffffff"/>
      </g>`,
      iconSvg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#cfe8ff" stroke="#9ecbf8" stroke-width="3"/>
        <circle cx="34" cy="34" r="4.5" fill="#fff"/>
        <circle cx="84" cy="38" r="5" fill="#fff"/>
        <path d="M14,86 Q60,68 106,86 A54,54 0 0,1 14,86 Z" fill="#ffffff"/>
      </svg>`
    },
    {
      id: "bg-forest",
      category: "backdrop",
      name: "Autumn Forest",
      price: 7,
      desc: "Warm golden leaves and cozy woodland trees!",
      reaction: "Crunch, crunch! Autumn leaves are the best! 🍂",
      layerSvg: `<g>
        <circle cx="60" cy="60" r="56" fill="#ffedd8"/>
        <polygon points="24,86 36,42 48,86" fill="#e76f51" opacity="0.8"/>
        <polygon points="76,86 88,38 100,86" fill="#f4a261" opacity="0.85"/>
        <path d="M10,86 Q60,74 110,86 A56,56 0 0,1 10,86 Z" fill="#e9c46a"/>
      </g>`,
      iconSvg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#ffedd8" stroke="#f4c095" stroke-width="3"/>
        <polygon points="26,86 38,42 50,86" fill="#e76f51"/>
        <polygon points="72,86 84,38 96,86" fill="#f4a261"/>
        <path d="M14,86 Q60,74 106,86 A54,54 0 0,1 14,86 Z" fill="#e9c46a"/>
      </svg>`
    },
    {
      id: "bg-clouds",
      category: "backdrop",
      name: "Pastel Clouds",
      price: 8,
      desc: "Dreamy cotton-candy skies and fluffy clouds!",
      reaction: "Floating on cloud nine! ☁️💖",
      layerSvg: `<g>
        <circle cx="60" cy="60" r="56" fill="#ffe5f1"/>
        <circle cx="28" cy="80" r="16" fill="#ffffff" opacity="0.9"/>
        <circle cx="48" cy="86" r="18" fill="#ffffff" opacity="0.9"/>
        <circle cx="76" cy="86" r="18" fill="#ffffff" opacity="0.9"/>
        <circle cx="96" cy="80" r="15" fill="#ffffff" opacity="0.9"/>
      </g>`,
      iconSvg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#ffe5f1" stroke="#f9b4d0" stroke-width="3"/>
        <circle cx="34" cy="76" r="15" fill="#ffffff"/>
        <circle cx="56" cy="80" r="18" fill="#ffffff"/>
        <circle cx="82" cy="76" r="15" fill="#ffffff"/>
      </svg>`
    },
    {
      id: "bg-bamboo",
      category: "backdrop",
      name: "Bamboo Grove",
      price: 7,
      desc: "Peaceful green bamboo stalks swaying gently!",
      reaction: "So zen and peaceful! Time to focus! 🎋",
      layerSvg: `<g>
        <circle cx="60" cy="60" r="56" fill="#e8f8e8"/>
        <rect x="22" y="14" width="8" height="90" rx="4" fill="#74c69d"/>
        <rect x="90" y="14" width="8" height="90" rx="4" fill="#52b788"/>
        <ellipse cx="34" cy="34" rx="10" ry="4" transform="rotate(-20 34 34)" fill="#52b788"/>
        <ellipse cx="86" cy="40" rx="10" ry="4" transform="rotate(20 86 40)" fill="#74c69d"/>
      </g>`,
      iconSvg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#e8f8e8" stroke="#95d5b2" stroke-width="3"/>
        <rect x="30" y="18" width="10" height="84" rx="5" fill="#74c69d"/>
        <rect x="80" y="18" width="10" height="84" rx="5" fill="#52b788"/>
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
  let roundTrickyFacts = [];
  let shopCategory = "all";

  let sessionTotalSec = 600;
  let sessionElapsedSec = 0;
  let sessionTimerId = null;
  let autoAdvanceTimerId = null;
  let sessionPaused = false;
  let sessionTimeUp = false;

  function loadSave() {
    const fallback = {
      stars: 0,
      completedRounds: 0,
      totalPracticeSeconds: 0,
      tableStars: {},
      activeBuddyId: "axolotl",
      ownedCritters: ["axolotl"],
      ownedByCritter: { axolotl: [] },
      outfits: {},
      soundOn: true
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);

      // Migrate seamlessly from older saves if needed
      let stars = 0;
      if (typeof parsed.stars === "number" && !Number.isNaN(parsed.stars)) {
        stars = parsed.stars;
      } else {
        const legacyStars = Number(parsed.totalStars) || 0;
        const legacyCoins = Number(parsed.coins) || 0;
        stars = legacyStars + legacyCoins;
      }

      const ownedCritters =
        Array.isArray(parsed.ownedCritters) && parsed.ownedCritters.length > 0
          ? Array.from(new Set(["axolotl", ...parsed.ownedCritters]))
          : ["axolotl"];

      let ownedByCritter =
        parsed.ownedByCritter && typeof parsed.ownedByCritter === "object"
          ? parsed.ownedByCritter
          : {};

      // If migrating from legacy global ownedItems, assign them only to the active buddy
      if (!parsed.ownedByCritter && Array.isArray(parsed.ownedItems) && parsed.ownedItems.length > 0) {
        const buddyKey = parsed.activeBuddyId || "axolotl";
        ownedByCritter[buddyKey] = [...parsed.ownedItems];
      }

      return {
        stars,
        completedRounds: Number(parsed.completedRounds) || 0,
        totalPracticeSeconds: Number(parsed.totalPracticeSeconds) || 0,
        tableStars: parsed.tableStars && typeof parsed.tableStars === "object" ? parsed.tableStars : {},
        activeBuddyId: parsed.activeBuddyId || "axolotl",
        ownedCritters,
        ownedByCritter,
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

  function getOwnedCritters() {
    return CRITTERS.filter((c) => saveData.ownedCritters.includes(c.id));
  }

  function getActiveBuddy() {
    const owned = getOwnedCritters();
    const found = owned.find((c) => c.id === saveData.activeBuddyId);
    return found || owned[0];
  }

  function getCritterOwnedItems(critterId) {
    if (!Array.isArray(saveData.ownedByCritter[critterId])) {
      saveData.ownedByCritter[critterId] = [];
    }
    return saveData.ownedByCritter[critterId];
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
  const elCritterBadge = document.getElementById("critter-count-badge");
  const elSoundBtn = document.getElementById("btn-sound");
  const elSoundIcon = document.getElementById("sound-icon");
  const elHomeBuddy = document.getElementById("home-buddy-svg");
  const elPlayBuddy = document.getElementById("play-buddy-svg");

  const elShopStarBalance = document.getElementById("shop-star-balance");
  const elShopStarLabel = document.getElementById("shop-star-label");
  const elShopClosetTag = document.getElementById("shop-closet-tag");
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
  const elRoundSolvedCount = document.getElementById("round-solved-count");
  const elRoundStarsEarned = document.getElementById("round-stars-earned");
  const elRoundFirstTry = document.getElementById("round-first-try");
  const elUnlockBanner = document.getElementById("unlock-banner");
  const elNextCritterBox = document.getElementById("next-critter-progress");
  const elNextCritterText = document.getElementById("next-critter-text");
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
    elTotalStars.textContent = String(saveData.stars);
    if (elShopStarBalance) {
      elShopStarBalance.textContent = String(saveData.stars);
    }
    if (elShopStarLabel) {
      elShopStarLabel.textContent = saveData.stars === 1 ? "Star to Spend" : "Stars to Spend";
    }
    const ownedCount = getOwnedCritters().length;
    elCritterBadge.textContent = `${ownedCount}/${CRITTERS.length}`;

    elSoundIcon.textContent = saveData.soundOn ? "🔊" : "🔇";
    elSoundBtn.setAttribute("aria-pressed", String(saveData.soundOn));

    const buddy = getActiveBuddy();
    const buddyMarkup = renderCritterSvg(buddy, true);
    elHomeBuddy.innerHTML = buddyMarkup;
    elPlayBuddy.innerHTML = buddyMarkup;
    if (elShopBuddySvg) {
      elShopBuddySvg.innerHTML = buddyMarkup;
      elShopBuddyName.textContent = buddy.name;
      elShopClosetTag.textContent = `${buddy.shortName}'s Personal Boutique`;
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

      btn.innerHTML = `<span class="table-btn-num">×${n}</span>`;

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
    if (autoAdvanceTimerId) {
      clearTimeout(autoAdvanceTimerId);
      autoAdvanceTimerId = null;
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
    roundTrickyFacts = [];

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

  function renderCurrentQuestion(keepSpeech = false) {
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

    if (!keepSpeech) {
      const introMsg = INTRO_MESSAGES[questionsSolvedInRound % INTRO_MESSAGES.length];
      setSpeech(introMsg, "neutral");
    }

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

    // Award spendable stars (2 stars on first try, 1 star on retry!)
    const starsWon = currentMissed ? 1 : 2;
    saveData.stars += starsWon;
    saveData.tableStars[q.table] = (saveData.tableStars[q.table] || 0) + 1;
    questionsSolvedInRound += 1;
    roundStarsEarned += starsWon;

    if (!currentMissed) {
      roundFirstTryWins += 1;
    }

    persistSave();
    refreshHeaderAndBuddies();
    updateSessionUI();

    const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
    setSpeech(`${praise} (${q.a} × ${q.b} = ${q.answer}) +${starsWon} ⭐`, "success");

    // Auto-advance immediately after a brief celebratory beat
    if (autoAdvanceTimerId) clearTimeout(autoAdvanceTimerId);
    autoAdvanceTimerId = setTimeout(() => {
      autoAdvanceTimerId = null;
      if (!screens.play.classList.contains("active")) return;
      if (!sessionTimeUp) {
        renderCurrentQuestion(true);
      } else {
        showCelebrationScreen();
      }
    }, 450);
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

    // Record completed practice round + bonus 10 stars!
    saveData.completedRounds += 1;
    saveData.stars += 10;
    roundStarsEarned += 10;
    persistSave();
    refreshHeaderAndBuddies();

    elRoundSolvedCount.textContent = String(questionsSolvedInRound);
    elRoundStarsEarned.textContent = `+${roundStarsEarned} ⭐`;
    elRoundFirstTry.textContent = `${roundFirstTryWins} / ${questionsSolvedInRound}`;

    const ratio = questionsSolvedInRound > 0 ? roundFirstTryWins / questionsSolvedInRound : 1;
    if (ratio >= 0.9 && questionsSolvedInRound > 0) {
      elCelebrateTitle.textContent = `Awesome ${sessionMinutes}-Minute Practice!`;
      elCelebrateSubtitle.textContent = `You practiced for ${sessionMinutes} minutes and solved ${questionsSolvedInRound} multiplication facts!`;
    } else if (ratio >= 0.65) {
      elCelebrateTitle.textContent = "Superstar Effort!";
      elCelebrateSubtitle.textContent = `You stayed focused for ${sessionMinutes} minutes and earned +10 bonus stars!`;
    } else {
      elCelebrateTitle.textContent = "Awesome Stick-With-It Power!";
      elCelebrateSubtitle.textContent = `You kept trying all ${sessionMinutes} minutes — that's how math muscles grow!`;
    }

    elUnlockBanner.classList.add("hidden");

    const affordableCritter = CRITTERS.find(
      (c) => !saveData.ownedCritters.includes(c.id) && saveData.stars >= c.price
    );
    if (affordableCritter) {
      elNextCritterText.textContent = `🎉 You have ${saveData.stars} ⭐ — enough to adopt ${affordableCritter.name} or buy new outfits!`;
    } else {
      elNextCritterText.textContent = `⭐ You now have ${saveData.stars} stars in your bank! Spend them on outfits or save up to adopt a new critter friend!`;
    }
    elNextCritterBox.classList.remove("hidden");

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
  // Critter Adoption & Book Screen
  // ---------------------------------------------------------
  function renderCritterBook() {
    const owned = getOwnedCritters();
    const activeBuddy = getActiveBuddy();

    elCritterProgressText.textContent = `${owned.length} of ${CRITTERS.length} Critters • ⭐ ${saveData.stars} ${saveData.stars === 1 ? "Star" : "Stars"}`;
    elCritterGrid.innerHTML = "";

    CRITTERS.forEach((critter) => {
      const isOwned = saveData.ownedCritters.includes(critter.id);
      const isActive = isOwned && activeBuddy.id === critter.id;
      const closetCount = getCritterOwnedItems(critter.id).length;

      const tile = document.createElement("div");
      tile.className = "critter-tile " + (isOwned ? "unlocked" : "locked") + (isActive ? " active-buddy" : "");

      const statusText = isActive
        ? `Your Study Buddy! (${closetCount} ${closetCount === 1 ? "item" : "items"})`
        : isOwned
        ? `Adopted! (${closetCount} ${closetCount === 1 ? "item" : "items"})`
        : `Has ${critter.shopItemIds.length} unique shop items`;

      tile.innerHTML = `
        ${isActive ? `<span class="active-tag">Buddy ★</span>` : ""}
        <div class="critter-tile-svg">${renderCritterSvg(critter, isOwned)}</div>
        <div class="critter-tile-name">${critter.name}</div>
        <div class="critter-tile-status">${statusText}</div>
      `;

      const actions = document.createElement("div");
      actions.className = "critter-tile-actions";

      if (isOwned) {
        if (!isActive) {
          const selectBtn = document.createElement("button");
          selectBtn.type = "button";
          selectBtn.className = "critter-adopt-btn";
          selectBtn.textContent = "Choose Buddy 🐾";
          selectBtn.addEventListener("click", () => {
            playCorrectSound();
            saveData.activeBuddyId = critter.id;
            persistSave();
            refreshHeaderAndBuddies();
            renderCritterBook();
          });
          actions.appendChild(selectBtn);
        }

        const shopBtn = document.createElement("button");
        shopBtn.type = "button";
        shopBtn.className = "critter-outfit-btn";
        shopBtn.textContent = `🛍️ ${critter.shortName}'s Outfits`;
        shopBtn.addEventListener("click", () => {
          playTapSound();
          saveData.activeBuddyId = critter.id;
          persistSave();
          refreshHeaderAndBuddies();
          elShopSpeech.textContent = `Welcome to ${critter.shortName}'s boutique! Items bought here stay in ${critter.shortName}'s own closet.`;
          renderShop();
          showScreen("shop");
        });
        actions.appendChild(shopBtn);
      } else {
        const adoptBtn = document.createElement("button");
        adoptBtn.type = "button";
        adoptBtn.className = "critter-adopt-btn";
        const canAfford = saveData.stars >= critter.price;

        if (canAfford) {
          adoptBtn.textContent = `Adopt for ${critter.price} ⭐`;
          adoptBtn.addEventListener("click", () => {
            saveData.stars -= critter.price;
            saveData.ownedCritters.push(critter.id);
            saveData.activeBuddyId = critter.id;
            persistSave();
            playCelebrateSound();
            launchConfetti(60);
            refreshHeaderAndBuddies();
            renderCritterBook();
          });
        } else {
          adoptBtn.disabled = true;
          adoptBtn.textContent = `${critter.price} ⭐ (Need ${critter.price - saveData.stars} more)`;
        }
        actions.appendChild(adoptBtn);
      }

      tile.appendChild(actions);
      elCritterGrid.appendChild(tile);
    });
  }

  // ---------------------------------------------------------
  // Critter Outfit Shop Screen (Per-Critter Catalog & Closet!)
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
    const buddyOwnedItems = getCritterOwnedItems(buddy.id);

    elShopStarBalance.textContent = String(saveData.stars);
    elShopStarLabel.textContent = saveData.stars === 1 ? "Star to Spend" : "Stars to Spend";
    elShopBuddyName.textContent = buddy.name;
    elShopClosetTag.textContent = `${buddy.shortName}'s Personal Boutique`;
    elShopBuddySvg.innerHTML = renderCritterSvg(buddy, true);

    shopTabs.forEach((tab) => {
      const active = tab.dataset.category === shopCategory;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    // Only show this critter's curated outfits & treats!
    const buddyCatalog = buddy.shopItemIds
      .map((id) => SHOP_ITEMS.find((item) => item.id === id))
      .filter(Boolean);

    const filtered =
      shopCategory === "all"
        ? buddyCatalog
        : buddyCatalog.filter((item) => item.category === shopCategory);

    elShopGrid.innerHTML = "";

    filtered.forEach((item) => {
      const isTreat = item.category === "treat";
      const isOwned = !isTreat && buddyOwnedItems.includes(item.id);
      const isWearing = !isTreat && outfit[item.category] === item.id;
      const canAfford = saveData.stars >= item.price;

      const card = document.createElement("div");
      card.className =
        "shop-item-card" +
        (isOwned ? " owned" : "") +
        (isWearing ? " wearing" : "");

      let badgeHtml = "";
      if (isWearing) {
        badgeHtml = `<span class="shop-item-badge wearing-badge">Wearing ★</span>`;
      } else if (isOwned) {
        badgeHtml = `<span class="shop-item-badge">In ${buddy.shortName}'s Closet ✓</span>`;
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
          btn.textContent = `Feed ${buddy.shortName}! (${item.price} ⭐)`;
          btn.addEventListener("click", () => {
            saveData.stars -= item.price;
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
          btn.textContent = `Need ${item.price - saveData.stars} more ⭐`;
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
          btn.textContent = `Buy for ${item.price} ⭐`;
          btn.addEventListener("click", () => {
            saveData.stars -= item.price;
            buddyOwnedItems.push(item.id);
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
          btn.textContent = `Need ${item.price - saveData.stars} more ⭐`;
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
    const buddy = getActiveBuddy();
    elShopSpeech.textContent = `Welcome to ${buddy.shortName}'s boutique! Items bought here stay in ${buddy.shortName}'s own closet.`;
    renderShop();
    showScreen("shop");
  });

  document.getElementById("btn-celebrate-shop").addEventListener("click", () => {
    playTapSound();
    const buddy = getActiveBuddy();
    elShopSpeech.textContent = `Yay! You earned stars ⭐! Pick something fun just for ${buddy.shortName}!`;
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
