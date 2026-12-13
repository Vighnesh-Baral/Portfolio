export type CreativeSubcategory = {
  id: string;
  title: string;
  description: string;
  tools: string[];
  visual: 'type' | 'poster' | 'motion' | 'flow' | 'blender' | 'unreal';
  videos?: { title: string; fileId: string; description: string }[];
  images?: { title: string; src: string; alt: string }[];
};

export type CreativePageData = {
  slug: string;
  number: string;
  title: string;
  intro: string;
  description: string;
  subcategories: CreativeSubcategory[];
};

export const creativePages: CreativePageData[] = [
  {
    slug: 'graphic-design',
    number: '01',
    title: 'Graphic Design',
    intro: 'Visual systems, illustration and poster composition.',
    description: 'A collection space for visual experiments and finished design work. The galleries are organised by the tools and approaches used to create each piece.',
    subcategories: [
      { id: 'illustrator-artboards', title: 'Illustrator Artboards', description: 'Vector illustration, shape language, typography studies and artboard explorations made in Adobe Illustrator.', tools: ['Adobe Illustrator', 'Vector Art', 'Typography'], visual: 'type', images: [
        { title: 'Número Siete', src: '/creative/illustrator/numero-siete.png', alt: 'Minimalist cream poster titled NÚMERO SIETE, with an abstract numeral seven suggested through soft shadows and a barcode.' },
        { title: 'Abstract Form Study', src: '/creative/illustrator/abstract-form-study.png', alt: 'Abstract geometric artwork with an angular folded form in red, orange and yellow gradients against a warm textured background.' },
      ] },
      { id: 'photoshop-posters', title: 'Photoshop Posters', description: 'Poster compositions, image manipulation, visual treatments and digital artwork made in Adobe Photoshop.', tools: ['Adobe Photoshop', 'Compositing', 'Poster Design'], visual: 'poster', images: [
        { title: 'J. Cole: Learn to Fly', src: '/creative/photoshop/j-cole-learn-to-fly.webp', alt: 'Black and white editorial J. Cole poster with vertical typography and a distressed print treatment.' },
        { title: 'Julius Caesar: Betrayal', src: '/creative/photoshop/julius-caesar-betrayal.webp', alt: 'Red and black Julius Caesar poster featuring a dramatic historical scene and bold vertical typography.' },
        { title: 'Napoleon: Through the Alps', src: '/creative/photoshop/napoleon-through-the-alps.webp', alt: 'Red and black Napoleon Crossing the Alps poster with a bold editorial layout.' },
        { title: 'Max Verstappen: Red Bull Racing', src: '/creative/photoshop/max-verstappen-red-bull.webp', alt: 'Max Verstappen Red Bull Racing collage poster with layered portraits and blue typography.' },
        { title: 'EsDeeKid: Rebel', src: '/creative/photoshop/esdeekid-rebel.jpg', alt: 'Grainy blue and white EsDeeKid poster with an inverted balaclava portrait over large REBEL lettering and a short artist biography.' },
        { title: 'Jeff Buckley', src: '/creative/photoshop/jeff-buckley.jpg', alt: 'Black and white Jeff Buckley poster with a heavy grain treatment, a lyric set in large lowercase type and a handwritten signature.' },
        { title: 'Michael Olise', src: '/creative/photoshop/michael-olise.jpg', alt: 'Teal and violet duotone Michael Olise poster showing him in a Bayern Munich shirt holding a Player of the Season award, with a script signature.' },
      ] },
    ],
  },
  {
    slug: 'video-editing',
    number: '02',
    title: 'Video Editing',
    intro: 'Rhythm, motion and visual storytelling.',
    description: 'An editing portfolio organised around three creative approaches: edits centred on typography, motion graphics and cinematic flow.',
    subcategories: [
      { id: 'typography', title: 'Typography', description: 'Kinetic type, animated text, typographic rhythm and edits where lettering drives the visual narrative.', tools: ['Kinetic Typography', 'Premiere Pro', 'After Effects'], visual: 'type', videos: [
        { title: 'Typography Edit 01', fileId: '1P3NLv7-w9B4cTWD8vnDDI3oW6GWBolDR', description: 'Video edit centred on typography.' },
        { title: 'Typography Edit 02', fileId: '189p6FUth-FdGMRs7KMrf98eGVF09FPmH', description: 'Video edit centred on typography.' },
      ] },
      { id: 'mographs', title: 'Mographs', description: 'Motion design, animated graphic systems, transitions and visual storytelling through movement.', tools: ['After Effects', 'Motion Design', 'Compositing'], visual: 'motion', videos: [
        { title: 'Mograph 01', fileId: '1mx5E86mnOrNdDRy3sXdSaLUNKnrg0Slk', description: 'Motion graphics project.' },
        { title: 'Mograph 02', fileId: '1ZlX0l1gJH9RqamGFu-s1Yuy2r8VCIFKP', description: 'Motion graphics project.' },
      ] },
      { id: 'flow', title: 'Flow', description: 'Cinematic edits, rhythmic sequences, creative montages and visually fluid transitions.', tools: ['Premiere Pro', 'Editing', 'Sound Design'], visual: 'flow', videos: [
        { title: 'Flow Edit', fileId: '1JGjyJazxwoLHN7R-ka83W3YRaLypbs9Q', description: 'Cinematic flow edit.' },
      ] },
    ],
  },
  {
    slug: '3d-projects',
    number: '03',
    title: '3D Projects',
    intro: 'Three-dimensional work, scenes and experiments.',
    description: 'A space for rendered studies, 3D modelling, environments and experiments across Blender and Unreal Engine.',
    subcategories: [
      { id: 'blender', title: 'Blender', description: 'Modelling, materials, lighting, product renders, environments and animation experiments.', tools: ['Blender', 'Modelling', 'Rendering'], visual: 'blender', videos: [
        { title: 'Car Animation', fileId: '1w5DYmhD2F0sS2Lw4timgJenwW1PRe78p', description: 'Car animation made in Blender.' },
        { title: 'Elden Ring Inspired Theme Animation', fileId: '1IZN2JYbylbSVqb2Cf6GVwOjk8lB9M0LA', description: 'Elden Ring inspired theme animation made in Blender.' },
      ] },
      { id: 'unreal-engine', title: 'Unreal Engine', description: 'Interactive scenes, environment design, lighting studies and interactive 3D experiments.', tools: ['Unreal Engine', 'Interactive 3D', 'Environment Design'], visual: 'unreal' },
    ],
  },
];

export const getCreativePage = (slug: string) =>
  creativePages.find((page) => page.slug === slug);
