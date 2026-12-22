import { analyzeSentiment, askGuestData, generateReply } from './ai';
import { NormalizedReview } from '../types/review';
import { propertyIdFromListing } from '../utils/property';

const listings = ['Mbale Mountain Lodge — Mbale', 'Kololo Heights — Kampala'];

const makeReview = (overrides: Partial<NormalizedReview>): NormalizedReview => ({
  id: 'hostaway-1',
  type: 'guest-to-host',
  status: 'published',
  overallRating: 9,
  reviewText: 'Spotless room, fast Wi-Fi and a friendly team.',
  categories: [
    { category: 'cleanliness', rating: 10 },
    { category: 'wifi', rating: 9 },
  ],
  submittedAt: new Date('2026-12-10T10:00:00Z'),
  guestName: 'Esther Wanyama',
  listingName: listings[0],
  channel: 'hostaway',
  isSelected: true,
  propertyId: propertyIdFromListing(listings[0]),
  ...overrides,
});

const reviews: NormalizedReview[] = [
  makeReview({}),
  makeReview({
    id: 'hostaway-2',
    overallRating: 7.5,
    reviewText: 'The Wi-Fi was slow in the evening and the room was dusty.',
    categories: [
      { category: 'wifi', rating: 6 },
      { category: 'cleanliness', rating: 8 },
    ],
    submittedAt: new Date('2026-12-12T10:00:00Z'),
    guestName: 'Brian Wamala',
  }),
  makeReview({
    id: 'hostaway-3',
    listingName: listings[1],
    propertyId: propertyIdFromListing(listings[1]),
    reviewText: 'Fast Wi-Fi all day and backup power during the outage.',
    guestName: 'Grace Namusoke',
    categories: [
      { category: 'wifi', rating: 10 },
      { category: 'power_backup', rating: 10 },
    ],
  }),
];

describe('Uganda guest intelligence', () => {
  test('property ids are stable and short', () => {
    expect(propertyIdFromListing('Kololo Heights — Kampala')).toBe('kololo-heights---kam');
    expect(propertyIdFromListing('Kololo Heights — Kampala')).toHaveLength(20);
  });

  test('sentiment marks praise and complaints', () => {
    expect(analyzeSentiment('Spotless room, fast Wi-Fi and a friendly team.').label).toBe('positive');
    expect(analyzeSentiment('Slow Wi-Fi and the power dropped again. Poor stay.').score).toBeLessThan(0);
  });

  test('guest questions answer with matching district reviews', () => {
    const answer = askGuestData('What do guests say about Wi-Fi in Mbale?', reviews);

    expect(answer.matches).toHaveLength(2);
    expect(answer.matches.every((review) => review.listingName.includes('Mbale'))).toBe(true);
    expect(answer.answer).toMatch(/Wi-Fi/i);
  });

  test('complaint questions return the weak reviews', () => {
    const answer = askGuestData('Tell me about complaints in Mbale', reviews);

    expect(answer.matches.length).toBeGreaterThan(0);
    expect(answer.intent).toMatch(/complaints/i);
  });

  test('reply writer uses the guest name and property', () => {
    const reply = generateReply(reviews[0], 'short');

    expect(reply).toContain('Esther');
    expect(reply).toContain('Mbale Mountain Lodge');
    expect(reply.length).toBeGreaterThan(20);
  });
});
