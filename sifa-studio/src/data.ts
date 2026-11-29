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

// Replace this array (or getProjects) with a CMS adapter. UI consumes only Project[].
// These are illustrative design concepts with stock photography, not SIFA commissions.
export const projects: Project[] = [
  { id: 'quiet-living', title: 'The Art of Everyday Living', category: 'Living Rooms', cover: img('project-living', 'Contemporary living room with a calm neutral palette'), gallery: [img('project-living', 'An inviting contemporary living space'), img('about-main', 'Complementary living room design inspiration')], description: 'A concept for slow mornings and easy evenings. Soft textures, natural tones and considered furniture arrangements bring warmth to an open living space. Gallery images illustrate the design direction and are not views of one completed project.', isDemo: true },
  { id: 'warm-kitchen', title: 'A Kitchen to Come Home To', category: 'Modular Kitchens', cover: img('project-kitchen', 'Modern kitchen cabinetry and generous working surfaces'), gallery: [img('project-kitchen', 'Contemporary kitchen design inspiration'), img('service-kitchen', 'Alternative kitchen finish and layout inspiration')], description: 'A kitchen concept that balances generous worktops with organised storage. Warm materials and clean cabinetry create a practical setting for the everyday. Gallery images are complementary inspiration, not a documented SIFA installation.', isDemo: true },
  { id: 'soft-retreat', title: 'Your Own Quiet Corner', category: 'Bedrooms', cover: img('project-bedroom', 'Relaxed contemporary bedroom with warm natural finishes'), gallery: [img('project-bedroom', 'A softly layered bedroom inspiration'), img('about-detail', 'Complementary interior detail inspiration')], description: 'A restful bedroom direction with soft layers, tactile finishes and a pared-back palette. An exploration of how thoughtful proportions can make a room feel personal. Images are illustrative design references.', isDemo: true },
  { id: 'considered-storage', title: 'A Place for Everything', category: 'Wardrobes', cover: img('project-wardrobe', 'Thoughtfully organised wardrobe and interior storage'), gallery: [img('project-wardrobe', 'Wardrobe storage inspiration'), img('service-wardrobe', 'Complementary cabinetry inspiration')], description: 'A storage concept centred on daily routines. A balanced mix of hanging space, shelves and concealed compartments keeps essentials easy to find. Images demonstrate possible directions rather than a verified finished project.', isDemo: true },
  { id: 'natural-details', title: 'Rooted in Natural Materials', category: 'Custom Interiors', cover: img('project-woodwork', 'Warm timber details in a contemporary interior'), gallery: [img('project-woodwork', 'Natural materials in a contemporary interior'), img('service-woodwork', 'Complementary timber furniture inspiration')], description: 'An interior concept exploring the texture and warmth of timber. Simple forms and tailored furniture bring useful details into the everyday. Photography presents complementary design inspiration.', isDemo: true },
  { id: 'modern-kitchen', title: 'Simple. Seamless. Yours.', category: 'Modular Kitchens', cover: img('project-kitchen-2', 'A refined modern kitchen with clean architectural lines'), gallery: [img('project-kitchen-2', 'Streamlined kitchen inspiration'), img('service-loft', 'Complementary overhead storage inspiration')], description: 'A contemporary kitchen direction with streamlined surfaces and useful overhead storage. A study in making the most of available space without visual clutter. Photography is illustrative and does not represent completed SIFA work.', isDemo: true },
];
export async function getProjects(): Promise<Project[]> { return projects; }

export const services = [
  { title: 'Modular Kitchens', image: 'service-kitchen', description: 'Beautifully planned. Effortlessly practical. Contemporary kitchens with considered storage, cabinetry and finishes.' },
  { title: 'Wardrobes & Cupboards', image: 'service-wardrobe', description: 'Storage that fits your space and your routine. Custom wardrobes with a place for everything.' },
  { title: 'Loft Works', image: 'service-loft', description: 'Make room for more with smart overhead storage and carefully considered cabinetry.' },
  { title: 'Aluminium Channel Works', image: 'service-aluminium', description: 'Clean architectural detailing and thoughtfully integrated aluminium channel installations.' },
  { title: 'Glass Door Works', image: 'service-glass', description: 'Bring light and openness into your home with elegant glass door installations.' },
  { title: 'Custom Interior Woodwork', image: 'service-woodwork', description: 'Bespoke furniture and built-in solutions, thoughtfully tailored to the way you live.' },
];
