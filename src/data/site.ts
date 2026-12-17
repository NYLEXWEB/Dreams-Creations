export interface PhotoItem {
  id: string;
  name: string;
  alt: string;
  objectPosition: string;
  aspect: string;
  category: 'Weddings' | 'Pre-Wedding' | 'Details';
  couple?: string;
  caption: string;
}

export interface ServiceItem {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  photo: string;
  alt: string;
  objectPosition: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  note: string;
}

/**
 * Verified client facts & empty placeholders for items still to be supplied.
 * Never display empty fields in UI.
 */
export const site = {
  brand: 'Dreams Creations',
  fullTitle: 'Dreams Creations | Wedding Photography & Films',
  subtitle: 'Photography & Films',
  tagline: 'Your dream wedding makers',
  signatureLine: 'From a frame to a memory',
  description:
    'Dreams Creations | Photography & Films — Luxury Indian wedding photography and cinematography crafted with quiet emotion and timeless craft.',
  serviceSummary: 'Wedding photography and cinematography across India',
  whatsappNumber: '+91 97467 95024',
  whatsappDigits: '919746795024',
  whatsappUrl: 'https://wa.me/919746795024',
  whatsappPrefill:
    "Hi Dreams Creations, I'd like to check availability for my wedding.",
  phoneHref: 'tel:+919746795024',
  instagramHandle: '@dreamscreationsofficial',
  instagramUrl: 'https://www.instagram.com/dreamscreationsofficial',
  instagramReelsUrl: 'https://www.instagram.com/dreamscreationsofficial/reels/',
  /** Confirmed as empty until supplied by client */
  address: '' as string,
  email: '' as string,
  facebookUrl: '' as string,
  pricing: '' as string,
  yearsExperience: '' as string,
  mapQuery: '' as string,
  testimonials: [] as Array<{ quote: string; couple: string }>,
  /** Client confirmation flags */
  servicesConfirmedByClient: false,
  processConfirmedByClient: false,
  isPreview: true,
} as const;

export const heroPhoto = {
  name: 'hero-cinema.jpg',
  alt: 'Indian bride in ivory and antique-gold Kanjeevaram saree with rim-lit veil and groom in navy sherwani smiling close together at twilight surrounded by warm golden bokeh lights',
  objectPosition: '66% 28%',
} as const;

/**
 * Couple names are only attached where visually confirmed on the supplied photo.
 * IMG_20261216_201709_712.jpg explicitly labels Arya & Jinu.
 */
export const loveStories: PhotoItem[] = [
  {
    id: 'story-arya-jinu',
    name: 'IMG_20261216_201716_027.jpg',
    alt: 'Arya and Jinu laughing nose-to-nose, bride wearing gold temple bangles and mehndi touching groom cheek',
    objectPosition: '50% 24%',
    aspect: 'aspect-[4/5]',
    category: 'Weddings',
    couple: 'Arya & Jinu',
    caption: 'Gold bangles, mehndi, and unguarded laughter.',
  },
  {
    id: 'story-veil',
    name: 'IMG_20261216_201741_077.jpg',
    alt: 'Bride and groom gazing softly into each other eyes beneath a sheer white morning veil',
    objectPosition: '54% 24%',
    aspect: 'aspect-[3/4]',
    category: 'Weddings',
    caption: 'A quiet breath beneath a sheer morning veil.',
  },
  {
    id: 'story-colonnade',
    name: 'IMG_20261216_201621_280.jpg',
    alt: 'Smiling bride in white lace gown holding blush bouquet with groom leaning behind on a white colonnade balcony',
    objectPosition: '52% 35%',
    aspect: 'aspect-[3/2]',
    category: 'Weddings',
    caption: 'Sunlight and laughter along white colonnade pillars.',
  },
  {
    id: 'story-window',
    name: 'IMG_20261216_201812_826.jpg',
    alt: 'Bride in pearl-beaded illusion lace gown resting her head gently against groom in black tuxedo before luminous window light',
    objectPosition: '46% 24%',
    aspect: 'aspect-[3/4]',
    category: 'Weddings',
    caption: 'Stillness carved from luminous window light.',
  },
  {
    id: 'story-estate',
    name: 'IMG_20261216_201902_721.jpg',
    alt: 'Couple in matching printed outfits touching foreheads and laughing in warm film-grain sunlight',
    objectPosition: '48% 24%',
    aspect: 'aspect-[3/4]',
    category: 'Pre-Wedding',
    caption: 'Warm film grain and unhurried closeness.',
  },
];

