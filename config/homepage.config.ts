/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["tool","review"],
    guides: ["marketing","guide","ad-strategies"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Marketing Tools & Growth Guides',
    heroFallbackDescription: 'Tool reviews and growth tactics for small marketing teams.',
    heroCtaText: 'Read More',

    featuredEyebrow: 'Growth',
    featuredTitle: 'What’s Working Now',

    destinationsEyebrow: 'Stack',
    destinationsTitle: 'Marketing Tool Reviews',
    destinationsSubtitle: 'The software behind good campaigns',

    guidesEyebrow: 'Playbook',
    guidesTitle: 'Marketing Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Marketing Articles',

    emptyStateTitle: 'Drafting The Campaign',
    emptyStateDescription: 'New marketing guides and tool reviews are loading.',

    newsletterTitle: 'Grow Without Guessing',
    newsletterDescription: 'Tool reviews and tactics for small teams',
  },
};
