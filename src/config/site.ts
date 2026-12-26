export const SITE_NAME = 'Crown Rentals'
export const SITE_LEGAL_NAME = 'Crown Rentals LLC'
export const SITE_OWNER = 'Neal Warner'
export const SITE_SLOGAN = 'Crown the job.'
export const SITE_CREDENTIAL = 'Licensed and insured.'
export const SITE_TAGLINE =
  "Skid steer, mini excavator, boom lift, compaction, and concrete tools right out of Anaconda. Pick it up free or we'll deliver."
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://crownrentalsmt.com'
export const SITE_GOOGLE_URL = 'https://share.google/TPgiNGOPZHdlWNZw6'
export const SITE_CONSTRUCTION_URL = 'https://crownconstructionmt.com'
export const SITE_DESCRIPTION =
  'Neal Warner rents equipment at 2121 Garfield St, Anaconda, MT. Call (406) 595-4472.'
export const SITE_PHONE_DISPLAY = '(406) 595-4472'
export const SITE_PHONE_TEL_URI = 'tel:4065954472'
export const SITE_SMS_URI = 'sms:+14065954472'
export const SITE_PHOTO_TEXT = "Hi Neal, here's a photo of my job. What machine do I need?"
export const SITE_PHOTO_SMS_URI = `${SITE_SMS_URI}?body=${encodeURIComponent(SITE_PHOTO_TEXT)}`
export const SITE_EMAIL = '4crownrentals@gmail.com'
export const SITE_CITY = 'Anaconda'
export const SITE_REGION = 'Southwest Montana'
export const SITE_ADDRESS = '2121 Garfield St, Anaconda, MT 59711'
export const SITE_HOURS = 'Mon–Sat 7:00 a.m.–5:30 p.m. · Sunday by appointment'
export const SITE_HOURS_SHORT = 'Mon–Sat 7–5:30'
export const SITE_DELIVERY_FEE = 95
export const SITE_DELIVERY_LINE =
  'Delivery $95 within Anaconda, Butte, and Philipsburg.'
export const SITE_DELIVERY_PAGE_LINE =
  'Delivery $95 within Anaconda, Butte, and Philipsburg. Yard pickup free. Farther out, call for a quote.'
export const SITE_WEEKLY_DAYS = 7
export const SITE_PICKUP_WINDOWS = ['Morning 7:00–11:00', 'Afternoon 12:00–5:30'] as const
export const SITE_SERVICE_AREA = 'Southwest Montana'
export const SITE_WHATSAPP_URI = 'https://wa.me/14065954472'
export const SITE_MAP_EMBED =
  'https://www.openstreetmap.org/export/embed.html?bbox=-113.05%2C46.08%2C-112.85%2C46.18&layer=mapnik&marker=46.1378%2C-112.9882'
export const SITE_MAP_LINK = 'https://www.google.com/maps/search/?api=1&query=2121+Garfield+St+Anaconda+MT+59711'

export const EQUIPMENT_CATEGORIES = [
  { id: 'all', label: 'All', blurb: 'Everything currently on the lot.' },
  { id: 'earthmoving', label: 'Earthmoving', blurb: 'Skid steer, mini excavator, trench roller, and plate compactor.' },
  { id: 'lifts', label: 'Lifts', blurb: 'Genie boom for siding, paint, and overhead work.' },
  { id: 'landscaping', label: 'Landscaping', blurb: 'Skid steer and plate, with rake, cutter, and sweeper.' },
  { id: 'concrete', label: 'Concrete', blurb: 'Power trowel, saw, and the finish kit.' },
  { id: 'hand-tools', label: 'Hand tools', blurb: 'Texas fresno with a bull float, knee boards, and hand floats.' },
  { id: 'trailers', label: 'Trailers', blurb: "24' tilt deck, 18' dump trailer, and Snake River side-by-side trailer." },
] as const

export const FILTER_TAGS = EQUIPMENT_CATEGORIES

export function machineInCategory(groups: readonly string[], category: string) {
  return category === 'all' || groups.includes(category)
}

export type EquipmentCategoryId = (typeof EQUIPMENT_CATEGORIES)[number]['id']

export function categoryFromQuery(value: string | string[] | null | undefined): EquipmentCategoryId {
  const id = Array.isArray(value) ? value[0] : value
  if (id && EQUIPMENT_CATEGORIES.some((item) => item.id === id)) return id as EquipmentCategoryId
  return 'all'
}

export function categoryFromLocation(queryValue?: string | string[]): EquipmentCategoryId {
  if (typeof window !== 'undefined') {
    const fromUrl = new URLSearchParams(window.location.search).get('category')
    if (fromUrl) return categoryFromQuery(fromUrl)
  }
  return categoryFromQuery(queryValue)
}