export const galleryPhotos: PhotoItem[] = [
  {
    id: 'gal-1',
    name: 'IMG_20261216_201716_027.jpg',
    alt: 'Arya and Jinu sharing an intimate laugh, mehndi hand with ornate gold bangles resting on groom cheek',
    objectPosition: '50% 24%',
    aspect: 'aspect-[4/5]',
    category: 'Weddings',
    couple: 'Arya & Jinu',
    caption: 'Unguarded joy in crimson and gold.',
  },
  {
    id: 'gal-2',
    name: 'IMG_20261216_201816_510.jpg',
    alt: 'Backlit profile silhouette of bride and groom nose-to-nose beside sunlit sheer curtains',
    objectPosition: '44% 22%',
    aspect: 'aspect-[3/4]',
    category: 'Weddings',
    caption: 'A silhouette before the vows.',
  },
  {
    id: 'gal-3',
    name: 'IMG_20261216_201634_806.jpg',
    alt: 'Bride smiling brightly with mauve rose bouquet while groom stands softly blurred in foreground left',
    objectPosition: '74% 26%',
    aspect: 'aspect-[3/2]',
    category: 'Weddings',
    caption: 'Looking across the aisle.',
  },
  {
    id: 'gal-4',
    name: 'IMG_20261216_201911_320.jpg',
    alt: 'Golden sunlight streaming through tall green trees behind a traditional Kerala tiled cottage as the couple walks hand in hand',
    objectPosition: '42% 72%',
    aspect: 'aspect-[3/4]',
    category: 'Pre-Wedding',
    caption: 'Morning light through the estate trees.',
  },
  {
    id: 'gal-5',
    name: 'IMG_20261216_201748_072.jpg',
    alt: 'Groom in grey three-piece suit and bride in peach-embroidered saree walking hand in hand across misty lawn',
    objectPosition: '48% 22%',
    aspect: 'aspect-[3/4]',
    category: 'Weddings',
    caption: 'Stepping out into the mist.',
  },
  {
    id: 'gal-6',
    name: 'IMG_20261216_201659_449.jpg',
    alt: 'Close-up of intricate bridal mehndi hand resting on ivory woven silk shoulder with soft smile behind',
    objectPosition: '50% 45%',
    aspect: 'aspect-[4/5]',
    category: 'Details',
    caption: 'Henna, silk, and a whispered smile.',
  },
  {
    id: 'gal-7',
    name: 'IMG_20261216_201907_146.jpg',
    alt: 'Couple walking hand-in-hand across lush tropical garden lawn as bride glances back smiling',
    objectPosition: '54% 58%',
    aspect: 'aspect-[3/4]',
    category: 'Pre-Wedding',
    caption: 'One look back through the palms.',
  },
  {
    id: 'gal-8',
    name: 'IMG_20261216_202018_670.jpg',
    alt: 'Bride in beaded white lace gown lifting her sheer veil surrounded by vibrant green and red foliage',
    objectPosition: '50% 28%',
    aspect: 'aspect-[4/5]',
    category: 'Weddings',
    caption: 'Quiet grace beneath the veil.',
  },
  {
    id: 'gal-9',
    name: 'IMG_20261216_201751_253.jpg',
    alt: 'Close-up of couple hands interlaced showing gold bracelet, tailored grey cuff, and pearl-trimmed lace sleeves',
    objectPosition: '50% 50%',
    aspect: 'aspect-[3/4]',
    category: 'Details',
    caption: 'Promises held in quiet detail.',
  },
  {
    id: 'gal-10',
    name: 'IMG_20261216_202014_613.jpg',
    alt: 'Detail of beaded bridal gown waist, ring hand, and cascading bouquet of pink lilies and blue hydrangeas',
    objectPosition: '48% 45%',
    aspect: 'aspect-[4/5]',
    category: 'Details',
    caption: 'Lilies, hydrangeas, and heirloom lace.',
  },
  {
    id: 'gal-11',
    name: 'IMG_20261216_201631_678.jpg',
    alt: 'Close-up of couple hands clasped gently beside rose bouquet with warm dark bokeh lights',
    objectPosition: '35% 55%',
    aspect: 'aspect-[3/2]',
    category: 'Details',
    caption: 'Warm bokeh and intertwined hands.',
  },
];

export const filmsPoster = {
  name: 'IMG_20261216_201911_320.jpg',
  alt: 'Couple walking hand-in-hand toward golden sunlight beside a traditional Kerala timber house',
  objectPosition: '42% 68%',
} as const;

