import axios from 'axios';
import { HostawayApiResponse, HostawayReview, NormalizedReview } from '../types/review';

// Hostaway API Configuration
const HOSTAWAY_CONFIG = {
  accountId: '61148',
  apiKey: `${process.env.REACT_APP_HOSTAWAY_API_KEY}`,
  baseUrl: 'https://api.hostaway.com/v1'
};

// Demo reviews for a Ugandan hospitality portfolio. They cover the signals that
// matter most to guests here: power backup, water supply, Wi-Fi, security,
// road access, breakfast, and staff service.
const MOCK_HOSTAWAY_REVIEWS: HostawayReview[] = [
  {
    id: 9001,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.5,
    publicReview:
      'The apartment was spotless and the backup generator kicked in within seconds when power went off. Fast Wi-Fi handled my video calls all day. Security at the gate was friendly and professional.',
    reviewCategory: [
      { category: 'cleanliness', rating: 10 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 9 },
      { category: 'value', rating: 9 },
      { category: 'comfort', rating: 9 },
      { category: 'power_backup', rating: 10 },
      { category: 'wifi', rating: 9 },
      { category: 'security', rating: 10 },
      { category: 'staff', rating: 10 },
    ],
    submittedAt: '2026-12-14 09:15:00',
    guestName: 'Grace Namusoke',
    listingName: 'Kololo Heights — Kampala',
  },
  {
    id: 9002,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.0,
    publicReview:
      'Great stay in Kololo. Hot water was reliable every morning and the breakfast of fresh fruit and rolex was a nice touch. Road access was easy even in the evening traffic.',
    reviewCategory: [
      { category: 'cleanliness', rating: 9 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 10 },
      { category: 'value', rating: 8 },
      { category: 'comfort', rating: 9 },
      { category: 'water_supply', rating: 9 },
      { category: 'breakfast', rating: 9 },
      { category: 'staff', rating: 9 },
    ],
    submittedAt: '2026-12-09 17:40:00',
    guestName: 'Daniel Okello',
    listingName: 'Kololo Heights — Kampala',
  },
  {
    id: 9003,
    type: 'guest-to-host',
    status: 'published',
    rating: 8.5,
    publicReview:
      'Clean, safe and well located. Wi-Fi slowed down in the evening but the host provided a mobile hotspot. Water pressure in the shower was a little low.',
    reviewCategory: [
      { category: 'cleanliness', rating: 9 },
      { category: 'communication', rating: 10 },
      { category: 'location', rating: 9 },
      { category: 'value', rating: 8 },
      { category: 'comfort', rating: 8 },
      { category: 'wifi', rating: 7 },
      { category: 'water_supply', rating: 7 },
      { category: 'security', rating: 9 },
    ],
    submittedAt: '2026-11-28 11:05:00',
    guestName: 'Sarah Mitchell',
    listingName: 'Kololo Heights — Kampala',
  },
  {
    id: 9004,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.0,
    publicReview:
      'Very central in Nakasero, walkable to offices and restaurants. The generator kept the lights and Wi-Fi on during a long outage. Staff were helpful with airport pickup.',
    reviewCategory: [
      { category: 'cleanliness', rating: 9 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 10 },
      { category: 'value', rating: 8 },
      { category: 'comfort', rating: 9 },
      { category: 'power_backup', rating: 10 },
      { category: 'wifi', rating: 9 },
      { category: 'staff', rating: 10 },
    ],
    submittedAt: '2026-12-12 14:20:00',
    guestName: 'Peter Ssemakula',
    listingName: 'Nakasero Suites — Kampala',
  },
  {
    id: 9005,
    type: 'guest-to-host',
    status: 'published',
    rating: 8.0,
    publicReview:
      'Comfortable rooms and good security. The road outside gets dusty in dry season, but the driver knew the shortcuts. Breakfast could use more local options.',
    reviewCategory: [
      { category: 'cleanliness', rating: 8 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 9 },
      { category: 'value', rating: 8 },
      { category: 'comfort', rating: 8 },
      { category: 'security', rating: 9 },
      { category: 'breakfast', rating: 7 },
      { category: 'staff', rating: 8 },
    ],
    submittedAt: '2026-12-02 08:30:00',
    guestName: 'Amina Hassan',
    listingName: 'Nakasero Suites — Kampala',
  },
  {
    id: 9006,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.5,
    publicReview:
      'Excellent service from check-in to check-out. Reliable hot water, strong Wi-Fi and a quiet room despite being in the city centre. Great value.',
    reviewCategory: [
      { category: 'cleanliness', rating: 10 },
      { category: 'communication', rating: 10 },
      { category: 'location', rating: 9 },
      { category: 'value', rating: 10 },
      { category: 'comfort', rating: 9 },
      { category: 'wifi', rating: 10 },
      { category: 'water_supply', rating: 9 },
      { category: 'staff', rating: 10 },
    ],
    submittedAt: '2026-11-20 19:10:00',
    guestName: 'James Kato',
    listingName: 'Nakasero Suites — Kampala',
  },
  {
    id: 9007,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.5,
    publicReview:
      'Beautiful views of Lake Victoria and only 15 minutes from the airport. The backup power was seamless and the water was hot all day. Staff arranged a boat trip for us.',
    reviewCategory: [
      { category: 'cleanliness', rating: 10 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 10 },
      { category: 'value', rating: 9 },
      { category: 'comfort', rating: 9 },
      { category: 'power_backup', rating: 10 },
      { category: 'water_supply', rating: 10 },
      { category: 'staff', rating: 10 },
    ],
    submittedAt: '2026-12-15 10:45:00',
    guestName: 'Fiona Nabwire',
    listingName: 'Entebbe Lakeview — Entebbe',
  },
  {
    id: 9008,
    type: 'guest-to-host',
    status: 'published',
    rating: 8.5,
    publicReview:
      'Peaceful stay near the lake. Wi-Fi was good in the main area but weaker in the garden rooms. Breakfast was fresh and generous.',
    reviewCategory: [
      { category: 'cleanliness', rating: 9 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 9 },
      { category: 'value', rating: 8 },
      { category: 'comfort', rating: 9 },
      { category: 'wifi', rating: 7 },
      { category: 'breakfast', rating: 9 },
      { category: 'staff', rating: 9 },
    ],
    submittedAt: '2026-12-05 16:00:00',
    guestName: 'Tom Bradley',
    listingName: 'Entebbe Lakeview — Entebbe',
  },
  {
    id: 9009,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.0,
    publicReview:
      'The team was welcoming and the room was very clean. Security at night made me feel safe. The road to the property is tarmac now, which made arrival easy.',
    reviewCategory: [
      { category: 'cleanliness', rating: 9 },
      { category: 'communication', rating: 10 },
      { category: 'location', rating: 9 },
      { category: 'value', rating: 9 },
      { category: 'comfort', rating: 9 },
      { category: 'security', rating: 10 },
      { category: 'staff', rating: 10 },
    ],
    submittedAt: '2026-11-24 12:25:00',
    guestName: 'Ruth Achieng',
    listingName: 'Entebbe Lakeview — Entebbe',
  },
  {
    id: 9010,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.0,
    publicReview:
      'Right by the Nile with a lovely garden. Generator covered the evening outage and the water supply was steady. Staff helped us book rafting.',
    reviewCategory: [
      { category: 'cleanliness', rating: 9 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 10 },
      { category: 'value', rating: 9 },
      { category: 'comfort', rating: 9 },
      { category: 'power_backup', rating: 9 },
      { category: 'water_supply', rating: 9 },
      { category: 'staff', rating: 10 },
    ],
    submittedAt: '2026-12-11 13:35:00',
    guestName: 'Moses Wanyama',
    listingName: 'Jinja Nile Lodge — Jinja',
  },
  {
    id: 9011,
    type: 'guest-to-host',
    status: 'published',
    rating: 8.0,
    publicReview:
      'Charming lodge and friendly staff. Wi-Fi was slow in the rooms, better near reception. Breakfast was simple but tasty.',
    reviewCategory: [
      { category: 'cleanliness', rating: 8 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 9 },
      { category: 'value', rating: 8 },
      { category: 'comfort', rating: 8 },
      { category: 'wifi', rating: 6 },
      { category: 'breakfast', rating: 8 },
      { category: 'staff', rating: 9 },
    ],
    submittedAt: '2026-11-30 09:50:00',
    guestName: 'Claire Dubois',
    listingName: 'Jinja Nile Lodge — Jinja',
  },
  {
    id: 9012,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.5,
    publicReview:
      'Spotless room, strong shower pressure and reliable power. The road from Jinja town was easy to find with the host directions.',
    reviewCategory: [
      { category: 'cleanliness', rating: 10 },
      { category: 'communication', rating: 10 },
      { category: 'location', rating: 9 },
      { category: 'value', rating: 9 },
      { category: 'comfort', rating: 10 },
      { category: 'water_supply', rating: 10 },
      { category: 'power_backup', rating: 9 },
      { category: 'staff', rating: 9 },
    ],
    submittedAt: '2026-11-18 18:05:00',
    guestName: 'Brian Ochieng',
    listingName: 'Jinja Nile Lodge — Jinja',
  },
  {
    id: 9013,
    type: 'guest-to-host',
    status: 'published',
    rating: 8.5,
    publicReview:
      'Good base for work in Gulu. Wi-Fi was reliable for calls and the backup generator kept the lights on. Breakfast starts early, which helped my schedule.',
    reviewCategory: [
      { category: 'cleanliness', rating: 8 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 8 },
      { category: 'value', rating: 9 },
      { category: 'comfort', rating: 8 },
      { category: 'wifi', rating: 9 },
      { category: 'power_backup', rating: 9 },
      { category: 'breakfast', rating: 9 },
      { category: 'staff', rating: 9 },
    ],
    submittedAt: '2026-12-08 07:55:00',
    guestName: 'Patrick Lumumba',
    listingName: 'Gulu Business Stay — Gulu',
  },
  {
    id: 9014,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.0,
    publicReview:
      'Clean and secure with friendly staff. Water was hot in the morning. The road outside is rough after rain, so arrange a driver.',
    reviewCategory: [
      { category: 'cleanliness', rating: 9 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 8 },
      { category: 'value', rating: 9 },
      { category: 'comfort', rating: 9 },
      { category: 'security', rating: 9 },
      { category: 'water_supply', rating: 9 },
      { category: 'staff', rating: 10 },
    ],
    submittedAt: '2026-11-26 15:30:00',
    guestName: 'Esther Adong',
    listingName: 'Gulu Business Stay — Gulu',
  },
  {
    id: 9015,
    type: 'guest-to-host',
    status: 'published',
    rating: 7.5,
    publicReview:
      'Fine for a short stay. Wi-Fi dropped a few times and the generator took a minute to start. Staff responded quickly when I called.',
    reviewCategory: [
      { category: 'cleanliness', rating: 8 },
      { category: 'communication', rating: 8 },
      { category: 'location', rating: 7 },
      { category: 'value', rating: 8 },
      { category: 'comfort', rating: 7 },
      { category: 'wifi', rating: 6 },
      { category: 'power_backup', rating: 7 },
      { category: 'staff', rating: 8 },
    ],
    submittedAt: '2026-11-15 20:15:00',
    guestName: 'Mark van Dijk',
    listingName: 'Gulu Business Stay — Gulu',
  },
  {
    id: 9016,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.0,
    publicReview:
      'Lovely views of the hills and very clean rooms. The generator and water tank meant no interruptions. Breakfast of matooke and tea was filling.',
    reviewCategory: [
      { category: 'cleanliness', rating: 9 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 9 },
      { category: 'value', rating: 9 },
      { category: 'comfort', rating: 9 },
      { category: 'power_backup', rating: 9 },
      { category: 'water_supply', rating: 9 },
      { category: 'breakfast', rating: 9 },
      { category: 'staff', rating: 9 },
    ],
    submittedAt: '2026-12-13 11:20:00',
    guestName: 'Justine Kansiime',
    listingName: 'Mbarara Hills — Mbarara',
  },
  {
    id: 9017,
    type: 'guest-to-host',
    status: 'published',
    rating: 8.5,
    publicReview:
      'Quiet and comfortable. Road access is good and parking is secure. Wi-Fi was fine for email but not for video.',
    reviewCategory: [
      { category: 'cleanliness', rating: 9 },
      { category: 'communication', rating: 9 },
      { category: 'location', rating: 8 },
      { category: 'value', rating: 9 },
      { category: 'comfort', rating: 8 },
      { category: 'security', rating: 9 },
      { category: 'wifi', rating: 7 },
      { category: 'staff', rating: 9 },
    ],
    submittedAt: '2026-12-01 10:10:00',
    guestName: 'Andrew Mwesigwa',
    listingName: 'Mbarara Hills — Mbarara',
  },
  {
    id: 9018,
    type: 'guest-to-host',
    status: 'published',
    rating: 9.5,
    publicReview:
      'Warm welcome and spotless room. Hot water was reliable and the staff checked in to make sure everything worked. Great value for money.',
    reviewCategory: [
      { category: 'cleanliness', rating: 10 },
      { category: 'communication', rating: 10 },
      { category: 'location', rating: 8 },
      { category: 'value', rating: 10 },
      { category: 'comfort', rating: 9 },
      { category: 'water_supply', rating: 10 },
      { category: 'staff', rating: 10 },
    ],
    submittedAt: '2026-11-21 13:45:00',
    guestName: 'Lucy Nakato',
    listingName: 'Mbarara Hills — Mbarara',
  },
];

