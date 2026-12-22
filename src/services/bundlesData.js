// MODERN FOLK Curated Rituals, Products, Practice & Anatomy Data Model

export const RITUAL_PRODUCTS = [
  {
    id: 1,
    tag: '01 / ESSENTIAL',
    name: 'The Herbal Meridian Tapper',
    subtitle: 'Aged Mugwort & Organic Linen',
    price: 48,
    currency: '$',
    mrp: 60,
    savingsPercent: 20,
    image: '/assets/mora-mori/product_hammer_single.png',
    colors: [
      { name: 'Forest Olive', code: '#43501D', inStock: true },
      { name: 'Deep Indigo Plum', code: '#4d2657', inStock: true },
      { name: 'Terracotta Ochre', code: '#7b573e', inStock: true }
    ],
    popular: false,
    featured: false,
    description: 'The foundational meridian tapping tool crafted at the intersection of Ayurveda & Asian living. Filled with slow-cured aged wild Artemisia Argyi in breathable organic linen on a flexible bamboo spine.',
    bullets: [
      'Slow-cured mountain mugwort aromatic core',
      'Flexible bamboo spine for effortless recoil',
      'Breathable organic linen weave head',
      'Includes MODERN FOLK woven cotton drawstring pouch'
    ]
  },
  {
    id: 2,
    tag: 'MOST LOVED',
    badge: 'MOST LOVED',
    name: 'The Complete Ritual Set',
    subtitle: 'Herbal Tapper + 50ml Infused Body Oil',
    price: 78,
    currency: '$',
    mrp: 98,
    savingsPercent: 20,
    image: '/assets/mora-mori/product_complete_set.png',
    colors: [
      { name: 'Forest Olive', code: '#43501D', inStock: true },
      { name: 'Deep Indigo Plum', code: '#4d2657', inStock: true }
    ],
    popular: true,
    featured: true,
    description: 'Our signature restorative pairing: The Herbal Meridian Tapper paired with cold-pressed 50ml Ayurvedic Mugwort Body Oil for deep absorption and calm balance.',
    bullets: [
      'The Herbal Meridian Tapper (Choice of Edition)',
      '50ml Infused Mugwort Body Oil in Amber Dropper',
      'Handcrafted Natural Sand Stone Display Block',
      'Guided 15-Second Meridian Ritual Card'
    ]
  },
  {
    id: 3,
    tag: '02 / TRAVEL',
    name: 'The On-the-Go Duo',
    subtitle: 'Travel Meridian Tapper & Linen Sleeve',
    price: 56,
    currency: '$',
    mrp: 70,
    savingsPercent: 20,
    image: '/assets/mora-mori/product_travel_duo.png',
    colors: [
      { name: 'Deep Indigo Plum', code: '#4d2657', inStock: true },
      { name: 'Forest Olive', code: '#43501D', inStock: true }
    ],
    popular: false,
    featured: false,
    description: 'Designed for mindful modern living in motion: compact edition of our meridian tapper with heavyweight organic sand linen travel sleeve.',
    bullets: [
      'Compact Ergonomic Travel Tapper',
      'Custom Heavyweight Organic Linen Travel Sleeve',
      'TSA & Carry-On Approved Dimensions',
      'Ideal for desk resets, long flights & race day'
    ]
  }
];

// 4 Ways to Use (The Daily Practice)
export const DAILY_PRACTICES = [
  {
    id: 'desk',
    tag: '01 / DESK',
    title: 'At Your Desk',
    subtitle: 'Ease stiffness, reset posture and stay focused.',
    image: '/assets/mora-mori/card_desk.png',
    icon: 'Laptop',
    quote: 'Releases neck tension after back-to-back calls.'
  },
  {
    id: 'bike',
    tag: '02 / BIKE',
    title: 'On the Bike',
    subtitle: 'A quick reset for long rides and tired muscles.',
    image: '/assets/mora-mori/card_bike.png',
    icon: 'Bike',
    quote: 'Unwinds lower back strain after long endurance rides.'
  },
  {
    id: 'gym',
    tag: '03 / RECOVERY',
    title: 'Post-Workout',
    subtitle: 'Support recovery, release muscle tension and feel refreshed.',
    image: '/assets/mora-mori/card_gym.png',
    icon: 'Dumbbell',
    quote: 'Gently flushes fatigue from forearms and quads.'
  },
  {
    id: 'run',
    tag: '04 / RUN',
    title: 'For Trail & Running',
    subtitle: 'A portable recovery partner for training, racing and active days.',
    image: '/assets/mora-mori/card_runner.png',
    icon: 'Activity',
    quote: 'Pre-race meridian wake-up and post-finish line reset.'
  }
];