export const RENTAL_POLICIES = [
  {
    title: 'Hold window',
    copy: 'Request holds the machine for 2 hours until Neal confirms. After confirm, cancel free up to 24 hours before start.',
  },
  {
    title: 'Late cancel',
    copy: 'Inside 24 hours, one day of the quoted rate may be charged if the window cannot be refilled.',
  },
  {
    title: 'Deposit and ID',
    copy: 'Bring a valid ID. Contractors and businesses also bring a copy of their business ID. Everyone signs a rental contract at pickup. Rental insurance for homeowners is available. Deposit releases after the machine is walked back in.',
  },
  {
    title: 'Hauling',
    copy: 'Tow vehicle must be at least 3/4-ton (2500/250/2500HD). Nothing below 3/4-ton. For heavy machines: 14,000 lb GVWR trailer minimum, 2-5/16 in. ball or pintle hitch (match trailer coupler), and working electric brake controller with 7-way plug required.',
  },
  {
    title: 'Fuel',
    copy: 'Machines go out full of fuel and must return full. Otherwise, the renter is charged the fuel difference and additional fees may apply.',
  },
  {
    title: 'Cleaning',
    copy: 'Machines must return as clean as they left, or a separate $150 cleaning surcharge applies.',
  },
  {
    title: 'Hour meter',
    copy: '8 hours per day included, 40 hours per week included. Overage billed prorated at 1/8 of the daily rate per extra hour.',
  },
  {
    title: 'Insurance',
    copy: 'Rental insurance for homeowners is available. Contractors and commercial accounts need a COI with $1,000,000 general liability plus rented/leased equipment coverage naming Crown Rentals LLC as Additional Insured and Loss Payee.',
  },
] as const

export const YARD_NOTES = [
  {
    job: 'Tight residential sites',
    note: 'The skid steer is the machine most people start with — then we kit attachments to the actual work.',
  },
  {
    job: 'Reach without a ladder',
    note: 'The 35-foot Z-boom is reserved for eaves, siding, and anything you should not be standing on.',
  },
  {
    job: 'Trench and pad work',
    note: 'RAMMAX trench roller for the cut. Third Coast plate for the open pad. Say which you have and we send the right one.',
  },
  {
    job: 'Slab finish',
    note: 'Power trowel, Texas fresno with a bull float, knee boards, finishing tools, and a concrete saw — kit the pour, then cut the joints.',
  },
] as const

