// Contact details and profile links used across the site (footer,
// About, intake forms, homepage JSON-LD). Change them here, once.

export const site = {
	url: 'https://islandtwigstudios.com',
	name: 'IslandTwig Studios',
	founder: 'Nick Holmquist',
	email: 'hello@islandtwigstudios.com',
	phoneDisplay: '(385) 312-9008',
	phoneE164: '+13853129008',
	phoneSchema: '+1-385-312-9008',
	locality: 'Salem',
	region: 'UT',
	country: 'US',
	instagram: 'https://www.instagram.com/islandtwigstudios',
	twitter: 'https://twitter.com/islandtwig',
	googleBusinessProfile: 'https://share.google/Fn5lp48PEuOkZi5MU',
	// iOS apps are hidden for now, not deleted. Set to true to bring back the
	// "Also Building" section on /design, the Smart App Banner on the homepage
	// and the app privacy policy on /privacy. The /poppy page, the
	// apple-app-site-association file and app-ads.txt are parked in
	// archive/app-files/ (not served); move them back into public/ too.
	showApps: false,
};

// Starting prices (raised Dec 2026). Change them here, once: /services shows
// the bare amounts on its package cards, and the homepage and Next Chapter
// Session show the "Starting at" versions. Every project is still quoted
// after the call.
export const priceAmounts = {
	logo: '$750',
	identity: '$1,800',
	elevate: '$300',
};

export const prices = {
	logo: `Starting at ${priceAmounts.logo}`,
	identity: `Starting at ${priceAmounts.identity}`,
	elevate: `Starting at ${priceAmounts.elevate}`,
};
