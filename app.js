/* =========================================================
   Critter Multiply! — Untimed 1–12 Multiplication Adventure
   ========================================================= */

(function () {
  "use strict";

  const STUDENT_KEY_PREFIX = "critter_multiply_student_v2_";
  const TEACHER_CONFIG_KEY = "critter_multiply_teacher_cfg_v1";
  const CLASSES_STORE_KEY = "critter_multiply_classes_v1";
  const ACTIVITY_LOG_KEY = "critter_multiply_activity_log_v2";
  const DEFAULT_CLOUD_URL = "https://einzcxrdhfaohmcajjgl.supabase.co";
  const DEFAULT_CLOUD_KEY = "sb_publishable_G_GbTh56QPhs41e65JFc9g_foH_uTsY";
  const CLASS_WORDS = ["FROG", "OWL", "FOX", "STAR", "DUCK", "BEAR", "SUN", "LILY", "MOON", "BEE", "POND", "LEAF"];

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
  // State, Zero-Email Class Auth & Persistence
  // ---------------------------------------------------------
  let teacherConfig = loadTeacherConfig();
  let currentRole = null; // null | "student" | "teacher"
  let currentPin = null;
  let currentClassCode = ""; // "" (SOLO) or e.g. "FROG42"
  let activeTeacherClass = null; // { teacherCode, classCode, studentCount, createdAt }
  let pinInputBuffer = "";
  let saveData = createDefaultSave();

  let selectedTables = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  let selectedGame = "classic"; // "classic" | "balloons" | "match" | "bakery"
  let playMode = "choice"; // "choice" | "type" (for classic)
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
  let balloonAnimId = null;
  let activeBalloons = [];
  let matchCards = [];
  let matchFlippedIndices = [];
  let matchLockBoard = false;
  let matchPairsFound = 0;
  let bakeryTarget = 24;
  let bakeryFactors = [4, 6];
  let bakerySelected = [];
  let bakeryLock = false;
  let spaceWave = 1;
  let spaceSelectedIndex = 0;
  let lastSpaceAnswerSlot = -1;
  let spaceAlienButtons = [];
  let chompPlayer = { x: 5, y: 3 };
  let chompGhost = { x: 1, y: 2 };
  let chompGhostTimerId = null;
  let chompMazeIndex = 0;
  let chompLevel = 1;
  let chompPelletsEaten = 0;
  let chompPellets = new Set();
  let chompOrbs = []; // [{ x, y, value, isCorrect, el, eaten }]
  let lastChompAnswerCorner = -1;
  let chompWakaToggle = false;
  let sessionPaused = false;
  let sessionTimeUp = false;

  function loadTeacherConfig() {
    const fallback = {
      cloudUrl: DEFAULT_CLOUD_URL,
      cloudKey: DEFAULT_CLOUD_KEY
    };
    try {
      const raw = localStorage.getItem(TEACHER_CONFIG_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const savedUrl = typeof parsed.cloudUrl === "string" ? parsed.cloudUrl.trim().replace(/\/+$/, "") : "";
      const savedKey = typeof parsed.cloudKey === "string" ? parsed.cloudKey.trim() : "";
      return {
        cloudUrl: savedUrl || DEFAULT_CLOUD_URL,
        cloudKey: savedKey || DEFAULT_CLOUD_KEY
      };
    } catch {
      return fallback;
    }
  }

  function saveTeacherConfig() {
    try {
      localStorage.setItem(TEACHER_CONFIG_KEY, JSON.stringify(teacherConfig));
    } catch {
      // Ignore storage errors
    }
  }

  function loadClassesStore() {
    try {
      const raw = localStorage.getItem(CLASSES_STORE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveClassesStore(store) {
    try {
      localStorage.setItem(CLASSES_STORE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage errors
    }
  }

  function sanitizeClassCode(raw) {
    return String(raw || "")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 10);
  }

  function generateRandomStudentPins(count, excludePin = "", existingPins = []) {
    const used = new Set(existingPins);
    if (excludePin) used.add(excludePin);
    const result = [...existingPins];
    let safety = 0;
    while (result.length < count && safety < 5000) {
      safety++;
      const pin = String(Math.floor(1000 + Math.random() * 9000));
      if (!used.has(pin)) {
        used.add(pin);
        result.push(pin);
      }
    }
    return result;
  }

  function ensureClassStudentPins(record) {
    if (!record) return [];
    const targetCount = Math.max(1, Math.min(60, Number(record.studentCount) || 25));
    if (!Array.isArray(record.studentPins) || record.studentPins.length === 0) {
      record.studentPins = generateRandomStudentPins(targetCount, record.teacherCode);
      const store = loadClassesStore();
      if (record.classCode) {
        store[record.classCode] = record;
        saveClassesStore(store);
      }
    }
    return record.studentPins;
  }

  function generateNewClassRecord(studentCount) {
    const word = CLASS_WORDS[Math.floor(Math.random() * CLASS_WORDS.length)];
    const num = String(Math.floor(10 + Math.random() * 90));
    const classCode = `${word}${num}`;

    // Simple 4-digit Teacher PIN
    const teacherPin = String(Math.floor(1000 + Math.random() * 9000));

    const count = Math.max(1, Math.min(60, Number(studentCount) || 25));
    const studentPins = generateRandomStudentPins(count, teacherPin);
    const record = {
      teacherCode: teacherPin,
      classCode,
      studentCount: count,
      studentPins,
      createdAt: new Date().toISOString()
    };

    const store = loadClassesStore();
    store[classCode] = record;
    saveClassesStore(store);
    return record;
  }

  function getStudentStorageKey(classCode, pin) {
    const scope = sanitizeClassCode(classCode) || "SOLO";
    return `${STUDENT_KEY_PREFIX}${scope}_${pin}`;
  }

  function createDefaultSave() {
    return {
      stars: 0,
      completedRounds: 0,
      totalPracticeSeconds: 0,
      totalFactsSolved: 0,
      tableStars: {},
      activeBuddyId: "axolotl",
      ownedCritters: ["axolotl"],
      ownedByCritter: { axolotl: [] },
      outfits: {},
      soundOn: true
    };
  }

  function loadSaveForPin(classCode, pin) {
    const fallback = createDefaultSave();
    if (!pin) return fallback;
    try {
      const raw = localStorage.getItem(getStudentStorageKey(classCode, pin));
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const stars = typeof parsed.stars === "number" && !Number.isNaN(parsed.stars) ? parsed.stars : 0;
      const ownedCritters =
        Array.isArray(parsed.ownedCritters) && parsed.ownedCritters.length > 0
          ? Array.from(new Set(["axolotl", ...parsed.ownedCritters]))
          : ["axolotl"];
      const ownedByCritter =
        parsed.ownedByCritter && typeof parsed.ownedByCritter === "object"
          ? parsed.ownedByCritter
          : { axolotl: [] };
      return {
        stars,
        completedRounds: Number(parsed.completedRounds) || 0,
        totalPracticeSeconds: Number(parsed.totalPracticeSeconds) || 0,
        totalFactsSolved: Number(parsed.totalFactsSolved) || 0,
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
    if (!currentPin || currentRole !== "student") return;
    try {
      localStorage.setItem(getStudentStorageKey(currentClassCode, currentPin), JSON.stringify(saveData));
    } catch {
      // Ignore storage quota errors
    }
  }

  // Anonymous Activity Log (Class Code + PINs only — zero student names!)
  function loadActivityLog() {
    try {
      const raw = localStorage.getItem(ACTIVITY_LOG_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveActivityLog(log) {
    try {
      localStorage.setItem(ACTIVITY_LOG_KEY, JSON.stringify(log));
    } catch {
      // Ignore storage errors
    }
  }

  function recordStudentActivity({ isNewLogin = false } = {}) {
    if (!currentPin || currentRole !== "student") return;
    const scope = sanitizeClassCode(currentClassCode) || "SOLO";
    const key = `${scope}::${currentPin}`;
    const log = loadActivityLog();
    const existing = log[key] || {
      classCode: scope,
      pin: currentPin,
      lastLogin: new Date().toISOString(),
      loginCount: 0,
      practiceSeconds: 0,
      factsSolved: 0
    };

    const updated = {
      classCode: scope,
      pin: currentPin,
      lastLogin: new Date().toISOString(),
      loginCount: existing.loginCount + (isNewLogin ? 1 : 0),
      practiceSeconds: Math.max(existing.practiceSeconds, saveData.totalPracticeSeconds),
      factsSolved: Math.max(existing.factsSolved, saveData.totalFactsSolved)
    };
    log[key] = updated;
    saveActivityLog(log);

    // Optional Supabase Cloud Sync (fires silently when configured)
    if (teacherConfig.cloudUrl && teacherConfig.cloudKey) {
      syncPinActivityToCloud(updated);
    }
  }

  function buildSupabaseHeaders(key, extra = {}) {
    const headers = {
      apikey: key,
      ...extra
    };
    // Only attach Authorization Bearer for legacy JWT anon keys; publishable keys use apikey alone
    if (key && key.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${key}`;
    }
    return headers;
  }

  async function syncPinActivityToCloud(record) {
    if (!teacherConfig.cloudUrl || !teacherConfig.cloudKey) return;
    try {
      await fetch(`${teacherConfig.cloudUrl}/rest/v1/student_activity?on_conflict=class_code,pin`, {
        method: "POST",
        headers: buildSupabaseHeaders(teacherConfig.cloudKey, {
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates"
        }),
        body: JSON.stringify({
          class_code: record.classCode,
          pin: record.pin,
          last_login: record.lastLogin,
          login_count: record.loginCount,
          practice_seconds: record.practiceSeconds,
          facts_solved: record.factsSolved
        })
      });
    } catch {
      // Offline or not configured — local log still preserved
    }
  }

  async function fetchCloudActivityForClass(classCode) {
    if (!teacherConfig.cloudUrl || !teacherConfig.cloudKey || !classCode) return null;
    try {
      const url = `${teacherConfig.cloudUrl}/rest/v1/student_activity?class_code=eq.${encodeURIComponent(classCode)}&select=*`;
      const res = await fetch(url, {
        headers: buildSupabaseHeaders(teacherConfig.cloudKey)
      });
      if (!res.ok) return null;
      const rows = await res.json();
      if (!Array.isArray(rows)) return null;
      const map = {};
      rows.forEach((r) => {
        if (r && r.pin) {
          const pinStr = String(r.pin);
          map[pinStr] = {
            classCode,
            pin: pinStr,
            lastLogin: r.last_login || new Date().toISOString(),
            loginCount: Number(r.login_count) || 1,
            practiceSeconds: Number(r.practice_seconds) || 0,
            factsSolved: Number(r.facts_solved) || 0
          };
        }
      });
      return map;
    } catch {
      return null;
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

  function playLaserSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.16);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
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
    login: document.getElementById("screen-login"),
    teacherPortal: document.getElementById("screen-teacher-portal"),
    home: document.getElementById("screen-home"),
    play: document.getElementById("screen-play"),
    celebrate: document.getElementById("screen-celebrate"),
    critters: document.getElementById("screen-critters"),
    shop: document.getElementById("screen-shop"),
    teacher: document.getElementById("screen-teacher")
  };

  const elTopBar = document.getElementById("top-bar");
  const elActivePinPill = document.getElementById("active-pin-pill");
  const elLoginBuddySvg = document.getElementById("login-buddy-svg");
  const elClassCodeLocked = document.getElementById("class-code-locked");
  const elLockedClassCode = document.getElementById("locked-class-code");
  const elClassCodeInputWrap = document.getElementById("class-code-input-wrap");
  const elStudentClassInput = document.getElementById("student-class-input");
  const elPinDisplay = document.getElementById("pin-display");
  const elLoginError = document.getElementById("login-error");
  const elPinSubmitBtn = document.getElementById("btn-pin-submit");

  const portalTabBtns = document.querySelectorAll("[data-portal-tab]");
  const elPortalTabCreate = document.getElementById("portal-tab-create");
  const elPortalTabOpen = document.getElementById("portal-tab-open");
  const elCreateClassSize = document.getElementById("create-class-size");
  const elTeacherClassCodeInput = document.getElementById("teacher-class-code-input");
  const elTeacherCodeInput = document.getElementById("teacher-code-input");
  const elPortalOpenError = document.getElementById("portal-open-error");
  const elForgotPanel = document.getElementById("forgot-panel");
  const elForgotConfirmInput = document.getElementById("forgot-confirm-input");
  const elForgotError = document.getElementById("forgot-error");
  const elSavedClassesList = document.getElementById("saved-classes-list");

  const elTeacherClassHeading = document.getElementById("teacher-class-heading");
  const elDashTeacherCode = document.getElementById("dash-teacher-code");
  const elDashClassCode = document.getElementById("dash-class-code");
  const elDashStudentLinkPreview = document.getElementById("dash-student-link-preview");
  const elCopyToast = document.getElementById("copy-toast");
  const elClassPinsSummary = document.getElementById("class-pins-summary");
  const elPinsClassCodeLabel = document.getElementById("pins-class-code-label");
  const elClassPinsChips = document.getElementById("class-pins-chips");
  const elLogClassLabel = document.getElementById("log-class-label");
  const elPrintSheet = document.getElementById("print-sheet");
  const elCloudStatusBadge = document.getElementById("cloud-status-badge");
  const elTStatPins = document.getElementById("t-stat-pins");
  const elTStatToday = document.getElementById("t-stat-today");
  const elTStatMins = document.getElementById("t-stat-mins");
  const elTStatFacts = document.getElementById("t-stat-facts");
  const elTeacherLogBody = document.getElementById("teacher-log-body");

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
  const presetChips = document.querySelectorAll(".preset-chip:not(.duration-chip):not(.mode-btn)");
  const durationChips = document.querySelectorAll(".duration-chip");
  const gamePickBtns = document.querySelectorAll(".game-pick-btn");
  const elClassicSubmode = document.getElementById("classic-submode");
  const modeBtns = document.querySelectorAll(".mode-btn");
  const elStartBtn = document.getElementById("btn-start");

  const stageClassic = document.getElementById("stage-classic");
  const stageBalloons = document.getElementById("stage-balloons");
  const stageMatch = document.getElementById("stage-match");
  const stageBakery = document.getElementById("stage-bakery");
  const stageSpace = document.getElementById("stage-space");
  const stageChomp = document.getElementById("stage-chomp");

  const elBalloonEquation = document.getElementById("balloon-equation");
  const elBalloonSky = document.getElementById("balloon-sky");

  const elMatchPairsLabel = document.getElementById("match-pairs-label");
  const elMatchGrid = document.getElementById("match-grid");
  const elMatchShuffleBtn = document.getElementById("btn-match-shuffle");

  const elBakeryTarget = document.getElementById("bakery-target");
  const elBakeryResult = document.getElementById("bakery-result");
  const elBakerySlot1 = document.getElementById("bakery-slot-1");
  const elBakerySlot2 = document.getElementById("bakery-slot-2");
  const elBakeryTray = document.getElementById("bakery-tray");
  const elBakeryHintBtn = document.getElementById("btn-bakery-hint");

  const elSpaceEquation = document.getElementById("space-equation");
  const elSpaceWaveBadge = document.getElementById("space-wave-badge");
  const elSpaceArena = document.getElementById("space-arena");
  const elAlienFormation = document.getElementById("alien-formation");
  const elSpaceLaser = document.getElementById("space-laser");
  const elSpaceShip = document.getElementById("space-ship");

  const elChompEquation = document.getElementById("chomp-equation");
  const elChompPelletsBadge = document.getElementById("chomp-pellets-badge");
  const elChompGrid = document.getElementById("chomp-grid");
  const elChompPlayer = document.getElementById("chomp-player");
  const elChompGhost = document.getElementById("chomp-ghost");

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
    elTopBar.classList.toggle(
      "hidden",
      name === "login" || name === "teacherPortal" || name === "teacher"
    );
    Object.entries(screens).forEach(([key, sec]) => {
      sec.classList.toggle("active", key === name);
    });
    if (
      name !== "critters" &&
      name !== "shop" &&
      name !== "login" &&
      name !== "teacherPortal" &&
      name !== "teacher"
    ) {
      previousScreen = name;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function refreshHeaderAndBuddies() {
    if (elActivePinPill && currentPin) {
      elActivePinPill.textContent = currentClassCode
        ? `${currentClassCode} • #${currentPin}`
        : `PIN #${currentPin}`;
    }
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

  gamePickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      playTapSound();
      selectedGame = btn.dataset.game || "classic";
      gamePickBtns.forEach((b) => b.classList.toggle("active", b === btn));
      elClassicSubmode.classList.toggle("hidden", selectedGame !== "classic");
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
      a * (b + 2),
      a * Math.max(1, b - 2),
      correct + a,
      correct - a,
      correct + b,
      correct - b,
      correct + 2,
      correct - 2,
      correct + 3,
      correct - 3,
      correct + 4,
      correct - 4,
      correct + 6,
      correct - 6,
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
  function stopBalloonLoop() {
    if (balloonAnimId) {
      cancelAnimationFrame(balloonAnimId);
      balloonAnimId = null;
    }
  }

  function stopChompGhost() {
    if (chompGhostTimerId) {
      clearInterval(chompGhostTimerId);
      chompGhostTimerId = null;
    }
  }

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
    stopBalloonLoop();
    stopChompGhost();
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

      // Award 1 star for every 1 minute (60 seconds) of active practice time
      if (saveData.totalPracticeSeconds % 60 === 0) {
        saveData.stars += 1;
        roundStarsEarned += 1;
        persistSave();
        recordStudentActivity();
        refreshHeaderAndBuddies();
      } else if (sessionElapsedSec % 10 === 0) {
        persistSave();
        recordStudentActivity();
      }

      if (sessionElapsedSec >= sessionTotalSec) {
        sessionTimeUp = true;
        stopSessionTimer();
        elWrapUpBanner.textContent = `🌟 Awesome ${sessionMinutes} minutes! Finish this last problem to see your practice summary!`;
        if (currentSolved) {
          showCelebrationScreen();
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

    // Toggle active game stage
    stageClassic.classList.toggle("hidden", selectedGame !== "classic");
    stageBalloons.classList.toggle("hidden", selectedGame !== "balloons");
    stageMatch.classList.toggle("hidden", selectedGame !== "match");
    stageBakery.classList.toggle("hidden", selectedGame !== "bakery");
    stageSpace.classList.toggle("hidden", selectedGame !== "space");
    stageChomp.classList.toggle("hidden", selectedGame !== "chomp");

    refreshHeaderAndBuddies();
    showScreen("play");
    updateSessionUI();
    startSessionTimer();

    if (selectedGame === "balloons") {
      startBalloonQuestion(false);
    } else if (selectedGame === "match") {
      startMatchBoard(false);
    } else if (selectedGame === "bakery") {
      startBakeryOrder(false);
    } else if (selectedGame === "space") {
      spaceWave = 1;
      startSpaceWave(false);
    } else if (selectedGame === "chomp") {
      chompMazeIndex = 0;
      chompLevel = 1;
      chompPelletsEaten = 0;
      startChompRound(false, true);
    } else {
      renderCurrentQuestion(false);
    }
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

    // Track facts solved (stars are earned from practice time!)
    saveData.tableStars[q.table] = (saveData.tableStars[q.table] || 0) + 1;
    saveData.totalFactsSolved = (saveData.totalFactsSolved || 0) + 1;
    questionsSolvedInRound += 1;

    if (!currentMissed) {
      roundFirstTryWins += 1;
    }

    persistSave();
    recordStudentActivity();
    updateSessionUI();

    const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
    setSpeech(`${praise} (${q.a} × ${q.b} = ${q.answer})`, "success");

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
  // MINI-GAME 2: BALLOON POP
  // ---------------------------------------------------------
  const BALLOON_COLORS = [
    "#ff7b54",
    "#4ea8de",
    "#a864fd",
    "#38c172",
    "#ff758f",
    "#ff9f1c"
  ];

  function startBalloonQuestion(keepSpeech = false) {
    stopBalloonLoop();
    const q = pullNextQuestion();
    currentQuestion = q;
    currentSolved = false;
    currentMissed = false;

    elBalloonEquation.textContent = `${q.a} × ${q.b} = ?`;
    if (!keepSpeech) {
      setSpeech("Tap the floating balloon with the right answer to POP it! 🎈", "neutral");
    }

    // Build 6 unique balloon values (1 correct + 5 smart distractors)
    const vals = new Set(generateChoices(q.a, q.b, q.answer));
    let extraOffset = 3;
    while (vals.size < 6) {
      const candidate = q.answer + (extraOffset % 2 === 0 ? extraOffset : -extraOffset);
      if (candidate > 0 && candidate <= 156) vals.add(candidate);
      extraOffset++;
    }
    const shuffled = Array.from(vals);
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    elBalloonSky.innerHTML = "";
    activeBalloons = [];

    const skyWidth = Math.max(300, elBalloonSky.clientWidth || 560);
    const skyHeight = 350;
    const laneWidth = (skyWidth - 96) / shuffled.length;

    shuffled.forEach((val, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sky-balloon";
      btn.textContent = String(val);
      btn.style.background = BALLOON_COLORS[idx % BALLOON_COLORS.length];

      const x = Math.max(10, Math.min(skyWidth - 96, idx * laneWidth + 12 + (Math.random() - 0.5) * 18));
      const y = 70 + (idx % 3) * 85 + Math.random() * 45;
      const speed = 0.42 + Math.random() * 0.34;
      const swayPhase = Math.random() * Math.PI * 2;

      btn.style.left = `${x}px`;
      btn.style.top = `${y}px`;

      btn.addEventListener("click", () => {
        if (currentSolved || sessionPaused) return;
        if (val === q.answer) {
          currentSolved = true;
          btn.classList.add("popped");
          playCorrectSound();
          launchConfetti(36);

          elPlayBuddy.classList.remove("happy-jump");
          void elPlayBuddy.offsetWidth;
          elPlayBuddy.classList.add("happy-jump");

          saveData.tableStars[q.table] = (saveData.tableStars[q.table] || 0) + 1;
          saveData.totalFactsSolved = (saveData.totalFactsSolved || 0) + 1;
          questionsSolvedInRound += 1;
          if (!currentMissed) roundFirstTryWins += 1;
          persistSave();
          recordStudentActivity();
          updateSessionUI();

          const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
          setSpeech(`POP! ${praise} (${q.a} × ${q.b} = ${q.answer}) 🎈`, "success");

          if (autoAdvanceTimerId) clearTimeout(autoAdvanceTimerId);
          autoAdvanceTimerId = setTimeout(() => {
            autoAdvanceTimerId = null;
            if (!screens.play.classList.contains("active")) return;
            if (!sessionTimeUp) {
              startBalloonQuestion(true);
            } else {
              showCelebrationScreen();
            }
          }, 480);
        } else {
          btn.classList.add("wiggle-off");
          btn.disabled = true;
          handleWrongAttempt(q);
        }
      });

      elBalloonSky.appendChild(btn);
      activeBalloons.push({ el: btn, baseX: x, y, speed, swayPhase, t: 0 });
    });

    function animateBalloons() {
      if (!screens.play.classList.contains("active") || selectedGame !== "balloons") {
        balloonAnimId = null;
        return;
      }
      if (!sessionPaused && !currentSolved) {
        for (const b of activeBalloons) {
          b.y -= b.speed;
          b.t += 0.025;
          if (b.y < -120) {
            b.y = skyHeight + 25;
          }
          const swayX = b.baseX + Math.sin(b.t + b.swayPhase) * 10;
          b.el.style.top = `${b.y}px`;
          b.el.style.left = `${swayX}px`;
        }
      }
      balloonAnimId = requestAnimationFrame(animateBalloons);
    }

    balloonAnimId = requestAnimationFrame(animateBalloons);
  }

  // ---------------------------------------------------------
  // MINI-GAME 3: CRITTER MATCH (MEMORY FLIP)
  // ---------------------------------------------------------
  function startMatchBoard(keepSpeech = false) {
    matchFlippedIndices = [];
    matchLockBoard = false;
    matchPairsFound = 0;
    currentSolved = false;
    currentMissed = false;

    elMatchPairsLabel.textContent = "Pairs found: 0 / 6";
    if (!keepSpeech) {
      setSpeech("Flip 2 cards to match each multiplication fact with its answer! 🃏", "neutral");
    }

    // Pick 6 facts with DISTINCT products so matching is always unambiguous
    const chosenPairs = [];
    const usedProducts = new Set();
    let safety = 0;
    while (chosenPairs.length < 6 && safety < 120) {
      safety++;
      const q = pullNextQuestion();
      if (!usedProducts.has(q.answer)) {
        usedProducts.add(q.answer);
        chosenPairs.push(q);
      }
    }

    // Build 12 cards (6 equations + 6 answers)
    const deck = [];
    chosenPairs.forEach((q, idx) => {
      deck.push({ pairId: idx, kind: "eq", label: `${q.a} × ${q.b}`, fact: q, matched: false });
      deck.push({ pairId: idx, kind: "ans", label: String(q.answer), fact: q, matched: false });
    });

    // Shuffle deck
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    matchCards = deck;

    elMatchGrid.innerHTML = "";
    matchCards.forEach((card, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `match-card face-down card-${card.kind}`;
      btn.innerHTML = `
        <span class="match-card-back" aria-hidden="true">🌟</span>
        <span class="match-card-front">${card.label}</span>
      `;
      btn.addEventListener("click", () => handleMatchCardClick(idx, btn));
      card.el = btn;
      elMatchGrid.appendChild(btn);
    });
  }

  function handleMatchCardClick(idx, btn) {
    if (matchLockBoard || sessionPaused) return;
    const card = matchCards[idx];
    if (card.matched || matchFlippedIndices.includes(idx)) return;

    playTapSound();
    btn.classList.remove("face-down");
    btn.classList.add("flipped");
    matchFlippedIndices.push(idx);

    if (matchFlippedIndices.length === 2) {
      matchLockBoard = true;
      const [i1, i2] = matchFlippedIndices;
      const c1 = matchCards[i1];
      const c2 = matchCards[i2];

      if (c1.pairId === c2.pairId && c1.kind !== c2.kind) {
        // Match found!
        c1.matched = true;
        c2.matched = true;
        c1.el.classList.add("matched");
        c2.el.classList.add("matched");
        c1.el.disabled = true;
        c2.el.disabled = true;

        matchPairsFound += 1;
        elMatchPairsLabel.textContent = `Pairs found: ${matchPairsFound} / 6`;

        playCorrectSound();
        launchConfetti(28);
        elPlayBuddy.classList.remove("happy-jump");
        void elPlayBuddy.offsetWidth;
        elPlayBuddy.classList.add("happy-jump");

        const q = c1.fact;
        saveData.tableStars[q.table] = (saveData.tableStars[q.table] || 0) + 1;
        saveData.totalFactsSolved = (saveData.totalFactsSolved || 0) + 1;
        questionsSolvedInRound += 1;
        roundFirstTryWins += 1;
        persistSave();
        recordStudentActivity();
        updateSessionUI();

        setSpeech(`Match! ${q.a} × ${q.b} = ${q.answer}! 🎉`, "success");
        matchFlippedIndices = [];
        matchLockBoard = false;

        if (sessionTimeUp || matchPairsFound >= 6) {
          currentSolved = true;
          launchConfetti(60);
          if (autoAdvanceTimerId) clearTimeout(autoAdvanceTimerId);
          autoAdvanceTimerId = setTimeout(() => {
            autoAdvanceTimerId = null;
            if (!screens.play.classList.contains("active")) return;
            if (!sessionTimeUp) {
              setSpeech("Board cleared! Here comes a fresh set of cards! 🃏", "success");
              startMatchBoard(true);
            } else {
              showCelebrationScreen();
            }
          }, 850);
        }
      } else {
        // Not a match — gentle wiggle then flip back
        c1.el.classList.add("mismatch");
        c2.el.classList.add("mismatch");
        playGentleRetrySound();
        setSpeech("Not a match yet — remember where those cards are and try again!", "encourage");

        setTimeout(() => {
          c1.el.classList.remove("flipped", "mismatch");
          c2.el.classList.remove("flipped", "mismatch");
          c1.el.classList.add("face-down");
          c2.el.classList.add("face-down");
          matchFlippedIndices = [];
          matchLockBoard = false;
        }, 780);
      }
    }
  }

  // ---------------------------------------------------------
  // MINI-GAME 4: CRITTER BAKERY (FACTOR BUILDER)
  // ---------------------------------------------------------
  const CUPCAKE_PALETTES = [
    { frosting: "#ff9ebb", stroke: "#d94b68", liner: "#4ea8de", linerStroke: "#2d82b7" },
    { frosting: "#c7b8ff", stroke: "#8a74e8", liner: "#ff7b54", linerStroke: "#df5832" },
    { frosting: "#ffe599", stroke: "#d9a638", liner: "#ff758f", linerStroke: "#d94b68" },
    { frosting: "#9be7b5", stroke: "#2f9e5b", liner: "#a864fd", linerStroke: "#7e3fd6" }
  ];

  function buildCupcakeTileSvg(palette) {
    return `<svg class="cupcake-tile-svg" viewBox="0 0 100 104" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="50" cy="14" r="7.5" fill="#ff4d6d" stroke="#c9184a" stroke-width="2.2"/>
      <path d="M50,7 Q56,1 60,4" fill="none" stroke="#2f9e5b" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M16,52 Q16,30 34,30 Q38,17 50,19 Q62,17 66,30 Q84,30 84,52 Q84,60 76,60 L24,60 Q16,60 16,52 Z" fill="${palette.frosting}" stroke="${palette.stroke}" stroke-width="3"/>
      <circle cx="32" cy="40" r="2.6" fill="#ffca3a"/>
      <circle cx="46" cy="32" r="2.6" fill="#ffffff"/>
      <circle cx="66" cy="39" r="2.6" fill="#38c172"/>
      <circle cx="57" cy="46" r="2.4" fill="#4ea8de"/>
      <polygon points="22,56 78,56 70,96 30,96" fill="${palette.liner}" stroke="${palette.linerStroke}" stroke-width="3" stroke-linejoin="round"/>
      <line x1="36" y1="58" x2="40" y2="94" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2.5"/>
      <line x1="50" y1="58" x2="50" y2="94" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2.5"/>
      <line x1="64" y1="58" x2="60" y2="94" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2.5"/>
    </svg>`;
  }

  function startBakeryOrder(keepSpeech = false) {
    const q = pullNextQuestion();
    currentQuestion = q;
    currentSolved = false;
    currentMissed = false;
    bakeryTarget = q.answer;
    bakeryFactors = [q.a, q.b];
    bakerySelected = [];
    bakeryLock = false;

    elBakeryTarget.textContent = String(bakeryTarget);
    elBakeryResult.textContent = String(bakeryTarget);
    updateBakerySlots();

    if (!keepSpeech) {
      setSpeech(`Tap 2 number cupcakes that multiply to make ${bakeryTarget}! 🧁`, "neutral");
    }

    // Build 8 cupcake tiles: guaranteed to contain q.a and q.b + 6 other numbers 1..12
    const cupcakes = [q.a, q.b];
    const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((n) => n !== q.a && n !== q.b);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    while (cupcakes.length < 8 && pool.length > 0) {
      cupcakes.push(pool.shift());
    }

    // Shuffle cupcakes
    for (let i = cupcakes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cupcakes[i], cupcakes[j]] = [cupcakes[j], cupcakes[i]];
    }

    elBakeryTray.innerHTML = "";
    cupcakes.forEach((num, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cupcake-tile";
      const palette = CUPCAKE_PALETTES[idx % CUPCAKE_PALETTES.length];
      btn.innerHTML = `${buildCupcakeTileSvg(palette)}<span class="cupcake-tile-num">${num}</span>`;
      btn.setAttribute("aria-label", `Cupcake ${num}`);
      btn.addEventListener("click", () => handleCookieClick(idx, num, btn));
      elBakeryTray.appendChild(btn);
    });
  }

  function updateBakerySlots(baked = false) {
    const s1 = bakerySelected[0];
    const s2 = bakerySelected[1];

    elBakerySlot1.textContent = s1 ? String(s1.num) : "?";
    elBakerySlot2.textContent = s2 ? String(s2.num) : "?";

    elBakerySlot1.classList.toggle("filled", Boolean(s1));
    elBakerySlot2.classList.toggle("filled", Boolean(s2));
    elBakerySlot1.classList.toggle("baked", baked);
    elBakerySlot2.classList.toggle("baked", baked);
  }

  function handleCookieClick(idx, num, btn) {
    if (bakeryLock || currentSolved || sessionPaused) return;

    // Toggle off if already selected
    const existingIdx = bakerySelected.findIndex((s) => s.idx === idx);
    if (existingIdx !== -1) {
      playTapSound();
      bakerySelected.splice(existingIdx, 1);
      btn.classList.remove("selected");
      updateBakerySlots(false);
      return;
    }

    playTapSound();
    btn.classList.add("selected");
    bakerySelected.push({ idx, num, btn });
    updateBakerySlots(false);

    if (bakerySelected.length === 2) {
      bakeryLock = true;
      const [c1, c2] = bakerySelected;
      const prod = c1.num * c2.num;

      if (prod === bakeryTarget) {
        currentSolved = true;
        c1.btn.classList.add("baked-win");
        c2.btn.classList.add("baked-win");
        updateBakerySlots(true);

        playCorrectSound();
        launchConfetti(36);
        elPlayBuddy.classList.remove("happy-jump");
        void elPlayBuddy.offsetWidth;
        elPlayBuddy.classList.add("happy-jump");

        saveData.tableStars[currentQuestion.table] = (saveData.tableStars[currentQuestion.table] || 0) + 1;
        saveData.totalFactsSolved = (saveData.totalFactsSolved || 0) + 1;
        questionsSolvedInRound += 1;
        if (!currentMissed) roundFirstTryWins += 1;
        persistSave();
        recordStudentActivity();
        updateSessionUI();

        setSpeech(`Yum! ${c1.num} × ${c2.num} = ${bakeryTarget}! Freshly baked! 🧁✨`, "success");

        if (autoAdvanceTimerId) clearTimeout(autoAdvanceTimerId);
        autoAdvanceTimerId = setTimeout(() => {
          autoAdvanceTimerId = null;
          if (!screens.play.classList.contains("active")) return;
          if (!sessionTimeUp) {
            startBakeryOrder(true);
          } else {
            showCelebrationScreen();
          }
        }, 580);
      } else {
        if (!currentMissed) {
          currentMissed = true;
          roundTrickyFacts.push(`${currentQuestion.a} × ${currentQuestion.b} = ${bakeryTarget}`);
        }
        playGentleRetrySound();
        c1.btn.classList.add("wiggle");
        c2.btn.classList.add("wiggle");
        setSpeech(`${c1.num} × ${c2.num} = ${prod} — close! Try 2 different cupcakes to make ${bakeryTarget}!`, "encourage");

        setTimeout(() => {
          c1.btn.classList.remove("selected", "wiggle");
          c2.btn.classList.remove("selected", "wiggle");
          bakerySelected = [];
          bakeryLock = false;
          updateBakerySlots(false);
        }, 620);
      }
    }
  }

  // ---------------------------------------------------------
  // MINI-GAME 5: SPACE BLASTERS (GALAGA-STYLE ALIEN ATTACK)
  // ---------------------------------------------------------
  const ALIEN_PALETTES = [
    { body: "#ff5c8a", wing: "#ff9ebb", eye: "#ffca3a" },
    { body: "#38f9d7", wing: "#4ea8de", eye: "#ffffff" },
    { body: "#a864fd", wing: "#d4b8fc", eye: "#ffca3a" },
    { body: "#ff9f1c", wing: "#ffd166", eye: "#ffffff" }
  ];

  function buildAlienSvg(palette) {
    return `<svg class="alien-ship-svg" viewBox="0 0 110 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12,48 Q8,26 28,28 L34,14 L44,24 L66,24 L76,14 L82,28 Q102,26 98,48 Q94,68 78,70 L70,84 L58,72 L52,72 L40,84 L32,70 Q16,68 12,48 Z" fill="${palette.body}" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="22" cy="48" rx="9" ry="14" fill="${palette.wing}" opacity="0.85"/>
      <ellipse cx="88" cy="48" rx="9" ry="14" fill="${palette.wing}" opacity="0.85"/>
      <circle cx="40" cy="36" r="5" fill="${palette.eye}"/>
      <circle cx="70" cy="36" r="5" fill="${palette.eye}"/>
    </svg>`;
  }

  function positionShipUnderAlien(index) {
    if (!spaceAlienButtons.length) return;
    spaceSelectedIndex = Math.max(0, Math.min(spaceAlienButtons.length - 1, index));

    spaceAlienButtons.forEach((b, i) => {
      b.classList.toggle("targeted", i === spaceSelectedIndex && !b.disabled);
    });

    const targetBtn = spaceAlienButtons[spaceSelectedIndex];
    if (!targetBtn) return;
    const arenaRect = elSpaceArena.getBoundingClientRect();
    const alienRect = targetBtn.getBoundingClientRect();
    if (arenaRect.width > 0 && alienRect.width > 0) {
      const centerX = alienRect.left - arenaRect.left + alienRect.width / 2;
      elSpaceShip.style.left = `${centerX}px`;
    } else {
      const pct = ((spaceSelectedIndex + 0.5) / spaceAlienButtons.length) * 100;
      elSpaceShip.style.left = `${pct}%`;
    }
  }

  function moveSpaceAim(delta) {
    if (!spaceAlienButtons.length || currentSolved || sessionPaused) return;
    const n = spaceAlienButtons.length;
    for (let step = 1; step <= n; step++) {
      const next = (spaceSelectedIndex + delta * step + n * 4) % n;
      if (!spaceAlienButtons[next].disabled) {
        playTapSound();
        positionShipUnderAlien(next);
        return;
      }
    }
  }

  function fireSpaceAtSelected() {
    const targetBtn = spaceAlienButtons[spaceSelectedIndex];
    if (targetBtn && !targetBtn.disabled && !currentSolved && !sessionPaused) {
      targetBtn.click();
    }
  }

  function startSpaceWave(keepSpeech = false) {
    const q = pullNextQuestion();
    currentQuestion = q;
    currentSolved = false;
    currentMissed = false;
    spaceAlienButtons = [];
    spaceSelectedIndex = 0;

    elSpaceEquation.textContent = `${q.a} × ${q.b} = ?`;
    elSpaceWaveBadge.textContent = `Wave ${spaceWave}`;
    elSpaceLaser.classList.add("hidden");

    if (!keepSpeech) {
      setSpeech("Use ← → arrows to aim & Spacebar to blast — or tap the right alien! 🚀", "neutral");
    }

    const choices = generateChoices(q.a, q.b, q.answer);

    // Guarantee the right alien never spawns in the exact same column twice in a row
    const answerIdx = choices.indexOf(q.answer);
    if (answerIdx === lastSpaceAnswerSlot && choices.length > 1) {
      const otherSlots = [0, 1, 2, 3].filter((i) => i !== lastSpaceAnswerSlot);
      const swapWith = otherSlots[Math.floor(Math.random() * otherSlots.length)];
      [choices[answerIdx], choices[swapWith]] = [choices[swapWith], choices[answerIdx]];
    }
    lastSpaceAnswerSlot = choices.indexOf(q.answer);

    elAlienFormation.innerHTML = "";

    choices.forEach((val, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "alien-ship";
      const palette = ALIEN_PALETTES[idx % ALIEN_PALETTES.length];
      btn.innerHTML = `${buildAlienSvg(palette)}<span class="alien-num">${val}</span>`;
      btn.setAttribute("aria-label", `Alien ${val}`);

      btn.addEventListener("mouseenter", () => {
        if (!currentSolved && !sessionPaused && !btn.disabled) {
          positionShipUnderAlien(idx);
        }
      });

      btn.addEventListener("click", () => {
        if (currentSolved || sessionPaused) return;

        positionShipUnderAlien(idx);
        const arenaRect = elSpaceArena.getBoundingClientRect();
        const alienRect = btn.getBoundingClientRect();
        const centerX = alienRect.left - arenaRect.left + alienRect.width / 2;
        elSpaceShip.style.left = `${centerX}px`;

        elSpaceLaser.style.left = `${centerX}px`;
        elSpaceLaser.classList.remove("hidden");
        void elSpaceLaser.offsetWidth;

        playLaserSound();

        if (val === q.answer) {
          currentSolved = true;
          btn.classList.add("blasted");
          setTimeout(() => playCorrectSound(), 110);
          launchConfetti(42);

          elPlayBuddy.classList.remove("happy-jump");
          void elPlayBuddy.offsetWidth;
          elPlayBuddy.classList.add("happy-jump");

          saveData.tableStars[q.table] = (saveData.tableStars[q.table] || 0) + 1;
          saveData.totalFactsSolved = (saveData.totalFactsSolved || 0) + 1;
          questionsSolvedInRound += 1;
          spaceWave += 1;
          if (!currentMissed) roundFirstTryWins += 1;
          persistSave();
          recordStudentActivity();
          updateSessionUI();

          const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
          setSpeech(`ZAP! ${praise} (${q.a} × ${q.b} = ${q.answer}) 👾✨`, "success");

          if (autoAdvanceTimerId) clearTimeout(autoAdvanceTimerId);
          autoAdvanceTimerId = setTimeout(() => {
            autoAdvanceTimerId = null;
            if (!screens.play.classList.contains("active")) return;
            if (!sessionTimeUp) {
              startSpaceWave(true);
            } else {
              showCelebrationScreen();
            }
          }, 520);
        } else {
          btn.classList.add("shielded");
          btn.classList.remove("targeted");
          btn.disabled = true;
          setTimeout(() => elSpaceLaser.classList.add("hidden"), 260);
          handleWrongAttempt(q);
          moveSpaceAim(1);
        }
      });

      elAlienFormation.appendChild(btn);
      spaceAlienButtons.push(btn);
    });

    requestAnimationFrame(() => positionShipUnderAlien(0));
  }

  // ---------------------------------------------------------
  // MINI-GAME 6: CRITTER CHOMP (PAC-MAN STYLE MAZE)
  // 4 distinct layouts — clear every pellet to unlock the next maze!
  // ---------------------------------------------------------
  const CHOMP_MAZES = [
    {
      name: "Classic Arcade",
      grid: [
        "...........",
        ".##.###.##.",
        "...........",
        ".#.##.##.#.",
        "...........",
        ".##.###.##.",
        "..........."
      ]
    },
    {
      name: "Twin Chambers",
      grid: [
        "...........",
        ".#.#...#.#.",
        "...........",
        ".##.#.#.##.",
        "...........",
        ".#.#...#.#.",
        "..........."
      ]
    },
    {
      name: "Diamond Vault",
      grid: [
        "...........",
        ".###.#.###.",
        "...........",
        ".##.....##.",
        "...........",
        ".###.#.###.",
        "..........."
      ]
    },
    {
      name: "Starlight Lanes",
      grid: [
        "...........",
        ".#.##.##.#.",
        "...........",
        ".#.#...#.#.",
        "...........",
        ".#.##.##.#.",
        "..........."
      ]
    }
  ];
  const CHOMP_COLS = 11;
  const CHOMP_ROWS = 7;
  const CHOMP_ORB_CORNERS = [
    { x: 0, y: 0 },
    { x: 10, y: 0 },
    { x: 0, y: 6 },
    { x: 10, y: 6 }
  ];
  // Friendly loop patrol for the goofy ghost (open on all 4 maze layouts)
  const CHOMP_GHOST_PATH = [
    { x: 0, y: 2 }, { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 4, y: 2 },
    { x: 5, y: 2 }, { x: 6, y: 2 }, { x: 7, y: 2 }, { x: 8, y: 2 }, { x: 9, y: 2 },
    { x: 10, y: 2 }, { x: 10, y: 3 }, { x: 10, y: 4 }, { x: 9, y: 4 }, { x: 8, y: 4 },
    { x: 7, y: 4 }, { x: 6, y: 4 }, { x: 5, y: 4 }, { x: 4, y: 4 }, { x: 3, y: 4 },
    { x: 2, y: 4 }, { x: 1, y: 4 }, { x: 0, y: 4 }, { x: 0, y: 3 }
  ];
  let chompGhostPathIdx = 0;

  function getCurrentChompMaze() {
    return CHOMP_MAZES[chompMazeIndex % CHOMP_MAZES.length];
  }

  function updateChompHudBadge() {
    elChompPelletsBadge.textContent = `Maze ${chompLevel} • 🟡 ${chompPellets.size} left`;
  }

  function playWakaSound() {
    chompWakaToggle = !chompWakaToggle;
    playTone(chompWakaToggle ? 360 : 460, 0, 0.065, "triangle", 0.08);
  }

  function isChompWall(x, y) {
    if (x < 0 || x >= CHOMP_COLS || y < 0 || y >= CHOMP_ROWS) return true;
    return getCurrentChompMaze().grid[y][x] === "#";
  }

  function positionChompActors() {
    elChompPlayer.style.transform = `translate(${chompPlayer.x * 100}%, ${chompPlayer.y * 100}%)`;
    elChompGhost.style.transform = `translate(${chompGhost.x * 100}%, ${chompGhost.y * 100}%)`;
  }

  function renderChompMazeDom() {
    const mazeGrid = getCurrentChompMaze().grid;
    elChompGrid.innerHTML = "";
    const orbMap = new Map();
    chompOrbs.forEach((o) => {
      if (!o.eaten) orbMap.set(`${o.x},${o.y}`, o);
    });

    for (let y = 0; y < CHOMP_ROWS; y++) {
      for (let x = 0; x < CHOMP_COLS; x++) {
        const cell = document.createElement("div");
        const key = `${x},${y}`;
        cell.className = "maze-cell" + (mazeGrid[y][x] === "#" ? " wall" : "");
        cell.dataset.x = String(x);
        cell.dataset.y = String(y);

        if (orbMap.has(key)) {
          const orb = orbMap.get(key);
          const orbEl = document.createElement("div");
          orbEl.className = "maze-orb";
          orbEl.textContent = String(orb.value);
          orb.el = orbEl;
          cell.appendChild(orbEl);
        } else if (chompPellets.has(key)) {
          const dot = document.createElement("span");
          dot.className = "maze-pellet";
          cell.appendChild(dot);
        }

        elChompGrid.appendChild(cell);
      }
    }

    const buddy = getActiveBuddy();
    elChompPlayer.innerHTML = `<div class="chomp-player-inner">${renderCritterSvg(buddy, true)}</div>`;
    updateChompHudBadge();
    positionChompActors();
  }

  function handleChompGhostCollision() {
    if (currentSolved || sessionPaused) return;
    currentSolved = true;
    playGentleRetrySound();
    setSpeech("Boo! The ghost tagged you — restarting with a fresh question!", "encourage");

    if (autoAdvanceTimerId) clearTimeout(autoAdvanceTimerId);
    autoAdvanceTimerId = setTimeout(() => {
      autoAdvanceTimerId = null;
      if (!screens.play.classList.contains("active") || selectedGame !== "chomp") return;
      if (!sessionTimeUp) {
        // Reset positions and question, but KEEP already-chomped pellets so they can finish the board!
        chompPlayer = { x: 5, y: 3 };
        chompGhostPathIdx = 0;
        chompGhost = { ...CHOMP_GHOST_PATH[0] };
        startChompRound(true, false);
      } else {
        showCelebrationScreen();
      }
    }, 680);
  }

  function advanceToNextChompMaze() {
    currentSolved = true;
    chompLevel += 1;
    chompMazeIndex = (chompMazeIndex + 1) % CHOMP_MAZES.length;
    const nextMaze = getCurrentChompMaze();
    playCelebrateSound();
    launchConfetti(85);
    setSpeech(`🎉 BOARD CLEARED! Welcome to Maze ${chompLevel}: ${nextMaze.name}! 🟡`, "success");

    if (autoAdvanceTimerId) clearTimeout(autoAdvanceTimerId);
    autoAdvanceTimerId = setTimeout(() => {
      autoAdvanceTimerId = null;
      if (!screens.play.classList.contains("active") || selectedGame !== "chomp") return;
      if (!sessionTimeUp) {
        startChompRound(true, true);
      } else {
        showCelebrationScreen();
      }
    }, 1050);
  }

  function startChompGhostLoop() {
    stopChompGhost();
    chompGhostTimerId = setInterval(() => {
      if (!screens.play.classList.contains("active") || selectedGame !== "chomp") {
        stopChompGhost();
        return;
      }
      if (sessionPaused || currentSolved) return;
      chompGhostPathIdx = (chompGhostPathIdx + 1) % CHOMP_GHOST_PATH.length;
      chompGhost = { ...CHOMP_GHOST_PATH[chompGhostPathIdx] };
      positionChompActors();

      if (chompGhost.x === chompPlayer.x && chompGhost.y === chompPlayer.y) {
        handleChompGhostCollision();
      }
    }, 640);
  }

  function startChompRound(keepSpeech = false, resetBoard = false) {
    const q = pullNextQuestion();
    const mazeGrid = getCurrentChompMaze().grid;
    currentQuestion = q;
    currentSolved = false;
    currentMissed = false;

    elChompEquation.textContent = `${q.a} × ${q.b} = ?`;
    elChompGhost.classList.remove("dizzy");

    if (resetBoard) {
      chompPlayer = { x: 5, y: 3 };
      chompGhostPathIdx = 0;
      chompGhost = { ...CHOMP_GHOST_PATH[0] };

      // Fill every open corridor with golden pellets for the new maze layout
      chompPellets = new Set();
      for (let y = 0; y < CHOMP_ROWS; y++) {
        for (let x = 0; x < CHOMP_COLS; x++) {
          if (mazeGrid[y][x] === "." && !(x === chompPlayer.x && y === chompPlayer.y)) {
            chompPellets.add(`${x},${y}`);
          }
        }
      }
    }

    // Generate 4 choices and vary which corner holds the right answer
    const choices = generateChoices(q.a, q.b, q.answer);
    const ansIdx = choices.indexOf(q.answer);
    if (ansIdx === lastChompAnswerCorner) {
      const others = [0, 1, 2, 3].filter((i) => i !== lastChompAnswerCorner);
      const swapWith = others[Math.floor(Math.random() * others.length)];
      [choices[ansIdx], choices[swapWith]] = [choices[swapWith], choices[ansIdx]];
    }
    lastChompAnswerCorner = choices.indexOf(q.answer);

    // If the player is standing right on one of the 4 corners, move them to center so they don't auto-eat on spawn
    if (CHOMP_ORB_CORNERS.some((c) => c.x === chompPlayer.x && c.y === chompPlayer.y)) {
      chompPlayer = { x: 5, y: 3 };
    }

    chompOrbs = CHOMP_ORB_CORNERS.map((pos, idx) => {
      chompPellets.delete(`${pos.x},${pos.y}`);
      return {
        x: pos.x,
        y: pos.y,
        value: choices[idx],
        isCorrect: choices[idx] === q.answer,
        eaten: false,
        el: null
      };
    });

    if (!keepSpeech) {
      setSpeech(`Maze ${chompLevel}: ${getCurrentChompMaze().name} — chomp dots & eat the right answer orb! 🟡`, "neutral");
    }

    renderChompMazeDom();
    startChompGhostLoop();
  }

  function moveChompPlayer(dx, dy) {
    if (!screens.play.classList.contains("active") || selectedGame !== "chomp") return;
    if (currentSolved || sessionPaused) return;

    const nx = chompPlayer.x + dx;
    const ny = chompPlayer.y + dy;
    if (isChompWall(nx, ny)) return;

    chompPlayer = { x: nx, y: ny };
    positionChompActors();

    // If the critter bumps into the ghost, restart with a different question!
    if (chompGhost.x === nx && chompGhost.y === ny) {
      handleChompGhostCollision();
      return;
    }

    const key = `${nx},${ny}`;

    // Eat golden pellet if present
    if (chompPellets.has(key)) {
      chompPellets.delete(key);
      chompPelletsEaten += 1;
      updateChompHudBadge();
      const cell = elChompGrid.querySelector(`.maze-cell[data-x="${nx}"][data-y="${ny}"]`);
      if (cell) {
        const dot = cell.querySelector(".maze-pellet");
        if (dot) dot.remove();
      }
      playWakaSound();

      // If they just chomped the VERY LAST pellet on the board, unlock the next maze layout!
      if (chompPellets.size === 0) {
        advanceToNextChompMaze();
        return;
      }
    }

    // Check if player chomped an Answer Orb!
    const orb = chompOrbs.find((o) => !o.eaten && o.x === nx && o.y === ny);
    if (orb) {
      orb.eaten = true;
      if (orb.isCorrect) {
        currentSolved = true;
        if (orb.el) orb.el.classList.add("orb-win");
        elChompGhost.classList.add("dizzy");
        playCorrectSound();
        launchConfetti(48);

        elPlayBuddy.classList.remove("happy-jump");
        void elPlayBuddy.offsetWidth;
        elPlayBuddy.classList.add("happy-jump");

        saveData.tableStars[currentQuestion.table] = (saveData.tableStars[currentQuestion.table] || 0) + 1;
        saveData.totalFactsSolved = (saveData.totalFactsSolved || 0) + 1;
        questionsSolvedInRound += 1;
        if (!currentMissed) roundFirstTryWins += 1;
        persistSave();
        recordStudentActivity();
        updateSessionUI();

        const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
        setSpeech(`CHOMP! ${praise} (${currentQuestion.a} × ${currentQuestion.b} = ${currentQuestion.answer}) 🟡✨`, "success");

        if (autoAdvanceTimerId) clearTimeout(autoAdvanceTimerId);
        autoAdvanceTimerId = setTimeout(() => {
          autoAdvanceTimerId = null;
          if (!screens.play.classList.contains("active")) return;
          if (!sessionTimeUp) {
            if (chompPellets.size === 0) {
              advanceToNextChompMaze();
            } else {
              startChompRound(true, false);
            }
          } else {
            showCelebrationScreen();
          }
        }, 620);
      } else {
        if (orb.el) orb.el.remove();
        handleWrongAttempt(currentQuestion);
      }
    }
  }

  // ---------------------------------------------------------
  // Celebration Screen
  // ---------------------------------------------------------
  function showCelebrationScreen() {
    stopSessionTimer();
    playCelebrateSound();
    launchConfetti(90);

    // Record completed practice round
    saveData.completedRounds += 1;
    persistSave();
    refreshHeaderAndBuddies();

    elRoundSolvedCount.textContent = String(questionsSolvedInRound);
    elRoundStarsEarned.textContent = `+${roundStarsEarned} ⭐`;
    elRoundFirstTry.textContent = `${roundFirstTryWins} / ${questionsSolvedInRound}`;

    const ratio = questionsSolvedInRound > 0 ? roundFirstTryWins / questionsSolvedInRound : 1;
    if (ratio >= 0.9 && questionsSolvedInRound > 0) {
      elCelebrateTitle.textContent = `Awesome ${sessionMinutes}-Minute Practice!`;
      elCelebrateSubtitle.textContent = `You practiced for ${sessionMinutes} minutes and earned ${roundStarsEarned} stars!`;
    } else if (ratio >= 0.65) {
      elCelebrateTitle.textContent = "Superstar Effort!";
      elCelebrateSubtitle.textContent = `You stayed focused for ${sessionMinutes} minutes and earned ${roundStarsEarned} stars!`;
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

  elMatchShuffleBtn.addEventListener("click", () => {
    playTapSound();
    startMatchBoard(false);
  });

  elBakeryHintBtn.addEventListener("click", () => {
    playTapSound();
    setSpeech(`Psst! Try picking the cupcake with ${bakeryFactors[0]} — what times ${bakeryFactors[0]} equals ${bakeryTarget}? 💡`, "encourage");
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

  // ---------------------------------------------------------
  // PIN Login, Self-Serve Teacher Portal & Class Dashboard
  // ---------------------------------------------------------
  function setLoginClassCode(code, locked = false) {
    const clean = sanitizeClassCode(code);
    currentClassCode = clean;
    elStudentClassInput.value = clean;
    if (locked && clean) {
      elLockedClassCode.textContent = clean;
      elClassCodeLocked.classList.remove("hidden");
      elClassCodeInputWrap.classList.add("hidden");
    } else {
      elClassCodeLocked.classList.add("hidden");
      elClassCodeInputWrap.classList.remove("hidden");
    }
  }

  function renderPinDisplay() {
    const dots = elPinDisplay.querySelectorAll(".pin-dot");
    dots.forEach((dot, i) => {
      const ch = pinInputBuffer[i] || "";
      dot.textContent = ch ? "⭐" : "";
      dot.classList.toggle("filled", Boolean(ch));
    });
    elPinSubmitBtn.disabled = pinInputBuffer.length !== 4;
    if (pinInputBuffer.length > 0) {
      elLoginError.classList.add("hidden");
    }
  }

  function handlePinLogin() {
    if (pinInputBuffer.length !== 4) {
      elLoginError.textContent = "Please enter all 4 digits of your PIN!";
      elLoginError.classList.remove("hidden");
      return;
    }

    const entered = pinInputBuffer;
    pinInputBuffer = "";
    renderPinDisplay();

    // Sync typed class code if unlocked
    if (!elClassCodeInputWrap.classList.contains("hidden")) {
      currentClassCode = sanitizeClassCode(elStudentClassInput.value);
    }

    // If this class exists locally with an assigned randomized PIN list, verify the PIN belongs to this class
    if (currentClassCode) {
      const store = loadClassesStore();
      const classRec = store[currentClassCode];
      if (classRec && Array.isArray(classRec.studentPins) && classRec.studentPins.length > 0) {
        if (!classRec.studentPins.includes(entered)) {
          elLoginError.textContent = `That PIN isn't on Class ${currentClassCode}'s list — double-check your PIN card!`;
          elLoginError.classList.remove("hidden");
          playGentleRetrySound();
          return;
        }
      }
    }

    // Student login (anonymous randomized 4-digit PIN scoped to classCode)
    playCorrectSound();
    currentRole = "student";
    currentPin = entered;
    saveData = loadSaveForPin(currentClassCode, entered);
    recordStudentActivity({ isNewLogin: true });
    refreshHeaderAndBuddies();
    renderTableGrid();
    syncPresetHighlight();
    showScreen("home");
  }

  function logoutToPinScreen() {
    playTapSound();
    stopSessionTimer();
    if (currentRole === "student") {
      persistSave();
      recordStudentActivity();
    }
    currentRole = null;
    currentPin = null;
    activeTeacherClass = null;
    pinInputBuffer = "";
    renderPinDisplay();
    elLoginError.classList.add("hidden");
    showScreen("login");
  }

  function buildStudentClassUrl(classCode) {
    const base = window.location.href.split("?")[0].split("#")[0];
    return `${base}?class=${encodeURIComponent(classCode)}`;
  }

  function showCopyToast(msg) {
    elCopyToast.textContent = msg;
    elCopyToast.classList.remove("hidden");
    setTimeout(() => elCopyToast.classList.add("hidden"), 2200);
  }

  async function copyToClipboard(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
      showCopyToast(msg);
    } catch {
      showCopyToast(text);
    }
  }

  function formatFriendlyTime(iso) {
    if (!iso) return "—";
    try {
      const d = new Date(iso);
      return d.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
      });
    } catch {
      return iso;
    }
  }

  function isTodayIso(iso) {
    if (!iso) return false;
    const d = new Date(iso);
    const now = new Date();
    return (
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate()
    );
  }

  function formatPracticeMins(sec) {
    const mins = Math.floor((Number(sec) || 0) / 60);
    if (mins === 0 && sec > 0) return "< 1 min";
    if (mins < 60) return `${mins} min`;
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
  }

  async function openTeacherDashboard(classRecord) {
    if (!classRecord) return;
    activeTeacherClass = classRecord;
    currentRole = "teacher";
    showScreen("teacher");

    const classCode = classRecord.classCode;
    const studentPins = ensureClassStudentPins(classRecord);
    elTeacherClassHeading.textContent = `Class ${classCode} Dashboard`;
    elDashTeacherCode.textContent = classRecord.teacherCode;
    elDashClassCode.textContent = classCode;
    elLogClassLabel.textContent = `Class ${classCode}`;
    elDashStudentLinkPreview.textContent = `Direct student link: ${buildStudentClassUrl(classCode)}`;

    elClassPinsSummary.textContent = `🎟️ View Randomized Student PINs for Class ${classCode} (${studentPins.length})`;
    elPinsClassCodeLabel.textContent = `Class ${classCode}`;
    elClassPinsChips.innerHTML = "";
    studentPins.forEach((pin) => {
      const chip = document.createElement("span");
      chip.className = "student-pin-chip";
      chip.textContent = `${classCode} • ${pin}`;
      elClassPinsChips.appendChild(chip);
    });

    // Filter local activity log strictly to THIS classCode
    const localLog = loadActivityLog();
    let merged = {};
    Object.values(localLog).forEach((rec) => {
      if (rec && rec.classCode === classCode) {
        merged[rec.pin] = rec;
      }
    });

    if (teacherConfig.cloudUrl && teacherConfig.cloudKey) {
      elCloudStatusBadge.textContent = "☁️ Syncing...";
      elCloudStatusBadge.className = "cloud-badge connected";
      const cloudMap = await fetchCloudActivityForClass(classCode);
      if (cloudMap) {
        elCloudStatusBadge.textContent = "☁️ Cloud Synced";
        Object.entries(cloudMap).forEach(([pin, rec]) => {
          const prev = merged[pin];
          if (!prev || new Date(rec.lastLogin) > new Date(prev.lastLogin)) {
            merged[pin] = rec;
          }
        });
      } else {
        elCloudStatusBadge.textContent = "⚠️ Cloud Offline (Local)";
        elCloudStatusBadge.className = "cloud-badge local";
      }
    } else {
      elCloudStatusBadge.textContent = "Local Mode";
      elCloudStatusBadge.className = "cloud-badge local";
    }

    const rows = Object.values(merged).sort(
      (a, b) => new Date(b.lastLogin).getTime() - new Date(a.lastLogin).getTime()
    );

    const todayCount = rows.filter((r) => isTodayIso(r.lastLogin)).length;
    const totalSec = rows.reduce((sum, r) => sum + (Number(r.practiceSeconds) || 0), 0);
    const totalFacts = rows.reduce((sum, r) => sum + (Number(r.factsSolved) || 0), 0);

    elTStatPins.textContent = String(rows.length);
    elTStatToday.textContent = String(todayCount);
    elTStatMins.textContent = formatPracticeMins(totalSec);
    elTStatFacts.textContent = String(totalFacts);

    elTeacherLogBody.innerHTML = "";
    if (rows.length === 0) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="6" style="text-align:center; padding: 24px; color: var(--ink-muted); white-space: normal;">No logins yet for Class ${classCode}. Share your Student Link or Class Code (${classCode}) with your class — their anonymous PIN activity will show up here!</td>`;
      elTeacherLogBody.appendChild(tr);
      return;
    }

    rows.forEach((r) => {
      const today = isTodayIso(r.lastLogin);
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>PIN #${r.pin}</strong></td>
        <td><span class="status-chip ${today ? "today" : "earlier"}">${today ? "Today ✓" : "Earlier"}</span></td>
        <td>${formatFriendlyTime(r.lastLogin)}</td>
        <td>${r.loginCount || 1}</td>
        <td>${formatPracticeMins(r.practiceSeconds)}</td>
        <td>${r.factsSolved || 0}</td>
      `;
      elTeacherLogBody.appendChild(tr);
    });
  }

  function printStudentPinSheet() {
    if (!activeTeacherClass) return;
    const { classCode, teacherCode } = activeTeacherClass;
    const studentPins = ensureClassStudentPins(activeTeacherClass);
    const studentUrl = buildStudentClassUrl(classCode);

    let cardsHtml = "";
    studentPins.forEach((pin, idx) => {
      cardsHtml += `
        <div class="print-pin-card">
          <div class="print-card-title">🌟 Critter Multiply! — Card #${idx + 1}</div>
          <div class="print-card-cred">Class Code: <strong>${classCode}</strong></div>
          <div class="print-card-cred">Student PIN: <strong>${pin}</strong></div>
          <small>${studentUrl}</small>
          <div class="print-name-line">Name (paper only):</div>
        </div>
      `;
    });

    elPrintSheet.innerHTML = `
      <div class="print-sheet-header">
        <h2>Critter Multiply! — Student Login Cards (Class ${classCode})</h2>
        <p><strong>Class Code:</strong> ${classCode} &nbsp;•&nbsp; <strong>4-Digit Teacher PIN (keep private!):</strong> ${teacherCode}</p>
        <p><strong>Direct Student Link:</strong> ${studentUrl}</p>
      </div>
      <div class="print-cards-grid">${cardsHtml}</div>
    `;
    window.print();
  }

  function exportPinRosterCsv() {
    if (!activeTeacherClass) return;
    const { classCode } = activeTeacherClass;
    const studentPins = ensureClassStudentPins(activeTeacherClass);
    const studentUrl = buildStudentClassUrl(classCode);

    // UTF-8 BOM helps Excel open cleanly with no formatting glitches
    const lines = ["Student #,Student Name (Fill In Here),Class Code,Student PIN,Direct Student Link"];
    studentPins.forEach((pin, idx) => {
      lines.push(`${idx + 1},"","${classCode}","${pin}","${studentUrl}"`);
    });

    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `critter-multiply-${classCode.toLowerCase()}-pins.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showCopyToast("PIN roster downloaded! Open in Excel or Google Sheets ✓");
  }

  function exportTeacherCsv() {
    if (!activeTeacherClass) return;
    const classCode = activeTeacherClass.classCode;
    const log = loadActivityLog();
    const rows = Object.values(log)
      .filter((r) => r && r.classCode === classCode)
      .sort((a, b) => a.pin.localeCompare(b.pin));
    const lines = ["Class Code,Student PIN,Last Login,Total Logins,Minutes Practiced,Facts Solved"];
    rows.forEach((r) => {
      const mins = Math.round(((Number(r.practiceSeconds) || 0) / 60) * 10) / 10;
      lines.push(`"${classCode}","${r.pin}","${r.lastLogin}",${r.loginCount || 1},${mins},${r.factsSolved || 0}`);
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `critter-multiply-${classCode.toLowerCase()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // PIN Pad & Class Code Listeners
  document.querySelectorAll(".pin-key").forEach((keyBtn) => {
    keyBtn.addEventListener("click", () => {
      playTapSound();
      const val = keyBtn.dataset.pin;
      if (val === "clear") {
        pinInputBuffer = "";
      } else if (val === "back") {
        pinInputBuffer = pinInputBuffer.slice(0, -1);
      } else if (pinInputBuffer.length < 4) {
        pinInputBuffer += val;
      }
      renderPinDisplay();
    });
  });

  document.getElementById("btn-change-class-code").addEventListener("click", () => {
    playTapSound();
    setLoginClassCode(currentClassCode, false);
    elStudentClassInput.focus();
  });

  elPinSubmitBtn.addEventListener("click", handlePinLogin);
  document.getElementById("btn-logout").addEventListener("click", logoutToPinScreen);
  document.getElementById("btn-teacher-logout").addEventListener("click", logoutToPinScreen);

  // Teacher Portal Navigation & Tabs
  document.getElementById("btn-open-teacher-portal").addEventListener("click", () => {
    playTapSound();
    elPortalOpenError.classList.add("hidden");
    elForgotPanel.classList.add("hidden");
    elForgotError.classList.add("hidden");
    elSavedClassesList.classList.add("hidden");
    elForgotConfirmInput.value = "";
    showScreen("teacherPortal");
  });

  document.getElementById("btn-toggle-forgot").addEventListener("click", () => {
    playTapSound();
    elForgotPanel.classList.toggle("hidden");
    elForgotError.classList.add("hidden");
  });

  document.getElementById("btn-reveal-saved-classes").addEventListener("click", () => {
    const typed = elForgotConfirmInput.value.trim().toUpperCase();
    if (typed !== "TEACHER") {
      elForgotError.textContent = "Please type the word TEACHER to reveal saved classes on this browser.";
      elForgotError.classList.remove("hidden");
      return;
    }
    elForgotError.classList.add("hidden");
    playTapSound();

    const store = loadClassesStore();
    const list = Object.values(store).filter((r) => r && r.classCode && r.teacherCode);
    elSavedClassesList.innerHTML = "";

    if (list.length === 0) {
      elSavedClassesList.innerHTML = `<p class="setting-desc">No classes were created in this browser yet. Check your printed PIN sheet or create a new class!</p>`;
      elSavedClassesList.classList.remove("hidden");
      return;
    }

    list.forEach((rec) => {
      const row = document.createElement("div");
      row.className = "saved-class-item";
      row.innerHTML = `
        <div class="saved-class-meta">
          Class: <code>${rec.classCode}</code> &nbsp;•&nbsp; PIN: <code>${rec.teacherCode}</code>
        </div>
      `;
      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "preset-chip";
      openBtn.textContent = "Open →";
      openBtn.addEventListener("click", () => {
        playCorrectSound();
        openTeacherDashboard(rec);
      });
      row.appendChild(openBtn);
      elSavedClassesList.appendChild(row);
    });

    elSavedClassesList.classList.remove("hidden");
  });

  document.getElementById("btn-portal-back").addEventListener("click", () => {
    playTapSound();
    showScreen("login");
  });

  portalTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      playTapSound();
      const target = btn.dataset.portalTab;
      portalTabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      elPortalTabCreate.classList.toggle("hidden", target !== "create");
      elPortalTabOpen.classList.toggle("hidden", target !== "open");
      elPortalOpenError.classList.add("hidden");
    });
  });

  document.getElementById("btn-generate-class").addEventListener("click", () => {
    playCelebrateSound();
    launchConfetti(40);
    const rec = generateNewClassRecord(elCreateClassSize.value);
    openTeacherDashboard(rec);
  });

  elTeacherCodeInput.addEventListener("input", () => {
    elTeacherCodeInput.value = elTeacherCodeInput.value.replace(/[^0-9]/g, "").slice(0, 4);
  });

  document.getElementById("btn-open-class-submit").addEventListener("click", () => {
    const classCode = sanitizeClassCode(elTeacherClassCodeInput.value);
    const pin = elTeacherCodeInput.value.trim();

    if (classCode.length < 3) {
      elPortalOpenError.textContent = "Please enter your Class Code (e.g., FROG42).";
      elPortalOpenError.classList.remove("hidden");
      return;
    }

    if (!/^\d{4}$/.test(pin)) {
      elPortalOpenError.textContent = "Please enter your 4-digit Teacher PIN (numbers 0–9).";
      elPortalOpenError.classList.remove("hidden");
      return;
    }

    const store = loadClassesStore();
    let rec = store[classCode];

    if (rec && rec.teacherCode !== pin) {
      elPortalOpenError.textContent = "That 4-digit Teacher PIN doesn't match this Class Code. Please try again!";
      elPortalOpenError.classList.remove("hidden");
      return;
    }

    if (!rec) {
      // Allow opening on a fresh device (for Cloud Sync across devices)
      rec = {
        teacherCode: pin,
        classCode,
        studentCount: 25,
        createdAt: new Date().toISOString()
      };
      store[classCode] = rec;
      saveClassesStore(store);
    }

    playCorrectSound();
    elTeacherClassCodeInput.value = "";
    elTeacherCodeInput.value = "";
    elPortalOpenError.classList.add("hidden");
    openTeacherDashboard(rec);
  });

  // Teacher Dashboard Actions
  document.getElementById("btn-copy-teacher-code").addEventListener("click", () => {
    if (!activeTeacherClass) return;
    playTapSound();
    copyToClipboard(activeTeacherClass.teacherCode, "4-Digit Teacher PIN copied! ✓");
  });

  document.getElementById("btn-copy-student-link").addEventListener("click", () => {
    if (!activeTeacherClass) return;
    playTapSound();
    copyToClipboard(buildStudentClassUrl(activeTeacherClass.classCode), "Student Class Link copied! ✓");
  });

  document.getElementById("btn-print-pins").addEventListener("click", () => {
    playTapSound();
    printStudentPinSheet();
  });

  document.getElementById("btn-export-pin-roster").addEventListener("click", () => {
    playTapSound();
    exportPinRosterCsv();
  });

  document.getElementById("btn-add-student-pin").addEventListener("click", () => {
    if (!activeTeacherClass) return;
    playCorrectSound();
    const existing = ensureClassStudentPins(activeTeacherClass);
    const updated = generateRandomStudentPins(existing.length + 1, activeTeacherClass.teacherCode, existing);
    const newPin = updated[updated.length - 1];
    activeTeacherClass.studentPins = updated;
    activeTeacherClass.studentCount = updated.length;
    const store = loadClassesStore();
    store[activeTeacherClass.classCode] = activeTeacherClass;
    saveClassesStore(store);
    showCopyToast(`Added ${activeTeacherClass.classCode} • PIN ${newPin}! ✓`);
    openTeacherDashboard(activeTeacherClass);
  });

  document.getElementById("btn-teacher-refresh").addEventListener("click", () => {
    playTapSound();
    if (activeTeacherClass) openTeacherDashboard(activeTeacherClass);
  });

  document.getElementById("btn-export-csv").addEventListener("click", () => {
    playTapSound();
    exportTeacherCsv();
  });

  document.getElementById("btn-clear-log").addEventListener("click", () => {
    if (!activeTeacherClass) return;
    const code = activeTeacherClass.classCode;
    if (window.confirm(`Clear the local login log for Class ${code} on this device?`)) {
      const log = loadActivityLog();
      Object.keys(log).forEach((k) => {
        if (log[k] && log[k].classCode === code) delete log[k];
      });
      saveActivityLog(log);
      openTeacherDashboard(activeTeacherClass);
    }
  });

  // Critter Chomp on-screen D-Pad listeners
  document.querySelectorAll(".dpad-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = btn.dataset.dir;
      if (dir === "up") moveChompPlayer(0, -1);
      else if (dir === "down") moveChompPlayer(0, 1);
      else if (dir === "left") moveChompPlayer(-1, 0);
      else if (dir === "right") moveChompPlayer(1, 0);
    });
  });

  // Keyboard support for PIN Login + Gameplay
  document.addEventListener("keydown", (e) => {
    if (screens.login.classList.contains("active")) {
      // Don't hijack typing while user is typing in the Class Code box
      if (document.activeElement === elStudentClassInput) return;
      if (/^[0-9]$/.test(e.key) && pinInputBuffer.length < 4) {
        e.preventDefault();
        pinInputBuffer += e.key;
        renderPinDisplay();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        pinInputBuffer = pinInputBuffer.slice(0, -1);
        renderPinDisplay();
      } else if (e.key === "Enter" && pinInputBuffer.length === 4) {
        e.preventDefault();
        handlePinLogin();
      }
      return;
    }

    if (!screens.play.classList.contains("active")) return;

    // Space Blasters arcade keyboard controls (Left/Right arrows + Spacebar)
    if (selectedGame === "space" && !sessionPaused) {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        moveSpaceAim(-1);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        moveSpaceAim(1);
        return;
      }
      if (e.key === " " || e.code === "Space" || e.key === "ArrowUp") {
        e.preventDefault();
        fireSpaceAtSelected();
        return;
      }
    }

    // Critter Chomp Pac-Man maze keyboard controls (Arrow keys or WASD)
    if (selectedGame === "chomp" && !sessionPaused) {
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        moveChompPlayer(0, -1);
        return;
      }
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        moveChompPlayer(0, 1);
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        moveChompPlayer(-1, 0);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        moveChompPlayer(1, 0);
        return;
      }
    }

    if (e.key === "Enter") {
      if (currentSolved) {
        e.preventDefault();
        advanceQuestion();
      } else if (selectedGame === "classic" && playMode === "type") {
        e.preventDefault();
        checkTypedAnswer();
      }
    }
  });

  // ---------------------------------------------------------
  // Initial Boot (Check ?class=CODE URL param, start on Login!)
  // ---------------------------------------------------------
  if (elLoginBuddySvg) {
    elLoginBuddySvg.innerHTML = renderCritterSvg(CRITTERS[0], false);
  }
  const urlClassParam = new URLSearchParams(window.location.search).get("class");
  if (urlClassParam) {
    setLoginClassCode(urlClassParam, true);
  } else {
    setLoginClassCode("", false);
  }
  renderPinDisplay();
  showScreen("login");
})();
