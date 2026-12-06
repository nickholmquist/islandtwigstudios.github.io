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
}

export const testimonials: TestimonialData[] = [
	{
		quote: 'TODO: Hey Bright quote',
		name: "TODO: person's name (and title, if they want one)",
		business: 'Hey Bright Teeth Whitening',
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
