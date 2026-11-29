export const business = {
  name: 'SIFA Interior Works & Modular Kitchen',
  phone: '+91 88384 25117',
  phoneHref: 'tel:+918838425117',
  whatsapp: 'https://wa.me/918838425117',
  location: 'Kanchipuram, Tamil Nadu',
  maps: 'https://maps.app.goo.gl/jJ56yEero5yzYico8',
  // Coordinates resolved from the business map supplied in the brief.
  mapEmbed: 'https://maps.google.com/maps?q=12.8234545,79.7317919&z=15&output=embed',
};

export const categories = ['All Projects', 'Modular Kitchens', 'Living Rooms', 'Bedrooms', 'Wardrobes', 'Custom Interiors'] as const;
export type Category = typeof categories[number];
export interface ProjectImage { src: string; alt: string; }
export interface Project {
  id: string;
  title: string;
  category: Exclude<Category, 'All Projects'>;
  cover: ProjectImage;
  gallery: ProjectImage[];
  description: string;
  location?: string;
  isDemo: boolean;
}
const img = (name: string, alt: string): ProjectImage => ({ src: `/images/${name}.webp`, alt });

// Static sample portfolio collection for demonstration purposes.
// These are illustrative design concepts with stock photography, not verified SIFA commissions.
export const projects: Project[] = [
  {
    id: 'quiet-living',
    title: 'The Art of Everyday Living',
    category: 'Living Rooms',
    cover: img('project-living', 'Contemporary living room with timber ceiling, warm leather seating, and natural daylight'),
    gallery: [
      img('project-living', 'An inviting contemporary living space with timber-clad ceiling'),
      img('about-main', 'Complementary open dining and architectural staircase design inspiration'),
      img('loft', 'Open-plan living room with warm timber feature wall and concealed cabinetry'),
    ],
    description: 'A concept for slow mornings and easy evenings. Soft textures, natural tones, and considered furniture arrangements bring warmth to an open living space. Gallery images illustrate the design direction and are not views of one completed project.',
    location: 'Concept Direction · Contemporary Residences',
    isDemo: true,
  },
  {
    id: 'warm-kitchen',
    title: 'A Kitchen to Come Home To',
    category: 'Modular Kitchens',
    cover: img('project-kitchen', 'Matte charcoal shaker kitchen with brass pulls, marble counters, and warm oak floors'),
    gallery: [
      img('project-kitchen', 'Charcoal modular kitchen cabinetry with brass hardware and open timber shelves'),
      img('service-kitchen', 'Bright white and walnut island kitchen inspiration with warm accents'),
    ],
    description: 'A kitchen concept that balances generous worktops with organised storage. Warm materials, matte cabinetry, and clean brass accents create a practical setting for everyday cooking. Gallery images are complementary inspiration, not a documented SIFA installation.',
    location: 'Concept Direction · Modular Kitchen',
    isDemo: true,
  },
  {
    id: 'soft-retreat',
    title: 'Your Own Quiet Corner',
    category: 'Bedrooms',
    cover: img('project-bedroom', 'Relaxed contemporary bedroom with upholstered headboard and warm natural timber finishes'),
    gallery: [
      img('project-bedroom', 'A softly layered bedroom inspiration with warm timber flooring'),
      img('project-bedroom-detail', 'Botanical bedroom styling with brass wall sconces and natural textures'),
    ],
    description: 'A restful bedroom direction with soft layers, tactile finishes, and a pared-back palette. An exploration of how thoughtful proportions and warm lighting can make a room feel personal. Images are illustrative design references.',
    location: 'Concept Direction · Primary Suite',
    isDemo: true,
  },
  {
    id: 'considered-storage',
    title: 'A Place for Everything',
    category: 'Wardrobes',
    cover: img('service-wardrobe', 'Thoughtfully organised wardrobe interior with hanging rails and soft-close drawers'),
    gallery: [
      img('service-wardrobe', 'Custom wardrobe interior with modular shelving and deep drawers'),
      img('project-wardrobe', 'Complementary sloped-ceiling dressing room storage inspiration'),
    ],
    description: 'A storage concept centred on daily routines. A balanced mix of hanging zones, pull-out drawers, and concealed compartments keeps essentials easy to reach. Images demonstrate possible directions rather than a verified finished project.',
    location: 'Concept Direction · Wardrobe & Dressing',
    isDemo: true,
  },
  {
    id: 'natural-details',
    title: 'Rooted in Natural Materials',
    category: 'Custom Interiors',
    cover: img('service-woodwork', 'Bespoke dark timber shelving and warm architectural accent lighting'),
    gallery: [
      img('service-woodwork', 'Custom floor-to-ceiling timber shelving with warm integrated lighting'),
      img('project-woodwork', 'Two-storey bespoke white library shelving inspiration'),
    ],
    description: 'An interior concept exploring the texture and warmth of architectural timber. Simple forms, tailored joinery, and integrated lighting bring useful details into the everyday. Photography presents complementary design inspiration.',
    location: 'Concept Direction · Bespoke Woodwork',
    isDemo: true,
  },
  {
    id: 'modern-kitchen',
    title: 'Simple. Seamless. Yours.',
    category: 'Modular Kitchens',
    cover: img('project-kitchen-2', 'Fluted timber tall cabinetry with built-in ovens and waterfall marble island'),
    gallery: [
      img('project-kitchen-2', 'Streamlined fluted timber kitchen with integrated appliances and glass partition'),
      img('loft', 'Complementary open-plan kitchen and overhead storage inspiration'),
    ],
    description: 'A contemporary kitchen direction with fluted timber panelling, streamlined surfaces, and integrated tall units. A study in making the most of available space without visual clutter. Photography is illustrative and does not represent completed SIFA work.',
    location: 'Concept Direction · Architectural Kitchen',
    isDemo: true,
  },
  {
    id: 'sunlit-pavilion',
    title: 'Light, Frame & Openness',
    category: 'Living Rooms',
    cover: img('aluminium', 'Sunlit double-height living room with arched dark aluminium windows and exposed timber beams'),
    gallery: [
      img('aluminium', 'Arched black aluminium window framing and warm timber ceiling beams'),
      img('about-detail', 'Double-height living room with floating timber staircase and glass facade'),
      img('service-glass', 'Open living space framed by sliding glass patio doors'),
    ],
    description: 'A living room direction shaped around natural daylight, slim dark-framed apertures, and warm timber ceilings. Demonstrates how glass and architectural framing expand compact and generous homes alike. Images are illustrative concepts.',
    location: 'Concept Direction · Living & Glazing',
    isDemo: true,
  },
  {
    id: 'monochrome-calm',
    title: 'Architectural Restraint',
    category: 'Custom Interiors',
    cover: img('woodwork', 'Minimalist dark matte cabinetry paired with frosted glass and clerestory daylight'),
    gallery: [
      img('woodwork', 'Sleek matte charcoal built-in vanity cabinetry and frosted glass partition'),
      img('service-aluminium', 'Slim dark-framed architectural glass doors'),
    ],
    description: 'A calm, architectural study in matte surfaces, clean shadow gaps, and frosted glass partitions. Designed to show how disciplined joinery creates visual quiet across utility and private spaces. Photography is illustrative demo content.',
    location: 'Concept Direction · Custom Joinery',
    isDemo: true,
  },
];

export async function getProjects(): Promise<Project[]> { return projects; }

export const services = [
  { title: 'Modular Kitchens', image: 'service-kitchen', description: 'Beautifully planned. Effortlessly practical. Contemporary kitchens with considered storage, cabinetry and finishes.' },
  { title: 'Wardrobes & Cupboards', image: 'service-wardrobe', description: 'Storage that fits your space and your routine. Custom wardrobes with a place for everything.' },
  { title: 'Loft Works', image: 'loft', description: 'Make room for more with smart overhead storage and carefully considered cabinetry.' },
  { title: 'Aluminium Channel Works', image: 'aluminium', description: 'Clean architectural detailing and thoughtfully integrated aluminium channel installations.' },
  { title: 'Glass Door Works', image: 'service-glass', description: 'Bring light and openness into your home with elegant glass door installations.' },
  { title: 'Custom Interior Woodwork', image: 'service-woodwork', description: 'Bespoke furniture and built-in solutions, thoughtfully tailored to the way you live.' },
];
