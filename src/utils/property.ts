/** Build the stable property id used across the stay catalog and the review data. */
export function propertyIdFromListing(listingName: string): string {
  return listingName.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 20);
}
