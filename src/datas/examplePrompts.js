export const examplePrompts = [
  {
    id: 'neon-editorial',
    title: 'Neon-Noir Editorial in the Rain',
    summary: 'Midnight high-fashion walk captured through wet neon reflections and drifting mist.',
    description:
      'Designed for cinematic fashion campaigns that need punchy neon energy. The scene leans into reflective puddles, chrome accessories, and backlit raindrops to sharpen every highlight.',
    tags: ['fashion', 'night', 'neon', 'rain', 'editorial', 'cinematic'],
    prompt:
      'High-fashion full body portrait of a tall model walking through a rain-soaked Shinjuku alley, neon kanji signs glowing behind her, reflective puddles mirroring teal and magenta lights, chrome accessories catching specular highlights, slow shutter motion blur on background pedestrians, volumetric mist in the air, cinematic depth of field, Ilford HP5 grain structure.',
    negativePrompt:
      'cartoon, low-resolution, washed out colors, warped anatomy, duplicated limbs, lens flare artifacts, watermark',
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
      output: '4K vertical / 4:5 ratio'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80',
        caption: 'Primary frame with bold neon accents'
      },
      {
        url: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80',
        caption: 'Chrome accessories reflecting city lights'
      },
      {
        url: 'https://images.unsplash.com/photo-1503342250614-ca4407868a5b?auto=format&fit=crop&w=900&q=80',
        caption: 'Backlit rain for texture'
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
    prompt:
      'Elegant couture portrait of a model standing on wind-sculpted desert dunes at golden hour, flowing silk dress caught mid-air, sun flare coming from behind, fine grains of sand in motion, wide cinematic composition, painterly highlights, Kodachrome color palette with deep ambers and dusty blues.',
    negativePrompt:
      'overexposed sky, flat lighting, heavy shadows on face, stiff pose, visible crew footprints, plastic texture',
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
      output: '8K landscape / 16:9 ratio'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
        caption: 'Wind-swept fabric at golden hour'
      },
      {
        url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
        caption: 'Telephoto compression on dunes'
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
    prompt:
      'Ultra-close portrait of a model with dewy skin, monochrome wardrobe, matte charcoal backdrop, massive octabox key light at 45 degrees, negative fill flag on opposite side, razor-thin depth of field, medium format sharpness, subtle film grain.',
    negativePrompt:
      'harsh specular hotspots, distracting jewelry, messy hair flyaways, uneven makeup, HDR effect, vignette',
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
      output: '6K square / 1:1 ratio'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
        caption: 'Feathered key light for smooth skin gradients'
      },
      {
        url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
        caption: 'Minimal styling and tonal control'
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
    prompt:
      'Documentary-style photo of an artisan baker dusting flour over sourdough, early morning window light streaming in, floating flour particles, rustic wooden table, depth layers of proofing baskets, candid moment of focus, Leica color science, muted warm palette.',
    negativePrompt:
      'staged pose, modern kitchen props, hard flash, cold color balance, motion blur on hands, messy clutter',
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
      output: '4K landscape / 3:2 ratio'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80',
        caption: 'Flour particles frozen mid-air'
      },
      {
        url: 'https://images.unsplash.com/photo-1504753793650-d4a2b783c15f?auto=format&fit=crop&w=900&q=80',
        caption: 'Hands shaping dough with natural light'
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
    prompt:
      'Ultra-wide action shot of a cyberpunk runner sprinting through a holographic alley, neon billboards casting magenta and cyan light streaks, rain droplets frozen mid-air, hologram advertisements warping perspective, dynamic camera tilt, motion trails behind the runner, futuristic sneakers illuminated.',
    negativePrompt:
      'cartoon, glitch artifacts, overexposed highlights, static pose, muddy colors, duplicated limbs',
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
      output: '8K landscape / 21:9 ratio'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80',
        caption: 'Holographic signage and rain particles'
      },
      {
        url: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80',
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
    prompt:
      'Athlete performing a mid-air tuck jump inside a dark motion laboratory, chalk powder exploding around the body, dual gel lights (blue and orange) rim the figure, frozen droplets of sweat, muscular definition emphasized, seamless matte black floor, 120fps strobe aesthetic.',
    negativePrompt:
      'blurred limbs, noisy shadows, cluttered background, flat lighting, visible cables, exaggerated HDR',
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
      output: '6K landscape / 16:9 ratio'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&w=900&q=80',
        caption: 'Powder trails defining the motion arc'
      },
      {
        url: 'https://images.unsplash.com/photo-1526404079166-76d226750422?auto=format&fit=crop&w=900&q=80',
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
    prompt:
      'Model posing on brutalist concrete stairs, clean minimalist outfit, diffused daylight bouncing between walls, sharp architectural shadows, leading lines guiding toward subject, muted sandstone palette with accented cobalt accessory, Hasselblad medium format clarity.',
    negativePrompt:
      'busy background, colorful graffiti, harsh midday sun, wide lens distortion, messy folds in clothing',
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
      output: '5K portrait / 3:4 ratio'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1470259078422-826894b933aa?auto=format&fit=crop&w=900&q=80',
        caption: 'Leading lines driving toward subject'
      },
      {
        url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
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
    prompt:
      'Heroic portrait of an elven ranger standing in an ancient forest, volumetric green light beams through tall trees, drifting pollen, intricate leather armor with embossed botanical patterns, shallow depth of field, mossy foreground blur, epic film lighting, 8K clarity.',
    negativePrompt:
      'cartoon, over-saturated greens, low detail armor, plastic shine, obvious CGI, blank background',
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
      output: '8K portrait / 2:3 ratio'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
        caption: 'Volumetric light shafts through canopy'
      },
      {
        url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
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
    prompt:
      'Stylized interior portrait of two models lounging on chrome modular furniture, 1970s curves mixed with futuristic chrome, colored gels (amber and cyan) painting the scene, floating dust motes, vinyl records stacked nearby, cinematic bloom, 35mm film grain.',
    negativePrompt:
      'flat white walls, plastic reflections, modern minimal props, muted colors, motion blur, empty scene',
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
      output: '4K landscape / 16:9 ratio'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
        caption: 'Gel lighting blending eras'
      },
      {
        url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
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
    prompt:
      'Candid portrait of a writer sketching inside a coffeehouse during rainfall, captured through a wet glass window, layered reflections of street lights, warm tungsten interior vs cool blue exterior, shallow depth of field, bokeh droplets, Fujifilm Classic Chrome palette.',
    negativePrompt:
      'flat glass, no reflections, harsh flash, heavy noise reduction, obvious staged pose, empty table',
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
      output: '4K landscape / 3:2 ratio'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
        caption: 'Reflections mixing interior and exterior'
      },
      {
        url: 'https://images.unsplash.com/photo-1504753793650-d4a2b783c15f?auto=format&fit=crop&w=900&q=80',
        caption: 'Warm cafe palette with rain texture'
      }
    ]
  }
]
