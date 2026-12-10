// Client quotes. Paste each one in as it comes back. A quote only shows
// once its quote and name are filled in and neither still says TODO.
//
// The homepage shows the first ready quote in this list; /services shows
// the second (or the first again if only one is ready). Reorder the list
// to choose which quote goes where.

export interface TestimonialData {
	quote: string;
	name: string;
	business: string;
	/** Optional star rating (1 to 5), shown above the quote. */
	rating?: number;
	/** Optional link to where the quote was posted (e.g. the Google review). */
	source?: { label: string; href: string };
}

export const testimonials: TestimonialData[] = [
	{
		// Hey Bright: 5-star Google review, posted Dec 10, 2026
		quote: "I've worked with IslandTwig Studios on everything from website design to product packaging for my business, and I couldn't be happier! The creativity, attention to detail, and ability to bring my vision to life have made such a difference in my brand. As a small business owner, having someone who understands my aesthetic and genuinely cares about the outcome is invaluable. I highly recommend IslandTwig Studios to anyone looking to elevate their brand!",
		name: 'Ashley H.',
		business: 'Hey Bright Teeth Whitening',
		rating: 5,
		source: { label: 'Read the review on Google', href: 'https://share.google/Fn5lp48PEuOkZi5MU' },
	},
	{
		quote: 'TODO: QuickFuze quote',
		name: "TODO: person's name",
		business: 'QuickFuze Games',
	},
	{
		quote: 'TODO: Lighthouse quote',
		name: "TODO: person's name",
		business: 'Lighthouse Consulting Services',
	},
];

export function isReady(t: TestimonialData): boolean {
	return [t.quote, t.name, t.business].every((v) => v.trim() !== '' && !v.includes('TODO'));
}

const ready = testimonials.filter(isReady);

/** Quote for a page slot, or undefined (block hidden) when none is ready. */
export const testimonialFor = {
	home: ready[0] as TestimonialData | undefined,
	services: (ready[1] ?? ready[0]) as TestimonialData | undefined,
};