// Top-rated properties in more Ugandan districts (Eastern, Western, Northern, Central).
// Each review covers the infrastructure signals guests care about most in Uganda.
interface ExtraReviewSeed {
  id: number;
  rating: number;
  text: string;
  guest: string;
  listing: string;
  date: string;
  ratings: Record<string, number>;
}

const extraReviewSeeds: ExtraReviewSeed[] = [
  // Mbale — Eastern (Bugisu)
  { id: 9019, rating: 9.5, text: 'Beautiful views of Mount Elgon and a spotless room. The generator kept the lights on during a storm and the staff served fresh malewa for breakfast.', guest: 'Esther Wanyama', listing: 'Mbale Mountain Lodge — Mbale', date: '2026-12-16 08:30:00', ratings: { cleanliness: 10, communication: 9, location: 10, value: 9, comfort: 9, power_backup: 10, breakfast: 10, staff: 10 } },
  { id: 9020, rating: 9.0, text: 'Quiet, secure and very clean. The road up to the lodge is steep but usable in the evening. Wi-Fi was strong in the lounge and breakfast was generous.', guest: 'Brian Wamala', listing: 'Mbale Mountain Lodge — Mbale', date: '2026-12-08 15:10:00', ratings: { cleanliness: 9, communication: 9, location: 9, value: 9, comfort: 9, wifi: 9, security: 10, road_access: 8, breakfast: 9, staff: 9 } },
  { id: 9021, rating: 8.5, text: 'Friendly team and hot water every morning. Wi-Fi dropped in the evening and the road was dusty, but the host arranged a boda and a hotspot right away.', guest: 'Clare Nambozo', listing: 'Mbale Mountain Lodge — Mbale', date: '2026-11-29 18:20:00', ratings: { cleanliness: 9, communication: 10, location: 8, value: 8, comfort: 8, wifi: 7, road_access: 7, staff: 10, water_supply: 9 } },
  // Fort Portal — Western (Tooro)
  { id: 9022, rating: 9.5, text: 'The crater views are unreal. Reliable backup power, fast Wi-Fi and a breakfast with fresh fruit and firinda. Staff were warm and helpful with directions.', guest: 'Moses Mugisa', listing: 'Fort Portal Crater View — Fort Portal', date: '2026-12-15 09:00:00', ratings: { cleanliness: 10, communication: 10, location: 10, value: 9, comfort: 9, power_backup: 10, wifi: 9, breakfast: 10, staff: 10 } },
  { id: 9023, rating: 9.0, text: 'Clean rooms and a peaceful garden. Security at the gate was reassuring. Water pressure was good and the road from town is tarmacked almost to the gate.', guest: 'Hannah Akiiki', listing: 'Fort Portal Crater View — Fort Portal', date: '2026-12-04 12:40:00', ratings: { cleanliness: 9, communication: 9, location: 10, value: 8, comfort: 9, security: 10, water_supply: 9, road_access: 9, staff: 9 } },
  { id: 9024, rating: 8.5, text: 'Great stay for a work trip. The generator kicked in fast. Breakfast could have more local options, and the Wi-Fi was slow during meetings.', guest: 'Isaac Kigongo', listing: 'Fort Portal Crater View — Fort Portal', date: '2026-11-26 07:50:00', ratings: { cleanliness: 9, communication: 9, location: 9, value: 8, comfort: 8, power_backup: 9, wifi: 7, breakfast: 7, staff: 9 } },
  // Kasese — Western (Rwenzori)
  { id: 9025, rating: 9.0, text: 'Perfect base for a Rwenzori hike. The staff stored our bags, the water was hot all evening and security was excellent. Backup power worked without a pause.', guest: 'Nadia Kobusingye', listing: 'Kasese Rwenzori Lodge — Kasese', date: '2026-12-14 17:15:00', ratings: { cleanliness: 9, communication: 9, location: 10, value: 9, comfort: 9, power_backup: 10, water_supply: 10, security: 10, staff: 9, road_access: 8 } },
  { id: 9026, rating: 8.5, text: 'Clean and comfortable with a lovely mountain view. The road past town is rough in the rain, but the host shared clear directions and met us at the junction.', guest: 'Tom Ochieng', listing: 'Kasese Rwenzori Lodge — Kasese', date: '2026-12-01 10:05:00', ratings: { cleanliness: 9, communication: 10, location: 9, value: 8, comfort: 8, road_access: 7, staff: 10, breakfast: 9 } },
  { id: 9027, rating: 9.5, text: 'Spotless room, strong Wi-Fi and a delicious breakfast. The team arranged a guide for us and checked in daily. Highly recommend this lodge.', guest: 'Ruth Ithungu', listing: 'Kasese Rwenzori Lodge — Kasese', date: '2026-11-22 14:30:00', ratings: { cleanliness: 10, communication: 10, location: 10, value: 9, comfort: 10, wifi: 10, breakfast: 10, staff: 10 } },
  // Hoima — Western (Bunyoro)
  { id: 9028, rating: 9.0, text: 'Modern apartment with reliable power backup and fast internet. The security team was professional and the breakfast included fresh juice and eggs.', guest: 'Andrew Byaruhanga', listing: 'Hoima Albertine Stay — Hoima', date: '2026-12-13 11:20:00', ratings: { cleanliness: 9, communication: 9, location: 9, value: 9, comfort: 9, power_backup: 10, wifi: 9, security: 10, breakfast: 9, staff: 9 } },
  { id: 9029, rating: 8.5, text: 'Good value in Hoima. Water was hot and the room was clean. The Wi-Fi was weak in the bedroom but worked well at the desk.', guest: 'Patricia Aheebwa', listing: 'Hoima Albertine Stay — Hoima', date: '2026-12-02 19:00:00', ratings: { cleanliness: 9, communication: 9, location: 8, value: 9, comfort: 8, wifi: 7, water_supply: 9, staff: 9 } },
  { id: 9030, rating: 9.5, text: 'A great stay for oil and gas contractors. Quiet, secure, clean and the backup power never flickered. Staff went out of their way to help.', guest: 'Samuel Ategeka', listing: 'Hoima Albertine Stay — Hoima', date: '2026-11-24 08:45:00', ratings: { cleanliness: 10, communication: 10, location: 9, value: 9, comfort: 9, power_backup: 10, security: 10, staff: 10 } },
  // Kabale — Western (Kigezi)
  { id: 9031, rating: 9.0, text: 'Crisp mountain air and a very clean room. Hot water was reliable, security was strong and staff served a hearty breakfast with Irish potatoes.', guest: 'Doreen Atuhaire', listing: 'Kabale Kigezi Retreat — Kabale', date: '2026-12-11 07:40:00', ratings: { cleanliness: 9, communication: 10, location: 9, value: 9, comfort: 9, water_supply: 10, security: 10, breakfast: 10, staff: 10 } },
  { id: 9032, rating: 8.5, text: 'Peaceful and well kept. The road to the retreat is narrow but tarmac. Wi-Fi was good in the common area. The generator started fast during an outage.', guest: 'Julius Tumusiime', listing: 'Kabale Kigezi Retreat — Kabale', date: '2026-11-30 16:05:00', ratings: { cleanliness: 9, communication: 9, location: 9, value: 8, comfort: 8, power_backup: 9, wifi: 8, road_access: 8, staff: 9 } },
  { id: 9033, rating: 9.5, text: 'Warmest hosts in Kabale. They helped us plan a lake trip and the room was spotless. Hot showers, great breakfast and a safe compound.', guest: 'Miriam Kansiime', listing: 'Kabale Kigezi Retreat — Kabale', date: '2026-11-19 13:15:00', ratings: { cleanliness: 10, communication: 10, location: 9, value: 10, comfort: 10, water_supply: 10, breakfast: 10, security: 10, staff: 10 } },
  // Arua — Northern (West Nile)
  { id: 9034, rating: 9.0, text: 'Clean and secure with a strong Wi-Fi connection. The generator handled a long outage. Staff organised airport pickup and breakfast was fresh.', guest: 'Godfrey Avua', listing: 'Arua West Nile Residence — Arua', date: '2026-12-10 12:00:00', ratings: { cleanliness: 9, communication: 10, location: 9, value: 9, comfort: 9, power_backup: 10, wifi: 9, security: 10, breakfast: 9, staff: 10 } },
  { id: 9035, rating: 8.5, text: 'Comfortable stay in Arua. Water pressure was a little low in the morning and the road outside is dusty, but the team was responsive and friendly.', guest: 'Peace Dradiku', listing: 'Arua West Nile Residence — Arua', date: '2026-11-28 09:25:00', ratings: { cleanliness: 9, communication: 9, location: 8, value: 8, comfort: 8, water_supply: 7, road_access: 7, staff: 9 } },
  { id: 9036, rating: 9.5, text: 'Excellent service and spotless rooms. Backup power was seamless and the Wi-Fi handled video calls all day. Breakfast had fresh fruit and local tea.', guest: 'Robert Edema', listing: 'Arua West Nile Residence — Arua', date: '2026-11-20 18:50:00', ratings: { cleanliness: 10, communication: 10, location: 9, value: 9, comfort: 9, power_backup: 10, wifi: 10, breakfast: 10, staff: 10 } },
  // Lira — Northern (Lango)
  { id: 9037, rating: 9.0, text: 'Very clean and quiet. The security guard was welcoming and the generator kept everything running. The team served a tasty local breakfast.', guest: 'Betty Akello', listing: 'Lira Comfort Suites — Lira', date: '2026-12-09 08:10:00', ratings: { cleanliness: 10, communication: 9, location: 9, value: 9, comfort: 9, power_backup: 10, security: 10, breakfast: 9, staff: 9 } },
  { id: 9038, rating: 8.5, text: 'Good place for a business trip. Wi-Fi was steady at the desk and the water was hot. The road to the hotel gets busy in the evening.', guest: 'Denis Opio', listing: 'Lira Comfort Suites — Lira', date: '2026-11-27 20:15:00', ratings: { cleanliness: 9, communication: 9, location: 8, value: 8, comfort: 8, wifi: 9, water_supply: 9, road_access: 7, staff: 9 } },
  { id: 9039, rating: 9.5, text: 'A lovely surprise in Lira. Spotless room, reliable backup power and a very helpful team. Breakfast was generous and parking was secure.', guest: 'Margaret Adong', listing: 'Lira Comfort Suites — Lira', date: '2026-11-18 11:30:00', ratings: { cleanliness: 10, communication: 10, location: 9, value: 10, comfort: 9, power_backup: 10, security: 10, breakfast: 10, staff: 10 } },
  // Masaka — Central (Buganda)
  { id: 9040, rating: 9.0, text: 'Lovely garden and very clean rooms. The generator kicked in quickly, Wi-Fi was fast and staff arranged a taxi to the town centre.', guest: 'Joseph Ssekandi', listing: 'Masaka Garden Suites — Masaka', date: '2026-12-07 14:00:00', ratings: { cleanliness: 9, communication: 10, location: 9, value: 9, comfort: 9, power_backup: 10, wifi: 9, security: 9, staff: 10 } },
  { id: 9041, rating: 8.5, text: 'Comfortable and secure. Hot water worked well. Breakfast was simple and the road from Masaka town is tarmac. Wi-Fi was slow in the evening.', guest: 'Annet Nabukenya', listing: 'Masaka Garden Suites — Masaka', date: '2026-11-25 17:45:00', ratings: { cleanliness: 9, communication: 9, location: 9, value: 8, comfort: 8, wifi: 7, water_supply: 9, road_access: 9, staff: 9 } },
  { id: 9042, rating: 9.5, text: 'A gem on the Masaka highway. Rooms were spotless, security was excellent and the host welcomed us with fresh juice. Power backup was instant.', guest: 'Paul Kiyingi', listing: 'Masaka Garden Suites — Masaka', date: '2026-11-17 10:20:00', ratings: { cleanliness: 10, communication: 10, location: 9, value: 10, comfort: 9, power_backup: 10, security: 10, staff: 10, breakfast: 9 } },
];

