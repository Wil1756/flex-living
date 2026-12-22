import { propertyIdFromListing } from '../utils/property';

export type UgandaRegion = 'Central' | 'Eastern' | 'Northern' | 'Western';

export interface UgandaStay {
  propertyId: string;
  name: string;
  district: string;
  region: UgandaRegion;
  listingName: string;
  tagline: string;
  pricePerNight: number;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  image: string;
  rating: number;
  features: string[];
}

type StaySeed = Omit<UgandaStay, 'propertyId' | 'listingName'> & { district: string };

function stay(seed: StaySeed): UgandaStay {
  const listingName = `${seed.name} — ${seed.district}`;
  return {
    ...seed,
    listingName,
    propertyId: propertyIdFromListing(listingName),
  };
}

/** Hand-picked Pearl Living stays across the Pearl of Africa. */
export const UGANDA_STAYS: UgandaStay[] = [
  stay({
    name: 'Kololo Heights',
    district: 'Kampala',
    region: 'Central',
    tagline: 'Rooftop calm above the capital',
    pricePerNight: 68,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    image: '/images/stay-kampala.jpg',
    rating: 9.0,
    features: ['Backup power', 'Fast Wi-Fi', 'Gated security', 'Housekeeping'],
  }),
  stay({
    name: 'Nakasero Suites',
    district: 'Kampala',
    region: 'Central',
    tagline: 'Walk to offices, cafés and markets',
    pricePerNight: 54,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/spaces/living.jpg',
    rating: 8.8,
    features: ['Backup power', 'Fast Wi-Fi', 'Breakfast', 'Airport pickup'],
  }),
  stay({
    name: 'Entebbe Lakeview',
    district: 'Entebbe',
    region: 'Central',
    tagline: 'Sunset over Lake Victoria',
    pricePerNight: 62,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    image: '/images/stay-entebbe.jpg',
    rating: 9.0,
    features: ['Lake view', 'Backup power', 'Hot water', 'Boat trips'],
  }),
  stay({
    name: 'Jinja Nile Lodge',
    district: 'Jinja',
    region: 'Eastern',
    tagline: 'Garden calm beside the Nile',
    pricePerNight: 49,
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    image: '/images/stay-jinja.jpg',
    rating: 8.8,
    features: ['River view', 'Backup power', 'Breakfast', 'Rafting desk'],
  }),
  stay({
    name: 'Mbale Mountain Lodge',
    district: 'Mbale',
    region: 'Eastern',
    tagline: 'Wake up under Mount Elgon',
    pricePerNight: 42,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/images/stay-kololo.jpg',
    rating: 9.0,
    features: ['Mountain view', 'Backup power', 'Local breakfast', 'Hiking guide'],
  }),
  stay({
    name: 'Gulu Business Stay',
    district: 'Gulu',
    region: 'Northern',
    tagline: 'Quiet nights, early breakfast',
    pricePerNight: 38,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/spaces/flex-space.jpg',
    rating: 8.3,
    features: ['Fast Wi-Fi', 'Backup power', 'Parking', 'Early breakfast'],
  }),
  stay({
    name: 'Mbarara Hills',
    district: 'Mbarara',
    region: 'Western',
    tagline: 'Hill views on the western road',
    pricePerNight: 40,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/spaces/bedroom.jpg',
    rating: 9.0,
    features: ['Backup power', 'Water tank', 'Breakfast', 'Secure parking'],
  }),
  stay({
    name: 'Fort Portal Crater View',
    district: 'Fort Portal',
    region: 'Western',
    tagline: 'Crater lakes at your window',
    pricePerNight: 45,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/spaces/living.jpg',
    rating: 9.0,
    features: ['Crater view', 'Fast Wi-Fi', 'Backup power', 'Garden'],
  }),
  stay({
    name: 'Kasese Rwenzori Lodge',
    district: 'Kasese',
    region: 'Western',
    tagline: 'Base camp for the mountains of the moon',
    pricePerNight: 41,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/images/stay-kololo.jpg',
    rating: 9.0,
    features: ['Mountain view', 'Hot water', 'Backup power', 'Bag storage'],
  }),
  stay({
    name: 'Hoima Albertine Stay',
    district: 'Hoima',
    region: 'Western',
    tagline: 'Modern comfort for the Albertine',
    pricePerNight: 44,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/images/stay-kampala.jpg',
    rating: 9.0,
    features: ['Fast Wi-Fi', 'Backup power', 'Security', 'Breakfast'],
  }),
  stay({
    name: 'Kabale Kigezi Retreat',
    district: 'Kabale',
    region: 'Western',
    tagline: 'Cool air in the Switzerland of Africa',
    pricePerNight: 39,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/spaces/bedroom.jpg',
    rating: 9.0,
    features: ['Mountain air', 'Hot water', 'Breakfast', 'Lake trips'],
  }),
  stay({
    name: 'Arua West Nile Residence',
    district: 'Arua',
    region: 'Northern',
    tagline: 'A warm welcome in West Nile',
    pricePerNight: 36,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/images/stay-entebbe.jpg',
    rating: 9.0,
    features: ['Fast Wi-Fi', 'Backup power', 'Airport pickup', 'Breakfast'],
  }),
  stay({
    name: 'Lira Comfort Suites',
    district: 'Lira',
    region: 'Northern',
    tagline: 'Clean, quiet and close to town',
    pricePerNight: 34,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/spaces/flex-space.jpg',
    rating: 9.0,
    features: ['Backup power', 'Fast Wi-Fi', 'Secure parking', 'Breakfast'],
  }),
  stay({
    name: 'Masaka Garden Suites',
    district: 'Masaka',
    region: 'Central',
    tagline: 'A green stop on the highway west',
    pricePerNight: 37,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    image: '/images/stay-jinja.jpg',
    rating: 9.0,
    features: ['Garden', 'Backup power', 'Fast Wi-Fi', 'Taxi desk'],
  }),
];

export const UGANDA_DISTRICTS: string[] = Array.from(
  new Set(UGANDA_STAYS.map((item) => item.district))
);

export const UGANDA_REGIONS: UgandaRegion[] = ['Central', 'Eastern', 'Northern', 'Western'];

export const FEATURED_DISTRICTS = ['Kampala', 'Entebbe', 'Jinja', 'Gulu', 'Mbarara', 'Fort Portal'];

export const LONG_STAY_OPTIONS = [
  { label: '1 week', discount: 10 },
  { label: '2 weeks', discount: 15 },
  { label: '1 month', discount: 20 },
  { label: '3 months', discount: 29 },
  { label: '6 months', discount: 30 },
  { label: '1 year', discount: 38 },
];

export const GUEST_QUOTES = [
  {
    quote:
      'The apartment was spotless and the backup generator kicked in within seconds when power went off. Fast Wi-Fi handled my video calls all day.',
    name: 'Grace Namusoke',
    place: 'Kololo Heights, Kampala',
    rating: 9.5,
  },
  {
    quote:
      'Right by the Nile with a lovely garden. Generator covered the evening outage and the water supply was steady. Staff helped us book rafting.',
    name: 'Moses Wanyama',
    place: 'Jinja Nile Lodge, Jinja',
    rating: 9.0,
  },
  {
    quote:
      'Lovely views of the hills and very clean rooms. The generator and water tank meant no interruptions. Breakfast of matooke and tea was filling.',
    name: 'Justine Kansiime',
    place: 'Mbarara Hills, Mbarara',
    rating: 9.0,
  },
];