export const FLEET = [
  {
    slug: 'skid-steer',
    name: 'Cat 242D3',
    kicker: 'Loader',
    category: 'loader',
    groups: ['earthmoving', 'landscaping'],
    featured: true,
    status: 'Available now',
    dailyRate: 385,
    deposit: 500,
    summary: 'Caterpillar 242D3 · 74.3 hp · 2,200 lb rated capacity · 7,138 lb',
    details:
      'Caterpillar 242D3. Engine Cat C3.3B DIT (turbo). Gross power 74.3 hp. Rated operating capacity 2,200 lb. Tipping load 4,400 lb. Operating weight 7,138 lb. Width over tires 66 in. Height to top of cab 83.1 in. Standard hydraulic flow 20 gpm at 3,335 psi.',
    specs: [
      { label: 'Dimensions', value: '66 in wide × 83.1 in cab height' },
      { label: 'Weight', value: '7,138 lb operating' },
      { label: 'Power', value: '74.3 hp · Cat C3.3B DIT turbo' },
      { label: 'Rated capacity', value: '2,200 lb · 4,400 lb tip' },
      { label: 'Hydraulics', value: '20 gpm at 3,335 psi' },
      { label: 'Towing', value: 'Not a tow vehicle. Haul it on a trailer.' },
    ],
    image: '/skid-steer-cat.jpg',
    gallery: ['/skid-steer-cat.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: 'Caterpillar 242D3 skid steer loader',
  },
  {
    slug: 'excavator',
    name: 'Cat 305.5E',
    kicker: 'Excavator',
    category: 'excavator',
    groups: ['earthmoving'],
    featured: false,
    status: 'Available now',
    dailyRate: 500,
    weeklyRate: 1500,
    fourWeekRate: 4000,
    deposit: 500,
    summary: 'Caterpillar 305.5E · 44.1 hp · 11,958 lb · 12 ft 8 in dig depth',
    details:
      'Caterpillar 305.5E. Net power 44.1 hp. Operating weight 11,958 lb. Maximum reach 19 ft 9 in. Maximum dig depth 12 ft 8 in. Thumb and coupler.',
    specs: [
      { label: 'Dimensions', value: '19 ft 9 in reach' },
      { label: 'Weight', value: '11,958 lb operating' },
      { label: 'Power', value: '44.1 hp' },
      { label: 'Dig depth', value: '12 ft 8 in' },
      { label: 'Towing', value: 'Trailer it.' },
    ],
    image: '/cat-3055e.jpg',
    gallery: ['/cat-3055e.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: 'Caterpillar 305.5E mini excavator',
  },
  {
    slug: 'z-boom',
    name: 'Genie Z-34/22',
    kicker: 'Reach',
    category: 'reach',
    groups: ['lifts'],
    featured: false,
    status: 'Available now',
    dailyRate: 425,
    deposit: 750,
    summary: 'Genie Z-34/22 · 40 ft 6 in working height · 22 ft 3 in reach · 500 lb platform',
    details:
      'Genie Z-34/22. Working height 40 ft 6 in. Platform height 34 ft 6 in. Horizontal reach 22 ft 3 in. Platform capacity 500 lb. Power 48V DC.',
    specs: [
      { label: 'Dimensions', value: '40 ft 6 in working height · 22 ft 3 in reach' },
      { label: 'Platform', value: '34 ft 6 in height · 500 lb capacity' },
      { label: 'Power', value: '48V DC' },
      { label: 'Towing', value: 'Trailer it.' },
    ],
    image: '/z-boom-genie.jpg',
    gallery: ['/z-boom-genie.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: 'Genie Z-34/22 articulating boom lift',
  },
  {
    slug: 'trench-roller',
    name: 'MQ RAMMAX 1575',
    kicker: 'Compaction',
    category: 'compaction',
    groups: ['earthmoving'],
    featured: false,
    status: 'Available now',
    dailyRate: 195,
    deposit: 400,
    summary: 'Multiquip RAMMAX RX1575 · remote articulated trench roller · 8,430 / 16,860 lbf · Yanmar diesel',
    details:
      'Multiquip MQ RAMMAX RX1575. Remote-controlled articulated trench roller. Padded drums in 24 in or 33 in. Centrifugal force 8,430 lbf low and 16,860 lbf high. Yanmar diesel, about 20 hp. Infrared remote.',
    specs: [
      { label: 'Dimensions', value: '78 in long × 52 in high · 24 or 33 in drums' },
      { label: 'Weight', value: '3,087 lb with 24 in drums · 3,197 lb with 33 in' },
      { label: 'Power', value: 'Yanmar diesel · 20.4 hp' },
      { label: 'Compaction', value: '8,430 lbf low · 16,860 lbf high' },
      { label: 'Control', value: 'Infrared remote' },
    ],
    image: '/rammax-1575.jpg',
    fit: 'contain',
    gallery: ['/rammax-1575.jpg'],
    imagePosition: 'center center',
    alt: 'Yellow MQ RAMMAX 1575 remote trench roller',
  },
  {
    slug: 'plate-wacker',
    name: 'Third Coast SP210',
    kicker: 'Compaction',
    category: 'compaction',
    groups: ['earthmoving', 'landscaping'],
    featured: false,
    status: 'Available now',
    dailyRate: 85,
    deposit: 200,
    summary: 'Third Coast SP210 plate · Honda GX160 · 3,372 lbf · 215 lb',
    details:
      'Third Coast SP210 single-direction plate compactor. Honda GX160. Centrifugal force 3,372 lbf. Plate 19.7 × 20.9 in. Vibration 6,000 vpm. Operating weight 215 lb.',
    specs: [
      { label: 'Dimensions', value: '19.7 × 20.9 in plate' },
      { label: 'Weight', value: '215 lb operating' },
      { label: 'Power', value: 'Honda GX160' },
      { label: 'Compaction', value: '3,372 lbf · 6,000 vpm' },
    ],
    image: '/plate-wacker.jpg',
    fit: 'contain',
    gallery: ['/plate-wacker.jpg'],
    imagePosition: 'center center',
    alt: 'Yellow plate compactor',
  },
  {
    slug: 'power-trowel',
    name: 'Third Coast CT36',
    kicker: 'Concrete',
    category: 'concrete',
    groups: ['concrete'],
    featured: false,
    status: 'Available now',
    dailyRate: 145,
    deposit: 250,
    summary: 'Third Coast CT36 walk-behind trowel · Honda GX160 · 36 in · 4 blades',
    details:
      'Third Coast CT36 walk-behind power trowel. Honda GX160. 36 in working diameter. 4 blades. Rotor speed 80–150 rpm. Operating weight about 198 lb.',
    specs: [
      { label: 'Dimensions', value: '36 in working diameter · 4 blades' },
      { label: 'Weight', value: '198 lb operating' },
      { label: 'Power', value: 'Honda GX160 · 4.8 hp' },
      { label: 'Rotor speed', value: '80–150 rpm' },
    ],
    image: '/power-trowel.jpg',
    gallery: ['/power-trowel.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: '36-inch Third Coast walk-behind power trowel',
  },
  {
    slug: 'concrete-saw',
    name: 'Husqvarna FS 400',
    kicker: 'Concrete',
    category: 'concrete',
    groups: ['concrete'],
    featured: false,
    status: 'Available now',
    dailyRate: 165,
    deposit: 300,
    summary: 'Husqvarna FS 400 LV · Honda GX390 · 20 in blade · 7.5 in depth · 320 lb',
    details:
      'Husqvarna FS 400 LV. Honda GX390, 11.7 hp. Maximum blade 20 in. Maximum cutting depth 7.5 in. Operating weight 320 lb.',
    specs: [
      { label: 'Dimensions', value: '20 in blade · 7.5 in max depth' },
      { label: 'Weight', value: '320 lb operating' },
      { label: 'Power', value: 'Honda GX390 · 11.7 hp' },
    ],
    image: '/concrete-saw.jpg',
    gallery: ['/concrete-saw.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: 'Walk-behind concrete floor saw',
  },
  {
    slug: 'texas-fresno',
    name: 'Texas Fresno & Bull Float',
    kicker: 'Concrete',
    category: 'concrete',
    groups: ['concrete', 'hand-tools'],
    featured: false,
    status: 'Available now',
    dailyRate: 45,
    deposit: 100,
    summary: '48 in Texas fresno with a sectional handle, plus a bull float',
    details: 'Long-handle Texas fresno, 48 in blade, sectional handle. A bull float goes out with it.',
    specs: [
      { label: 'Fresno', value: '48 in blade · long sectional handle' },
      { label: 'Bull float', value: 'Included with the fresno' },
      { label: 'Power', value: 'Hand tools' },
    ],
    image: '/texas-fresno.jpg',
    gallery: ['/texas-fresno.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: 'Texas fresno and bull float for a concrete pour',
  },
  {
    slug: 'knee-boards',
    name: 'Knee Boards',
    kicker: 'Concrete',
    category: 'concrete',
    groups: ['concrete', 'hand-tools'],
    featured: false,
    status: 'Available now',
    dailyRate: 25,
    deposit: 50,
    summary: 'Pair of finisher knee boards · buckled pads',
    details: 'Pair of concrete finisher knee boards with buckled knee pads.',
    specs: [
      { label: 'Set', value: 'Pair' },
      { label: 'Dimensions', value: 'Rigid finishing boards' },
      { label: 'Pads', value: 'Buckled knee pads' },
      { label: 'Power', value: 'Hand tool' },
    ],
    image: '/knee-boards.jpg',
    gallery: ['/knee-boards.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: 'Pair of concrete finishing knee boards',
  },
  {
    slug: 'finishing-tools',
    name: 'Finishing Tools',
    kicker: 'Concrete',
    category: 'concrete',
    groups: ['concrete', 'hand-tools'],
    featured: false,
    status: 'Available now',
    dailyRate: 55,
    deposit: 100,
    summary: 'Magnesium float, edger, groover, and two finishing trowels',
    details: 'Magnesium hand float, edger, groover, and two finishing trowels. The bull float rents with the Texas fresno.',
    specs: [
      { label: 'Hand float', value: 'Magnesium' },
      { label: 'Edger', value: 'Included' },
      { label: 'Groover', value: 'Included' },
      { label: 'Finishing trowels', value: 'Two' },
    ],
    image: '/finishing-tools.jpg',
    gallery: ['/finishing-tools.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: 'Concrete finishing tool kit',
  },
  {
    slug: 'tilt-deck',
    name: "24' Tilt Deck Trailer",
    kicker: 'Trailer',
    category: 'trailer',
    groups: ['trailers'],
    featured: false,
    status: 'Available now',
    dailyRate: 165,
    deposit: 300,
    summary: '24\' tilt deck equipment trailer, 16K axles, electric brakes, 2-5/16" hitch, 7-pin plug, 3/4-ton truck + brake controller required.',
    details:
      '24\' tilt deck equipment trailer, 16K axles, electric brakes, 2-5/16" hitch, 7-pin plug, 3/4-ton truck + brake controller required.',
    specs: [
      { label: 'Deck', value: "24' tilt deck" },
      { label: 'Axles', value: '16K' },
      { label: 'Brakes', value: 'Electric' },
      { label: 'Hitch', value: '2-5/16"' },
      { label: 'Plug', value: '7-pin' },
      { label: 'Towing', value: '3/4-ton truck + brake controller required' },
    ],
    image: '/tilt-deck-trailer.jpg',
    gallery: ['/tilt-deck-trailer.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: "24' tilt deck equipment trailer",
  },
  {
    slug: 'dump-trailer',
    name: "18' Dump Trailer",
    kicker: 'Trailer',
    category: 'trailer',
    groups: ['trailers'],
    featured: false,
    status: 'Available now',
    dailyRate: 150,
    deposit: 300,
    summary: '18\' hydraulic dump trailer, 14K axles, electric brakes, 2-5/16" hitch, 7-pin plug, 3/4-ton truck + brake controller required.',
    details:
      '18\' hydraulic dump trailer, 14K axles, electric brakes, 2-5/16" hitch, 7-pin plug, 3/4-ton truck + brake controller required.',
    specs: [
      { label: 'Deck', value: "18' hydraulic dump" },
      { label: 'Axles', value: '14K' },
      { label: 'Brakes', value: 'Electric' },
      { label: 'Hitch', value: '2-5/16"' },
      { label: 'Plug', value: '7-pin' },
      { label: 'Towing', value: '3/4-ton truck + brake controller required' },
    ],
    image: '/dump-trailer.jpg',
    gallery: ['/dump-trailer.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: "18' hydraulic dump trailer",
  },
  {
    slug: 'flatbed-16',
    name: 'Snake River side-by-side trailer',
    kicker: 'Trailer',
    category: 'trailer',
    groups: ['trailers'],
    featured: false,
    status: 'Available now',
    dailyRate: 80,
    weeklyRate: 400,
    deposit: 125,
    summary: 'Snake River Form Flatbed · 16\' × 101.5" · 7,000 lb GVWR · Douglas fir deck · side-by-side and UTV hauling · rear ramps.',
    details:
      "Snake River Form Flatbed (FM16'-5TA) for hauling a side-by-side or UTV. 16' deck, 101.5\" overall width. Douglas fir deck. Stake pockets and rub rail. Rear ramps for loading. GVWR 7,000 lb. Curb weight 2,395 lb. Hitch & Coupler: Class III or Class IV receiver hitch fitted with a 2-5/16\" ball rated for at least 7,000 lbs, plus crossed safety chains rated to match the 7,000 lb GVWR. Electrical Plug: standard 7-way RV blade connector on the tow vehicle for running lights, turn signals, electric brakes, and breakaway battery charge. A 4-pin flat adapter will not work because it lacks a brake circuit. Brakes & Controller: in-cab electric brake controller (factory or aftermarket) for the trailer's dual 3,500 lb electric brake axles. Breakaway: onboard emergency breakaway switch and battery; renter must clip the breakaway cable to the tow vehicle frame or hitch loop, never to the hitch ball or safety chains. Tow vehicle: a half-ton truck is good for this trailer. This trailer is lighter duty and cannot haul heavy equipment.",
    specs: [
      { label: 'Brand', value: 'Snake River' },
      { label: 'Model', value: "Form Flatbed (FM16'-5TA)" },
      { label: 'Use', value: 'Side-by-side and UTV hauling' },
      { label: 'Deck', value: "16' Douglas fir" },
      { label: 'Width', value: '101.5" overall' },
      { label: 'GVWR', value: '7,000 lb (2,395 lb curb)' },
      { label: 'Features', value: 'Stake pockets and rub rail' },
      { label: 'Loading', value: 'Rear ramps' },
      { label: 'Hitch & Coupler', value: 'Class III or Class IV receiver hitch fitted with a 2-5/16" ball rated for at least 7,000 lbs, plus crossed safety chains rated to match the 7,000 lb GVWR' },
      { label: 'Electrical Plug', value: 'Standard 7-way RV blade connector on the tow vehicle for running lights, turn signals, electric brakes, and breakaway battery charge. A 4-pin flat adapter will not work because it lacks a brake circuit' },
      { label: 'Brakes & Controller', value: "In-cab electric brake controller (factory or aftermarket) for the trailer's dual 3,500 lb electric brake axles" },
      { label: 'Breakaway', value: 'Onboard emergency breakaway switch and battery; renter must clip the breakaway cable to the tow vehicle frame or hitch loop, never to the hitch ball or safety chains' },
      { label: 'Towing', value: 'A half-ton truck is good for this trailer. This trailer is lighter duty and cannot haul heavy equipment' },
    ],
    image: '/flatbed-16-ramps.jpg',
    gallery: ['/flatbed-16-ramps.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: 'Snake River side-by-side trailer with rear loading ramps',
  },
  {
    slug: 'lawn-vacuum',
    name: 'Agri-Fab 45-0577 Tow-Behind Lawn Vacuum',
    kicker: 'Lawn vacuum',
    category: 'landscaping',
    groups: ['landscaping'],
    featured: false,
    status: 'Available now',
    dailyRate: 110,
    weeklyRate: 385,
    deposit: 250,
    summary:
      'Tow-behind hard-top lawn vacuum for fast leaf, pine needle, and grass cleanup on big yards and acreage. Powered by a 212cc Predator gas engine with a 32 cu. ft. tilt-back dump hopper so you make fewer trips.',
    details:
      'Agri-Fab 45-0577 tow-behind lawn vacuum. 32 cu. ft. (26 bushels) hopper. Predator 212cc 4-cycle OHV gas engine with recoil start. 6 in. diameter × 10.5 ft. hose. Fits right-side discharge mower decks up to 54 in. wide. Requires a riding mower or lawn tractor with a rear hitch pin and right-side discharge deck (up to 54 in.).',
    renterNote:
      'Requires a riding mower or lawn tractor with a rear hitch pin and right-side discharge deck (up to 54 in.).',
    specs: [
      { label: 'Capacity', value: '32 cu. ft. (26 bushels)' },
      { label: 'Engine', value: 'Predator 212cc 4-cycle OHV gas (recoil start)' },
      { label: 'Hose', value: '6 in. diameter × 10.5 ft. length' },
      { label: 'Deck Fit', value: 'Right-side discharge mower decks up to 54 in. wide' },
      { label: 'Hopper', value: 'Vented poly hard-top with tilt-back dump' },
      { label: 'Tires', value: '15 in. × 6 in. pneumatic' },
      { label: 'Dimensions', value: '96 in. L × 62 in. H' },
      { label: 'Weight', value: '~330 lbs' },
    ],
    image: '/lawn-vacuum.jpg',
    gallery: ['/lawn-vacuum.jpg'],
    imagePosition: 'center center',
    fit: 'contain',
    alt: 'Agri-Fab 45-0577 tow-behind lawn vacuum, side view',
  },
] as const

const SPEC_GAP = '[PLACEHOLDER: spec]'

const MACHINE_FACTS: Record<
  string,
  {
    rentalLabel: string
    goodFor: readonly [string, string, string]
    weight?: string
    horsepower?: string
    lift?: string
    depth?: string
    width?: string
    fuel?: string
  }
> = {
  'skid-steer': {
    rentalLabel: 'Skid Steer',
    weight: '7,138 lb operating',
    horsepower: '74.3 hp',
    lift: '2,200 lb · 4,400 lb tip',
    width: '66 in wide',
    goodFor: ['Grading', 'Trenching', 'Loading'],
  },
  excavator: {
    rentalLabel: 'Mini Excavator',
    weight: '11,958 lb operating',
    horsepower: '44.1 hp',
    depth: '12 ft 8 in',
    fuel: 'Diesel',
    goodFor: ['Trenching', 'Footings', 'Digging'],
  },
  'z-boom': {
    rentalLabel: 'Boom Lift',
    lift: '500 lb capacity',
    goodFor: ['Overhead work', 'Siding', 'Painting'],
  },
  'trench-roller': {
    rentalLabel: 'Trench Roller',
    weight: '3,087 lb with 24 in drums · 3,197 lb with 33 in',
    horsepower: '20.4 hp',
    width: '24 or 33 in drums',
    fuel: 'Yanmar diesel',
    goodFor: ['Trench compaction', 'Backfill', 'Utility trenches'],
  },
  'plate-wacker': {
    rentalLabel: 'Plate Compactor',
    weight: '215 lb operating',
    width: '19.7 × 20.9 in plate',
    goodFor: ['Pad compaction', 'Pavers', 'Base'],
  },
  'power-trowel': {
    rentalLabel: 'Power Trowel',
    weight: '198 lb operating',
    horsepower: '4.8 hp',
    width: '36 in working diameter',
    goodFor: ['Slab finish', 'Smoothing', 'Pour finish'],
  },
  'concrete-saw': {
    rentalLabel: 'Concrete Saw',
    weight: '320 lb operating',
    horsepower: '11.7 hp',
    depth: '7.5 in max depth',
    goodFor: ['Joint cuts', 'Pavement cuts', 'Slab cuts'],
  },
  'texas-fresno': {
    rentalLabel: 'Texas Fresno',
    width: '48 in blade',
    fuel: 'Hand tools',
    goodFor: ['Floating', 'Slab finish', 'Smoothing'],
  },
  'knee-boards': {
    rentalLabel: 'Knee Boards',
    fuel: 'Hand tool',
    goodFor: ['Hand finishing', 'Slab work', 'Edges'],
  },
  'finishing-tools': {
    rentalLabel: 'Finishing Tools',
    goodFor: ['Floating', 'Edging', 'Grooving'],
  },
  'lawn-vacuum': {
    rentalLabel: 'Lawn Vacuum',
    goodFor: ['Leaf cleanup', 'Pine needles', 'Grass cleanup'],
  },
}

export function machineGoodFor(slug: string) {
  const jobs = MACHINE_FACTS[slug]?.goodFor
  if (!jobs || jobs.some((job) => job.includes(SPEC_GAP))) return []
  return jobs
}

export function machineKeySpecs(slug: string) {
  const facts = MACHINE_FACTS[slug]
  const rows = [
    facts?.weight ? { label: 'Operating weight', value: facts.weight } : null,
    facts?.horsepower ? { label: 'Horsepower', value: facts.horsepower } : null,
    facts?.lift
      ? { label: 'Lift capacity', value: facts.lift }
      : facts?.depth
        ? { label: 'Dig depth', value: facts.depth }
        : null,
    facts?.width ? { label: 'Width', value: facts.width } : null,
    facts?.fuel ? { label: 'Fuel type', value: facts.fuel } : null,
  ]
  return rows.filter((row): row is { label: string; value: string } => row != null && !row.value.includes(SPEC_GAP))
}

export function machineRentalLabel(slug: string) {
  return MACHINE_FACTS[slug]?.rentalLabel ?? FLEET.find((item) => item.slug === slug)?.name ?? 'Equipment'
}

export const ATTACHMENTS = [
  { name: 'Standard bucket', use: 'Dirt, gravel, and general loading', dailyRate: null },
  { name: '4-in-1 bucket', use: 'Doze, clamp, and dump without swapping', dailyRate: 55 },
  { name: 'Pallet forks', use: 'Lumber, pallets, and material staging', dailyRate: 45 },
  { name: 'Grapple', use: 'Brush, debris, and awkward loads', dailyRate: 85 },
  { name: 'Auger', use: 'Post holes and footings', dailyRate: 125 },
  { name: 'Trencher', use: 'Utility and irrigation lines', dailyRate: 145 },
  { name: 'Hydraulic breaker', use: 'Concrete, rock, and demo', dailyRate: 165 },
  { name: 'Brush cutter', use: 'Overgrown lots and fence lines', dailyRate: 195 },
  { name: 'Landscape rake', use: 'Rock pick and finish grade', dailyRate: 145 },
  { name: 'Sweeper', use: 'Jobsite cleanup and driveways', dailyRate: 165 },
  { name: 'Snow pusher', use: 'Lots, alleys, and winter work', dailyRate: 85 },
  { name: 'Ripper', use: 'Hard ground and frost', dailyRate: 65 },
] as const

export const HOME_FAQS = [
  {
    question: 'What can I rent right now?',
    answer:
      'The current fleet is the skid steer, a Cat 305.5E mini excavator, a Genie Z-34/22 boom lift, an MQ RAMMAX trench roller, a Third Coast plate, a 24\' tilt deck trailer, an 18\' dump trailer, a Snake River side-by-side trailer, and concrete tools: Third Coast trowel, Texas fresno with a bull float, knee boards, finishing tools, and a concrete saw. Call or text Neal to confirm availability for your dates.',
  },
  {
    question: 'Do attachments come with the skid steer?',
    answer:
      'The skid steer rents with attachments. Tell Neal the job and book the attachments with the machine. The standard bucket is included.',
  },
  {
    question: 'How do I reserve a machine?',
    answer:
      'Open Book dates, tap the job, pick dates on the calendar, and send guest checkout. Or call or text. Neal confirms the window, then sends a Stripe link for the deposit. Call early for same-day rental.',
  },
  {
    question: 'What do I need to rent?',
    answer:
      'Bring a valid ID. Contractors and businesses also bring a copy of their business ID. Everyone signs a rental contract at pickup. Rental insurance for homeowners is available.',
  },
  {
    question: 'Can I cancel after I request a machine?',
    answer:
      'Inside 24 hours of a confirmed hold, one day of the quoted rate may apply if the window cannot be refilled. Call or text Neal.',
  },
  {
    question: 'What does a day rate include?',
    answer:
      `The price on each card is the rental rate. There is no sales tax. A day is 8 hours on the meter. A week bills as ${SITE_WEEKLY_DAYS} days. The deposit is a separate card hold. ${SITE_DELIVERY_LINE} Attachments are reserved with the skid steer. The standard bucket is included. Other attachments have their own day rate.`,
  },
  {
    question: 'Do you rent concrete finishing tools?',
    answer:
      'Yes. Third Coast power trowel, Texas fresno with a bull float, knee boards, a finishing kit, and a walk-behind concrete saw.',
  },
  {
    question: 'Can I book dates on the site?',
    answer:
      'Yes. Open Book dates, pick the job or check the machines, then tap start and return on the calendar. The quote updates with days, weekly billing, deposit, and delivery. Guest checkout sends the request. Neal confirms, then sends a card link for the deposit.',
  },
] as const

export const JOB_GUIDES = [
  {
    id: 'dirt',
    label: 'Dirt, gravel, driveway',
    hint: 'Loader work',
    slugs: ['skid-steer'],
  },
  {
    id: 'dig',
    label: 'Dig, trench, footings',
    hint: 'Mini excavator',
    slugs: ['excavator'],
  },
  {
    id: 'reach',
    label: 'Eaves, siding, height',
    hint: 'Stay off the ladder',
    slugs: ['z-boom'],
  },
  {
    id: 'trench',
    label: 'Trench and utilities',
    hint: 'Cut then pack',
    slugs: ['skid-steer', 'trench-roller'],
  },
  {
    id: 'pad',
    label: 'Pads, pavers, base',
    hint: 'Compaction',
    slugs: ['plate-wacker'],
  },
  {
    id: 'slab',
    label: 'Pour and finish a slab',
    hint: 'Full finish kit',
    slugs: ['power-trowel', 'texas-fresno', 'knee-boards', 'finishing-tools'],
  },
  {
    id: 'cut',
    label: 'Cut joints or pavement',
    hint: 'Saw',
    slugs: ['concrete-saw'],
  },
  {
    id: 'haul',
    label: 'Haul equipment or debris',
    hint: 'Trailers',
    slugs: ['tilt-deck', 'dump-trailer', 'flatbed-16'],
  },
] as const

export const FIRST_RUN_LINE =
  'Neal walks you through the controls and safety basics at delivery or pickup. Call or text to ask.'

export const FAQ_PAGE = [
  {
    question: 'How do I book a machine?',
    answer:
      'Open Book dates, pick the job or check the machines, then tap start and return on the calendar. Guest checkout sends the request. Or call or text. Neal confirms the window, then sends a Stripe link for the deposit.',
  },
  {
    question: 'Do you deliver, and what does it cost?',
    answer: SITE_DELIVERY_LINE,
  },
  {
    question: "What's your cancellation policy?",
    answer: `${RENTAL_POLICIES[0].copy} ${RENTAL_POLICIES[1].copy}`,
  },
  {
    question: 'Do I need experience to run the equipment?',
    answer: FIRST_RUN_LINE,
  },
  {
    question: 'What areas do you serve?',
    answer: `Serving ${SITE_SERVICE_AREA}.`,
  },
  {
    question: 'How do I pay?',
    answer:
      'Guest checkout first. After Neal confirms the window, you get a Stripe payment link for the deposit hold. No card number is typed on this site.',
  },
  {
    question: 'Do I need a deposit or ID?',
    answer: RENTAL_POLICIES[2].copy,
  },
  {
    question: 'What if a machine breaks down?',
    answer:
      'Call or text Neal right away. We troubleshoot with you and repair or swap the machine. Repair costs depend on the cause: normal wear is on us. Damage from misuse or accidents is billed to the renter.',
  },
] as const

export function visibleFaqs() {
  return FAQ_PAGE.filter((item) => !item.answer.includes('[PLACEHOLDER'))
}

export function faqPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: visibleFaqs().map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export const CONTRACT_TERMS = [
  'This request is not a lock until Neal confirms the window, rate, and deposit.',
  'A 2-hour hold starts when the request is sent. Cancel free up to 24 hours before start.',
  'Inside 24 hours, one day of the quoted rate may apply if the window cannot be refilled.',
  'Bring a valid ID. Contractors and businesses also bring a copy of their business ID. Everyone signs a rental contract at pickup. Rental insurance for homeowners is available.',
  SITE_DELIVERY_LINE,
] as const

export function machineSeo(slug: string) {
  const machine = FLEET.find((item) => item.slug === slug)
  const label = machineRentalLabel(slug)
  const rate = machine?.dailyRate == null ? '$[PLACEHOLDER] a day' : `${formatUsd(machine.dailyRate)} a day`
  const rental =
    label === 'Knee Boards'
      ? 'Rent knee boards'
      : label === 'Finishing Tools'
        ? 'Rent finishing tools'
        : label === 'Texas Fresno'
          ? 'Rent a Texas fresno'
          : label === "18' Dump Trailer"
            ? "Rent an 18' dump trailer"
            : `Rent a ${label.toLowerCase()}`
  return {
    title: `${label} Rental in Anaconda & Butte, MT | ${SITE_NAME}`,
    description: `${rental} in Anaconda and Butte, MT. ${rate}. Week bills as ${SITE_WEEKLY_DAYS} days. ${SITE_DELIVERY_LINE}`,
  }
}

export function formatUsd(amount: number, cents = false) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  }).format(amount)
}

export function attachmentRateLabel(dailyRate: number | null) {
  if (dailyRate == null) return 'Included with skid steer'
  return `${formatUsd(dailyRate)} / day · ${formatUsd(dailyRate * SITE_WEEKLY_DAYS)} / week`
}

export const SITE_GEO = { latitude: 46.137846, longitude: -112.988212 }

export const SERVICE_AREAS = [
  {
    slug: 'anaconda-mt',
    path: '/equipment-rental-anaconda-mt/',
    city: 'Anaconda',
    lead: `The yard is at 2121 Garfield St in Anaconda. Call early for same-day rental. ${SITE_DELIVERY_LINE} Yard pickup free.`,
  },
  {
    slug: 'butte-mt',
    path: '/equipment-rental-butte-mt/',
    city: 'Butte',
    lead: `Crown Rentals delivers from the Anaconda yard to Butte. Skid steer, mini excavator, boom, trench roller, plate, and concrete tools. ${SITE_DELIVERY_LINE}`,
  },
  {
    slug: 'deer-lodge-mt',
    path: '/equipment-rental-deer-lodge-mt/',
    city: 'Deer Lodge',
    lead: `Deer Lodge jobs are served from Anaconda. ${SITE_DELIVERY_LINE} Pick up free in Anaconda or call for a delivery quote.`,
  },
  {
    slug: 'philipsburg-mt',
    path: '/equipment-rental-philipsburg-mt/',
    city: 'Philipsburg',
    lead: `Philipsburg jobs are served from Anaconda. Book dates, then Neal confirms the window. ${SITE_DELIVERY_LINE}`,
  },
] as const

export function canonicalUrl(path: string) {
  if (!path || path === '/') return `${SITE_URL}/`
  const withSlash = path.endsWith('/') ? path : `${path}/`
  return `${SITE_URL}${withSlash.startsWith('/') ? withSlash : `/${withSlash}`}`
}

export function rentalJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'EquipmentRental'],
    name: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: `${SITE_URL}/`,
    sameAs: [SITE_GOOGLE_URL],
    telephone: '+1-406-595-4472',
    email: SITE_EMAIL,
    image: `${SITE_URL}/skid-steer-cat.jpg`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2121 Garfield St',
      addressLocality: 'Anaconda',
      addressRegion: 'MT',
      postalCode: '59711',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_GEO.latitude,
      longitude: SITE_GEO.longitude,
    },
    areaServed: [
      ...SERVICE_AREAS.map((area) => ({ '@type': 'City', name: `${area.city}, MT` })),
      { '@type': 'AdministrativeArea', name: 'Georgetown Lake, MT' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:00',
        closes: '17:30',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Equipment for rent',
      itemListElement: FLEET.map((item) => ({
        '@type': 'Offer',
        url: `${SITE_URL}/equipment/#${item.slug}`,
        availability: 'https://schema.org/InStock',
        ...(item.dailyRate == null
          ? {}
          : {
              priceCurrency: 'USD',
              price: item.dailyRate,
              priceSpecification: [
                {
                  '@type': 'UnitPriceSpecification',
                  price: item.dailyRate,
                  priceCurrency: 'USD',
                  unitText: 'DAY',
                },
                {
                  '@type': 'UnitPriceSpecification',
                  price: 'weeklyRate' in item && item.weeklyRate != null ? item.weeklyRate : item.dailyRate * SITE_WEEKLY_DAYS,
                  priceCurrency: 'USD',
                  unitText: 'WEEK',
                },
              ],
            }),
        itemOffered: {
          '@type': 'Product',
          name: item.name,
          description: item.summary,
          image: `${SITE_URL}${item.image}`,
        },
      })),
    },
  }
}