// Botanical Anatomy Hotspots
export const ANATOMY_HOTSPOTS = [
  {
    id: 'core',
    number: '01',
    title: '01 / AGED MUGWORT CORE',
    desc: 'Slow-cured herbal blend for aromatic warmth & deep release',
    details: 'Wild Artemisia Argyi harvested at peak solar solstice, dried naturally for 5 years to enrich essential flavonoids without damp harshness.'
  },
  {
    id: 'linen',
    number: '02',
    title: '02 / WOVEN LINEN HEAD',
    desc: 'Breathable organic cotton weave that softens with every tap',
    details: 'Hand-wrapped in undyed natural sand linen that cushions the percussion impact, diffusing gentle pressure across acupoints.'
  },
  {
    id: 'spine',
    number: '03',
    title: '03 / FLEXIBLE BAMBOO SPINE',
    desc: 'Calibrated spring-back rhythm without wrist strain',
    details: 'Steam-curved mountain bamboo core provides a natural rhythmic rebound, doing 80% of the movement work effortlessly.'
  }
];

// The Ritual 3 Steps
export const RITUAL_STEPS = [
  {
    step: '01',
    title: '01. Warm with Mugwort Oil',
    desc: 'Lightly apply body oil to prep the skin and awaken circulation.',
    icon: 'Leaf'
  },
  {
    step: '02',
    title: '02. Tap Along Meridians',
    desc: 'Daily rhythmic percussion with aged mugwort to dissolve stiffness.',
    icon: 'Waves'
  },
  {
    step: '03',
    title: '03. Release & Breathe',
    desc: 'Slow down, settle the nervous system, and restore everyday balance.',
    icon: 'Wind'
  }
];

// Press & Voices of the Ritual
export const PRESS_MENTIONS = [
  { name: 'VOGUE', quote: '“The contemporary Ayurvedic-Asian ritual quietly taking over modern desks.”' },
  { name: 'goop', quote: '“A grounded, rhythmic daily ritual that melts away screen fatigue.”' },
  { name: 'ARCHITECTURAL DIGEST', quote: '“As sculptural as it is therapeutic. Considered craft for any space.”' },
  { name: 'WELL+GOOD', quote: '“Gentler and deeper than an electric massage gun for calming the body.”' }
];

export const TESTIMONIALS = [
  {
    id: 1,
    type: 'practitioner',
    name: 'Elena Vass',
    role: 'Somatic Bodyworker & Yoga Lead',
    image: '/assets/mora-mori/practitioner.png',
    badge: 'VERIFIED PRACTITIONER',
    quote: 'A gentle, rhythmic reset that grounds the nervous system in minutes.'
  },
  {
    id: 2,
    type: 'quote',
    name: 'Maya R.',
    role: 'Creative Director',
    stars: 5,
    quote: '“Five minutes at my desk melts away shoulder tension better than any percussion gun — and the warm mugwort scent resets my focus.”',
    badge: '✓ Verified Daily User',
    featured: true
  },
  {
    id: 3,
    type: 'quote',
    name: 'Dr. Kenji Sato',
    role: 'Acupuncturist',
    stars: 5,
    quote: '“A timeless meridian tool reimagined with remarkable ergonomic balance. My clients reach for it daily.”',
    badge: '✓ Verified Health Partner',
    featured: false
  }
];

