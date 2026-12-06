// Client quotes. A block only renders once its quote, name and business
// are all filled in and none of them still says TODO.

export interface TestimonialData {
	quote: string;
	name: string;
	business: string;
}

export const testimonials: Record<'home' | 'services', TestimonialData> = {
	// Homepage, after "My Work"
	home: {
		quote: 'TODO: client quote',
		name: "TODO: person's name",
		business: 'TODO: business name',
	},
	// /services, before "How it works"
	services: {
		quote: 'TODO: client quote',
		name: "TODO: person's name",
		business: 'TODO: business name',
	},
};

export function isReady(t: TestimonialData): boolean {
	return [t.quote, t.name, t.business].every((v) => v.trim() !== '' && !v.includes('TODO'));
}