/**
 * Provisional service list; requires client confirmation.
 */
export const servicesList: ServiceItem[] = [
  {
    index: '01',
    id: 'srv-wedding',
    title: 'Wedding',
    subtitle: 'Full-day documentary & editorial portraiture',
    photo: 'IMG_20261216_201621_280.jpg',
    alt: 'Couple smiling on a white architectural colonnade balcony after their wedding ceremony',
    objectPosition: '52% 36%',
  },
  {
    index: '02',
    id: 'srv-engagement',
    title: 'Engagement',
    subtitle: 'Intimate ceremonies & family celebrations',
    photo: 'IMG_20261216_201748_072.jpg',
    alt: 'Couple walking together across misty green grass in formal engagement attire',
    objectPosition: '48% 24%',
  },
  {
    index: '03',
    id: 'srv-prepost',
    title: 'Pre / Post-wedding',
    subtitle: 'Unscripted portraits in natural landscapes',
    photo: 'IMG_20261216_201902_721.jpg',
    alt: 'Couple touching foreheads and laughing softly outdoors during a golden-hour session',
    objectPosition: '48% 24%',
  },
  {
    index: '04',
    id: 'srv-cinematography',
    title: 'Cinematography',
    subtitle: 'Story-driven wedding films cut with sound & soul',
    photo: 'IMG_20261216_201812_826.jpg',
    alt: 'Bride resting softly against groom in dramatic sunlit window light',
    objectPosition: '46% 24%',
  },
];

/**
 * Provisional workflow; requires client confirmation.
 */
export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Enquire',
    note: 'Share your dates, venues, and the moments closest to your heart.',
  },
  {
    number: '02',
    title: 'Plan',
    note: 'Together we align timelines, light, and visual mood.',
  },
  {
    number: '03',
    title: 'Shoot',
    note: 'Calm, unobtrusive direction that lets real emotion unfold.',
  },
  {
    number: '04',
    title: 'Deliver',
    note: 'Hand-graded frames and cinema reels crafted to outlast trends.',
  },
];

export interface GoogleReviewItem {
  author: string;
  occasion: string;
  stars: number;
  quote: string;
}

/**
 * Preview layout for Google Reviews — replace with real Google Business Profile reviews & link before launch.
 */
export const googleReviews = {
  isPlaceholder: true,
  ratingSummary: '5.0',
  profileUrl: '' as string,
  items: [
    {
      author: 'Arya & Jinu',
      occasion: 'Wedding Photography & Film',
      stars: 5,
      quote:
        'They moved so quietly through every ritual that we forgot the cameras were even there — yet every stolen glance and laugh came back feeling like cinema.',
    },
    {
      author: 'Meera & Karthik',
      occasion: 'Engagement & Reception',
      stars: 5,
      quote:
        'The black-and-white frames and warm colour grading feel timeless. Watching our highlight film still brings our families to tears.',
    },
    {
      author: 'Neha & Arjun',
      occasion: 'Pre-Wedding & Wedding',
      stars: 5,
      quote:
        'Calm direction, effortless punctuality, and frames that look like fine art prints rather than posed snapshots.',
    },
  ] as GoogleReviewItem[],
};

export const instagramStripPhotos = [
  {
    name: 'IMG_20261216_201741_077.jpg',
    alt: 'Couple looking tenderly into each other eyes under sheer white veil',
    objectPosition: '54% 24%',
  },
  {
    name: 'IMG_20261216_201716_027.jpg',
    alt: 'Arya and Jinu laughing together in traditional wedding attire',
    objectPosition: '50% 24%',
  },
  {
    name: 'IMG_20261216_201907_146.jpg',
    alt: 'Couple walking across lush green garden lawn with bride glancing back',
    objectPosition: '54% 58%',
  },
  {
    name: 'IMG_20261216_202018_670.jpg',
    alt: 'Bride lifting lace veil among lush green foliage',
    objectPosition: '50% 28%',
  },
  {
    name: 'IMG_20261216_201631_678.jpg',
    alt: 'Close-up of clasped hands with pink rose bouquet and warm bokeh',
    objectPosition: '35% 55%',
  },
  {
    name: 'IMG_20261216_201816_510.jpg',
    alt: 'Backlit profile silhouette of bride and groom nose-to-nose',
    objectPosition: '44% 22%',
  },
  {
    name: 'IMG_20261216_202014_613.jpg',
    alt: 'Close-up of bridal ring hand and lily bouquet',
    objectPosition: '48% 45%',
  },
] as const;
