const localImage = (file) => new URL(`../assets/images/${file}`, import.meta.url).href

const galleryImages = {
  runner: localImage('1-runner.jpg'),
  athlete: localImage('2-athlete.jpg'),
  elf: localImage('3-elf.jpg'),
  lounge: localImage('10-chair.jpg')
}

export const examplePrompts = [
  {
    id: 'neon-editorial',
    title: 'Neon-Noir Editorial in the Rain',
    summary: 'Midnight high-fashion walk captured through wet neon reflections and drifting mist.',
    description:
      'Designed for cinematic fashion campaigns that need punchy neon energy. The scene leans into reflective puddles, chrome accessories, and backlit raindrops to sharpen every highlight.',
    tags: ['fashion', 'night', 'neon', 'rain', 'editorial', 'cinematic'],
    subject: {
      gender: 'female',
      age: 'young adult',
      pose: 'mid-stride runway walk with umbrella at her side',
      expression: 'focused, determined gaze',
      composition: 'center frame, neon reflections forming leading lines',
      clothing: {
        top: 'black latex trench coat',
        bottom: 'tailored high-waist trousers',
        footwear: 'patent leather boots'
      }
    },
    environment: {
      atmosphere: 'rain-soaked neon alley with reflective puddles',
      studioColor: 'teal and magenta glow',
      floorMaterial: 'wet asphalt'
    },
    prompt:
      'High-fashion full body portrait of a tall model walking through a rain-soaked Shinjuku alley, neon kanji signs glowing behind her, reflective puddles mirroring teal and magenta lights, chrome accessories catching specular highlights, slow shutter motion blur on background pedestrians, volumetric mist in the air, cinematic depth of field, Ilford HP5 grain structure.',
    negativePrompt: {
      excludeVisuals: [
        'low-resolution',
        'washed out colors',
        'warped anatomy',
        'duplicated limbs',
        'lens flare artifacts',
        'watermarks'
      ],
      excludeStyles: ['cartoon']
    },
    metadata: {
      shotType: 'full-body',
      setting: 'night city skyline',
      tone: 'dark and moody editorial',
      cameraBody: 'Sony A7R V',
      lens: '85mm prime lens',
      aperture: 'f/1.4',
      iso: '800',
      shutterSpeed: '1/200s',
      lighting: 'ambient neon signage + bounced rain reflections',
      colorPalette: 'teal, magenta, chrome, wet asphalt',
      output: {
        resolution: '4K (2160x2700)',
        aspectRatio: '4:5',
        notes: 'Vertical editorial crop'
      }
    },
    images: [
      {
        url: galleryImages.runner,
        caption: 'Specular neon reflections catching motion blur'
      },
      {
        url: galleryImages.lounge,
        caption: 'Chrome surfaces glowing under colored gels'
      }
    ]
  },
  {
    id: 'desert-dunes-editorial',
    title: 'Golden Hour Desert Couture',
    summary: 'Flowing fabrics framed against sculpted dunes and low-angle desert sun.',
    description:
      'Warm editorial concept celebrating texture and motion. Works well for fashion lookbooks, perfume ads, or lifestyle visuals that need an expansive desert stage.',
    tags: ['fashion', 'desert', 'sunset', 'movement', 'editorial'],
    subject: {
      gender: 'female',
      age: 'young adult',
      pose: 'standing tall with one foot elevated on dune slope',
      expression: 'serene, eyes closed into the sun',
      composition: 'wide cinematic frame with sweeping dunes',
      clothing: {
        top: 'draped silk halter top',
        bottom: 'layered flowing skirt',
        footwear: 'barefoot'
      }
    },
    environment: {
      atmosphere: 'warm desert breeze with flying grains of sand',
      studioColor: 'deep ambers and dusty blues',
      floorMaterial: 'wind-sculpted dunes'
    },
    prompt:
      'Elegant couture portrait of a model standing on wind-sculpted desert dunes at golden hour, flowing silk dress caught mid-air, sun flare coming from behind, fine grains of sand in motion, wide cinematic composition, painterly highlights, Kodachrome color palette with deep ambers and dusty blues.',
    negativePrompt: {
      excludeVisuals: [
        'overexposed sky',
        'flat lighting',
        'heavy shadows on face',
        'visible crew footprints',
        'plastic texture'
      ],
      excludeStyles: []
    },
    metadata: {
      shotType: 'wide shot',
      setting: 'desert dunes',
      tone: 'warm cinematic editorial',
      cameraBody: 'Canon R5',
      lens: '70-200mm telephoto zoom',
      aperture: 'f/2.8',
      iso: '100',
      shutterSpeed: '1/800s',
      lighting: 'single sun rim light + gold bounce',
      colorPalette: 'amber, dusty blue, ivory, sandstone',
      output: {
        resolution: '8K (7680x4320)',
        aspectRatio: '16:9',
        notes: 'Landscape hero frame'
      }
    },
    images: [
      {
        url: galleryImages.athlete,
        caption: 'Telephoto compression emphasising form and fabric'
      },
      {
        url: galleryImages.runner,
        caption: 'Glossy highlights referencing flare and color palette'
      }
    ]
  },
  {
    id: 'studio-beauty-light',
    title: 'Monochrome Studio Beauty',
    summary: 'Soft-lit studio portrait with sculpted shadows and minimalist styling.',
    description:
      'Beauty-focused macro portrait with premium skincare highlights. Ideal for cosmetic packaging, editorial covers, and hero banners that rely on clean gradients.',
    tags: ['beauty', 'studio', 'monochrome', 'soft light', 'portrait'],
    subject: {
      gender: 'female',
      age: 'young adult',
      pose: 'chin lifted slightly with hand resting on collarbone',
      expression: 'calm, confident gaze directly into camera',
      composition: 'tight crop with negative fill on one side',
      clothing: {
        top: 'minimalist off-shoulder silk top',
        bottom: '',
        footwear: ''
      }
    },
    environment: {
      atmosphere: 'matte charcoal backdrop with feathered gradients',
      studioColor: 'charcoal and ivory',
      floorMaterial: 'seamless backdrop'
    },
    prompt:
      'Ultra-close portrait of a model with dewy skin, monochrome wardrobe, matte charcoal backdrop, massive octabox key light at 45 degrees, negative fill flag on opposite side, razor-thin depth of field, medium format sharpness, subtle film grain.',
    negativePrompt: {
      excludeVisuals: [
        'harsh specular hotspots',
        'distracting jewelry',
        'messy hair flyaways',
        'uneven makeup',
        'heavy vignette'
      ],
      excludeStyles: ['HDR effect']
    },
    metadata: {
      shotType: 'close-up',
      setting: 'indoor photo studio',
      tone: 'minimalist luxury',
      cameraBody: 'Fujifilm GFX 100S',
      lens: '120mm macro lens',
      aperture: 'f/4',
      iso: '200',
      shutterSpeed: '1/160s',
      lighting: '1x octabox key + negative fill',
      colorPalette: 'charcoal, ivory, silver',
      output: {
        resolution: '6K (6144x6144)',
        aspectRatio: '1:1',
        notes: 'Square beauty crop'
      }
    },
    images: [
      {
        url: galleryImages.lounge,
        caption: 'Diffused specular highlights for monochrome styling'
      },
      {
        url: galleryImages.athlete,
        caption: 'Texture study for crisp studio lighting ratios'
      }
    ]
  },
  {
    id: 'artisan-bakery-story',
    title: 'Artisan Baker Storytelling',
    summary: 'Documentary portrait of a baker shaping dough in morning window light.',
    description:
      'Narrative-forward prompt focusing on craft and authenticity. Works for editorial stories, brand films, or lifestyle campaigns that highlight process.',
    tags: ['documentary', 'craft', 'lifestyle', 'storytelling', 'warm'],
    subject: {
      gender: 'male',
      age: 'middle-aged',
      pose: 'leaning over bench dusting flour',
      expression: 'soft smile, eyes on dough',
      composition: 'rule of thirds with foreground proofing baskets',
      clothing: {
        top: 'cream linen apron',
        bottom: 'rolled-up chinos',
        footwear: 'leather clogs'
      }
    },
    environment: {
      atmosphere: 'early morning window light with floating flour particles',
      studioColor: 'warm beige and charcoal',
      floorMaterial: 'aged wooden planks'
    },
    prompt:
      'Documentary-style photo of an artisan baker dusting flour over sourdough, early morning window light streaming in, floating flour particles, rustic wooden table, depth layers of proofing baskets, candid moment of focus, Leica color science, muted warm palette.',
    negativePrompt: {
      excludeVisuals: [
        'staged pose',
        'modern kitchen props',
        'hard flash shadows',
        'cold color balance',
        'motion blur on hands'
      ],
      excludeStyles: []
    },
    metadata: {
      shotType: 'medium shot',
      setting: 'artisan workspace',
      tone: 'warm documentary',
      cameraBody: 'Leica Q3',
      lens: '28mm lens',
      aperture: 'f/2',
      iso: '400',
      shutterSpeed: '1/320s',
      lighting: 'window key + practical fill',
      colorPalette: 'warm beige, charcoal, brass',
      output: {
        resolution: '4K (4096x2730)',
        aspectRatio: '3:2',
        notes: 'Lifestyle spread'
      }
    },
    images: [
      {
        url: galleryImages.lounge,
        caption: 'Warm tungsten palette inspiration for cafe interiors'
      },
      {
        url: galleryImages.athlete,
        caption: 'Motion reference for floating particles and dust'
      }
    ]
  },
  {
    id: 'cyberpunk-runner',
    title: 'Cyberpunk Alley Runner',
    summary: 'Dynamic runner sprinting through holographic rain in a futuristic alley.',
    description:
      'Action-oriented concept for sportswear campaigns with sci-fi flavor. Blends volumetric particles, neon signage, and kinetic posing.',
    tags: ['sports', 'cyberpunk', 'motion', 'sci-fi', 'rain'],
    subject: {
      gender: 'non-binary',
      age: 'young adult',
      pose: 'explosive sprint with forward lean',
      expression: 'intense, eyes locked ahead',
      composition: 'diagonal camera tilt emphasizing speed',
      clothing: {
        top: 'reflective running shell',
        bottom: 'tech joggers',
        footwear: 'futuristic sneakers with LED edge'
      }
    },
    environment: {
      atmosphere: 'holographic rain and volumetric mist',
      studioColor: 'cyan and magenta signage',
      floorMaterial: 'rain-soaked concrete'
    },
    prompt:
      'Ultra-wide action shot of a cyberpunk runner sprinting through a holographic alley, neon billboards casting magenta and cyan light streaks, rain droplets frozen mid-air, hologram advertisements warping perspective, dynamic camera tilt, motion trails behind the runner, futuristic sneakers illuminated.',
    negativePrompt: {
      excludeVisuals: [
        'overexposed highlights',
        'static pose',
        'muddy colors',
        'duplicated limbs',
        'compression artifacts'
      ],
      excludeStyles: ['cartoon', 'glitch filter']
    },
    metadata: {
      shotType: 'wide shot',
      setting: 'futuristic sci-fi set',
      tone: 'hyperreal action',
      cameraBody: 'RED V-Raptor still grab',
      lens: '24mm lens',
      aperture: 'f/2.8',
      iso: '640',
      shutterSpeed: '1/500s',
      lighting: 'neon panels + volumetric rain practicals',
      colorPalette: 'cyan, magenta, amber sparks',
      output: {
        resolution: '8K (7680x3290)',
        aspectRatio: '21:9',
        notes: 'Cinematic widescreen'
      }
    },
    images: [
      {
        url: galleryImages.runner,
        caption: 'Holographic signage and rain particles'
      },
      {
        url: galleryImages.athlete,
        caption: 'Dynamic running pose with neon contrast'
      }
    ]
  },
  {
    id: 'athlete-motion-lab',
    title: 'Athlete Motion Lab',
    summary: 'Studio freeze-frame capturing explosive jump training with powder trails.',
    description:
      'Great for fitness, apparel, or sports tech decks. Utilizes multi-flash look with airborne chalk for texture.',
    tags: ['sports', 'studio', 'motion', 'powder', 'athlete'],
    subject: {
      gender: 'male',
      age: 'young adult',
      pose: 'mid-air tuck jump with knees to chest',
      expression: 'powerful exhale, eyes focused upward',
      composition: 'centered subject with symmetrical powder plume',
      clothing: {
        top: 'compression long sleeve',
        bottom: 'training shorts',
        footwear: 'high-top trainers'
      }
    },
    environment: {
      atmosphere: 'dark motion laboratory with suspended chalk dust',
      studioColor: 'cobalt and amber gels',
      floorMaterial: 'matte black seamless'
    },
    prompt:
      'Athlete performing a mid-air tuck jump inside a dark motion laboratory, chalk powder exploding around the body, dual gel lights (blue and orange) rim the figure, frozen droplets of sweat, muscular definition emphasized, seamless matte black floor, 120fps strobe aesthetic.',
    negativePrompt: {
      excludeVisuals: [
        'blurred limbs',
        'noisy shadows',
        'cluttered background',
        'visible cables',
        'exaggerated HDR'
      ],
      excludeStyles: []
    },
    metadata: {
      shotType: 'full-body',
      setting: 'indoor photo studio',
      tone: 'high-contrast athletic',
      cameraBody: 'Nikon Z8',
      lens: '35mm prime lens',
      aperture: 'f/5.6',
      iso: '400',
      shutterSpeed: '1/1000s',
      lighting: 'dual gelled strip lights + overhead fill',
      colorPalette: 'cobalt, amber, matte black',
      output: {
        resolution: '6K (6144x3456)',
        aspectRatio: '16:9',
        notes: 'Freeze-frame still'
      }
    },
    images: [
      {
        url: galleryImages.athlete,
        caption: 'Powder trails defining the motion arc'
      },
      {
        url: galleryImages.runner,
        caption: 'High-contrast athlete lighting'
      }
    ]
  },
  {
    id: 'architectural-minimal',
    title: 'Minimal Architectural Fashion',
    summary: 'Editorial subject framed by brutalist geometry and soft diffused daylight.',
    description:
      'Balances structural lines with wardrobe minimalism. Perfect for fashion houses inspired by architecture and design.',
    tags: ['fashion', 'architecture', 'minimal', 'daylight', 'brutalist'],
    subject: {
      gender: 'female',
      age: 'young adult',
      pose: 'one hand in pocket, weight on back leg',
      expression: 'confident, neutral gaze to camera right',
      composition: 'leading lines from concrete staircases',
      clothing: {
        top: 'ivory sculpted blazer',
        bottom: 'tailored trousers',
        footwear: 'minimalist heels'
      }
    },
    environment: {
      atmosphere: 'diffused daylight bouncing between concrete walls',
      studioColor: 'sandstone and slate gray',
      floorMaterial: 'architectural concrete'
    },
    prompt:
      'Model posing on brutalist concrete stairs, clean minimalist outfit, diffused daylight bouncing between walls, sharp architectural shadows, leading lines guiding toward subject, muted sandstone palette with accented cobalt accessory, Hasselblad medium format clarity.',
    negativePrompt: {
      excludeVisuals: [
        'busy background',
        'colorful graffiti',
        'harsh midday sun',
        'wide lens distortion',
        'wrinkled clothing'
      ],
      excludeStyles: []
    },
    metadata: {
      shotType: 'three-quarter shot',
      setting: 'urban architecture courtyard',
      tone: 'minimal modern',
      cameraBody: 'Hasselblad X2D',
      lens: '45mm lens',
      aperture: 'f/5.6',
      iso: '100',
      shutterSpeed: '1/320s',
      lighting: 'open shade + white bounce',
      colorPalette: 'sandstone, slate gray, cobalt accent',
      output: {
        resolution: '5K (3744x4992)',
        aspectRatio: '3:4',
        notes: 'Portrait campaign'
      }
    },
    images: [
      {
        url: galleryImages.lounge,
        caption: 'Leading lines driving toward subject'
      },
      {
        url: galleryImages.runner,
        caption: 'Soft daylight across architectural textures'
      }
    ]
  },
  {
    id: 'fantasy-forest-portrait',
    title: 'Mythic Forest Portrait',
    summary: 'Atmospheric character study bathed in shafts of emerald forest light.',
    description:
      'Cinematic portrait concept for fantasy, RPG, or concept art workflows. Mixes organic fog, botanical textures, and tactile fabrics.',
    tags: ['fantasy', 'forest', 'fog', 'character', 'cinematic'],
    subject: {
      gender: 'female',
      age: 'timeless',
      pose: 'heroic stance with bow resting on shoulder',
      expression: 'calm yet alert gaze',
      composition: 'volumetric beams framing the silhouette',
      clothing: {
        top: 'embroidered leather armor',
        bottom: 'layered forest-green skirts',
        footwear: 'soft leather boots'
      }
    },
    environment: {
      atmosphere: 'misty forest clearing with drifting pollen',
      studioColor: 'emerald and gold',
      floorMaterial: 'moss-covered stone'
    },
    prompt:
      'Heroic portrait of an elven ranger standing in an ancient forest, volumetric green light beams through tall trees, drifting pollen, intricate leather armor with embossed botanical patterns, shallow depth of field, mossy foreground blur, epic film lighting, 8K clarity.',
    negativePrompt: {
      excludeVisuals: [
        'over-saturated greens',
        'plastic armor',
        'obvious CGI seams',
        'blank background',
        'soft focus on eyes'
      ],
      excludeStyles: ['cartoon', 'low-poly']
    },
    metadata: {
      shotType: 'portrait',
      setting: 'enchanted forest',
      tone: 'mythic cinematic',
      cameraBody: 'Sony A1',
      lens: '50mm prime lens',
      aperture: 'f/1.8',
      iso: '400',
      shutterSpeed: '1/250s',
      lighting: 'sunbeams through canopy + haze',
      colorPalette: 'emerald, gold, charcoal, moss',
      output: {
        resolution: '8K (5120x7680)',
        aspectRatio: '2:3',
        notes: 'Poster-ready vertical'
      }
    },
    images: [
      {
        url: galleryImages.elf,
        caption: 'Volumetric light shafts through canopy'
      },
      {
        url: galleryImages.runner,
        caption: 'Close focus on ornate wardrobe details'
      }
    ]
  },
  {
    id: 'retro-futurism-lounge',
    title: 'Retro Futurism Lounge Scene',
    summary: '1970s-inspired lounge with futuristic chrome furniture and saturated gels.',
    description:
      'Combines vintage styling with sci-fi lighting cues. Works nicely for lookbooks, music promos, or social teasers needing nostalgic futurism.',
    tags: ['retro', 'futurism', 'gel lighting', 'interior', 'fashion'],
    subject: {
      gender: 'mixed duo',
      age: 'mid-20s',
      pose: 'relaxed lounge with asymmetrical body angles',
      expression: 'playful conversation mid-laugh',
      composition: 'chrome curves framing layered subjects',
      clothing: {
        top: 'satin wrap tops with metallic trims',
        bottom: 'high-waist flare pants',
        footwear: 'platform heels'
      }
    },
    environment: {
      atmosphere: 'amber and cyan gels over chrome furniture',
      studioColor: 'velvet red and chrome',
      floorMaterial: 'shine-polished resin'
    },
    prompt:
      'Stylized interior portrait of two models lounging on chrome modular furniture, 1970s curves mixed with futuristic chrome, colored gels (amber and cyan) painting the scene, floating dust motes, vinyl records stacked nearby, cinematic bloom, 35mm film grain.',
    negativePrompt: {
      excludeVisuals: [
        'flat white walls',
        'plastic reflections',
        'muted colors',
        'motion blur',
        'empty scene'
      ],
      excludeStyles: []
    },
    metadata: {
      shotType: 'medium shot',
      setting: 'retro lounge interior',
      tone: 'vibrant retro-futurism',
      cameraBody: 'Canon C500 still',
      lens: '35mm prime lens',
      aperture: 'f/2',
      iso: '640',
      shutterSpeed: '1/125s',
      lighting: 'cross gel setup + practical lamps',
      colorPalette: 'amber, cyan, chrome, velvet red',
      output: {
        resolution: '4K (4096x2304)',
        aspectRatio: '16:9',
        notes: 'Video-friendly still'
      }
    },
    images: [
      {
        url: galleryImages.lounge,
        caption: 'Gel lighting blending eras'
      },
      {
        url: galleryImages.runner,
        caption: 'Chrome furniture and warm palette'
      }
    ]
  },
  {
    id: 'coffeehouse-story',
    title: 'Rainy Coffeehouse Story',
    summary: 'Candid storyteller moment framed through a rain-soaked window.',
    description:
      'Moody slice-of-life prompt perfect for editorial spreads, blog covers, or UX hero imagery. Focuses on layered reflections and color separation.',
    tags: ['lifestyle', 'rain', 'cafe', 'reflection', 'story'],
    subject: {
      gender: 'female',
      age: 'young adult',
      pose: 'leaning over sketchbook with hand on cup',
      expression: 'thoughtful, slight smile',
      composition: 'shot through rain-specked glass with bokeh lights',
      clothing: {
        top: 'cozy oversized sweater',
        bottom: 'denim jeans',
        footwear: 'ankle boots'
      }
    },
    environment: {
      atmosphere: 'warm tungsten interior vs cool rainy street',
      studioColor: 'amber and teal separation',
      floorMaterial: 'dark hardwood'
    },
    prompt:
      'Candid portrait of a writer sketching inside a coffeehouse during rainfall, captured through a wet glass window, layered reflections of street lights, warm tungsten interior vs cool blue exterior, shallow depth of field, bokeh droplets, Fujifilm Classic Chrome palette.',
    negativePrompt: {
      excludeVisuals: [
        'flat glass with no reflections',
        'harsh flash',
        'heavy noise reduction',
        'empty table',
        'distracting clutter'
      ],
      excludeStyles: []
    },
    metadata: {
      shotType: 'medium shot',
      setting: 'cozy cafe interior',
      tone: 'moody storytelling',
      cameraBody: 'Fujifilm X-H2S',
      lens: '56mm lens',
      aperture: 'f/1.4',
      iso: '640',
      shutterSpeed: '1/160s',
      lighting: 'available tungsten practicals + street glow',
      colorPalette: 'amber, teal, espresso, charcoal',
      output: {
        resolution: '4K (4096x2730)',
        aspectRatio: '3:2',
        notes: 'Editorial opener'
      }
    },
    images: [
      {
        url: galleryImages.lounge,
        caption: 'Reflections mixing interior and exterior'
      },
      {
        url: galleryImages.athlete,
        caption: 'Warm cafe palette with rain texture'
      }
    ]
  }
]