// Video Showcase: How & Why We Use This
export const RITUAL_VIDEOS = [
  {
    id: 'desk-reset',
    number: '01',
    category: 'DESK & FOCUS RESET',
    title: 'Screen Fatigue & Neck Relief',
    videoSrc: '/assets/mora-mori/gemini_generated_video_d7f29bc4.mp4',
    poster: '/assets/mora-mori/card_desk.png',
    runtime: '10s',
    badge: 'DAILY WORKSPACE RESET',
    acupoint: 'GB21 · Shoulder Well (Jianjing)',
    whyHeadline: 'Why We Use This at the Desk',
    whyText: 'Prolonged typing and screen focus lock the cervical trapezius muscles, constricting blood flow and causing afternoon fatigue. Gentle herbal percussion restores prana and meridian flow without jarring electric vibration.',
    whyHighlights: [
      'Diffuses tech-neck and cervical stiffness',
      'Awakens stagnant meridian circulation',
      'Calms mental overstimulation in 60 seconds'
    ],
    howHeadline: 'How to Practice at Your Desk',
    howSteps: [
      { step: '1', title: 'Hold & Relax Spine', desc: 'Hold the bamboo spine with a relaxed grip. Let the natural spring do 80% of the work.' },
      { step: '2', title: 'Rhythmic Percussion', desc: 'Tap lightly along the ridge between neck and shoulder (GB21) for 30 seconds each side.' },
      { step: '3', title: 'Exhale & Inhale', desc: 'Take one slow belly breath as the earthy aroma of cured mugwort settles your focus.' }
    ],
    targetProduct: 'The Herbal Meridian Tapper',
    targetProductId: 1
  },
  {
    id: 'runner-recovery',
    number: '02',
    category: 'POST-RUN & ENDURANCE',
    title: 'Legs, IT Band & Joint Ease',
    videoSrc: '/assets/mora-mori/gemini_generated_video_764c37b1.mp4',
    poster: '/assets/mora-mori/card_runner.png',
    runtime: '10s',
    badge: 'VERIFIED ATHLETE ROUTINE',
    acupoint: 'ST36 · Leg Three Miles (Zusanli)',
    whyHeadline: 'Why We Use This After Every Run',
    whyText: 'Endurance running builds lactic stagnation in lower extremities. Aged Artemisia Argyi is revered across Ayurveda and East Asian medicine for dispelling dampness and warming deep connective tissue.',
    whyHighlights: [
      'Accelerates lymphatic drainage & recovery',
      'Cushioned linen head protects shins & knees',
      'Reduces heavy leg fatigue after training'
    ],
    howHeadline: 'How to Practice Post-Run',
    howSteps: [
      { step: '1', title: 'Comfortable Seat', desc: 'Sit with legs relaxed. Start at the upper outer quad and follow the IT band downward.' },
      { step: '2', title: 'Calf & Achilles Tap', desc: 'Use brisk, rhythmic taps along the calf to encourage gentle circulation.' },
      { step: '3', title: 'Oil Infusion', desc: 'Follow with 2 drops of Mugwort Body Oil for prolonged herbal warmth.' }
    ],
    targetProduct: 'The Complete Ritual Set',
    targetProductId: 2
  },
  {
    id: 'yoga-mobility',
    number: '03',
    category: 'YOGA & JOINT MOBILITY',
    title: 'Mindful Asana & Hip Opening',
    videoSrc: '/assets/mora-mori/Woman_doing_yoga_and_tapping_67825e96_1080p.mp4',
    poster: '/assets/mora-mori/thumb_yoga.png',
    runtime: '10s',
    badge: 'SOMATIC MOBILITY PRACTICE',
    acupoint: 'GB30 & SP10 · Hip & Knee Meridians',
    whyHeadline: 'Why We Practice Tapping During Yoga',
    whyText: 'Tight hips and fascia restrict breath and range of motion during asana. Combining conscious breathing with gentle mugwort percussion softens connective tissue and anchors stillness.',
    whyHighlights: [
      'Releases deep hip flexor restriction',
      'Warms joint capsules before & after poses',
      'Unites yogic pranayama with meridian tapping'
    ],
    howHeadline: 'How to Practice on the Mat',
    howSteps: [
      { step: '1', title: 'Ground in Asana', desc: 'Settle into a comfortable seated posture with an elongated spine.' },
      { step: '2', title: 'Rhythmic Percussion', desc: 'Gently tap outer hips and along the knee line for 45 seconds to release fascia.' },
      { step: '3', title: 'Deep Exhale', desc: 'Inhale the grounding mugwort aroma and rest in quiet balance.' }
    ],
    targetProduct: 'The Complete Ritual Set',
    targetProductId: 2
  },
  {
    id: 'gym-workout',
    number: '04',
    category: 'POST-WORKOUT & GYM BAG',
    title: 'Myofascial Release & Portability',
    videoSrc: '/assets/mora-mori/gemini_generated_video_9e3bb612.mp4',
    poster: '/assets/mora-mori/card_gym.png',
    runtime: '10s',
    badge: 'ON-THE-GO RECOVERY',
    acupoint: 'BL18–23 · Back Transporting Points',
    whyHeadline: 'Why We Pack This in the Gym Bag',
    whyText: 'Strength training tightens fascia across shoulders and upper back. Rather than harsh mechanical vibration, the natural flex of bamboo invites calm parasympathetic muscle release.',
    whyHighlights: [
      'Ultra-lightweight & packs effortlessly in any bag',
      'No cords, charging, or noisy electric motors',
      'Reaches mid-back and scapular zones with ease'
    ],
    howHeadline: 'How to Practice After Training',
    howSteps: [
      { step: '1', title: 'Unpack & Unwind', desc: 'Draw the tapper from its woven pouch immediately after your cooldown.' },
      { step: '2', title: 'Mid-Back & Lats', desc: 'Reach lightly over your shoulder to tap between shoulder blades.' },
      { step: '3', title: 'Chest & Collarbone', desc: 'Gently open posture across the upper chest after pressing sets.' }
    ],
    targetProduct: 'The On-the-Go Duo',
    targetProductId: 3
  }
];