for (const seed of extraReviewSeeds) {
  MOCK_HOSTAWAY_REVIEWS.push({
    id: seed.id,
    type: 'guest-to-host',
    status: 'published',
    rating: seed.rating,
    publicReview: seed.text,
    reviewCategory: Object.entries(seed.ratings).map(([category, rating]) => ({ category, rating })),
    submittedAt: seed.date,
    guestName: seed.guest,
    listingName: seed.listing,
  });
}

export class HostawayService {
  private static instance: HostawayService;

  private constructor() {}

  public static getInstance(): HostawayService {
    if (!HostawayService.instance) {
      HostawayService.instance = new HostawayService();
    }
    return HostawayService.instance;
  }

  /**
   * Fetch reviews from Hostaway API.
   * Falls back to the Ugandan demo portfolio when no key is set or the call fails.
   */
  public async fetchReviews(): Promise<HostawayApiResponse> {
    if (!HOSTAWAY_CONFIG.apiKey || HOSTAWAY_CONFIG.apiKey === 'undefined') {
      return {
        status: 'success',
        result: MOCK_HOSTAWAY_REVIEWS
      };
    }

    try {
      const response = await axios.get(`${HOSTAWAY_CONFIG.baseUrl}/reviews`, {
        headers: {
          'Authorization': `Bearer ${HOSTAWAY_CONFIG.apiKey}`,
          'Content-Type': 'application/json'
        },
      });

      if (response.data && response.data.result) {
        if (response.data.result.length > 0) {
          return response.data;
        } else {
          return {
            status: 'success',
            result: MOCK_HOSTAWAY_REVIEWS
          };
        }
      }

      throw new Error('Invalid API response format');

    } catch (error: any) {
      console.error('Hostaway API Error:', error.message);

      return {
        status: 'success',
        result: MOCK_HOSTAWAY_REVIEWS
      };
    }
  }

  /**
   * Normalize Hostaway reviews to our internal format
   */
  public normalizeReviews(hostawayReviews: HostawayReview[]): NormalizedReview[] {
    return hostawayReviews.map(review => {
      // Calculate overall rating if not provided
      const overallRating = review.rating || this.calculateOverallRating(review.reviewCategory);

      // Extract property ID from listing name
      const propertyId = this.extractPropertyId(review.listingName);

      return {
        id: `hostaway-${review.id}`,
        type: review.type,
        status: review.status,
        overallRating,
        reviewText: review.publicReview,
        categories: review.reviewCategory.map(cat => ({
          category: cat.category,
          rating: cat.rating
        })),
        submittedAt: new Date(review.submittedAt),
        guestName: review.guestName,
        listingName: review.listingName,
        channel: 'hostaway',
        isSelected: false, // default to not selected, manager will choose
        propertyId
      };
    });
  }

  /**
   * Calculate overall rating from category ratings
   */
  private calculateOverallRating(categories: { category: string; rating: number }[]): number {
    if (categories.length === 0) return 0;

    const sum = categories.reduce((acc, cat) => acc + cat.rating, 0);
    return Math.round((sum / categories.length) * 10) / 10; // Round to 1 decimal place
  }

  private extractPropertyId(listingName: string): string {
    // Simple hash-based approach for demo purposes
    return listingName.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 20);
  }

  public async getReviews(): Promise<NormalizedReview[]> {
    const response = await this.fetchReviews();

    if (response.status === 'success') {
      return this.normalizeReviews(response.result);
    }

    return [];
  }
}
