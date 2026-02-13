// Location Data for SEO Landing Pages
// This file contains information for each city/location we serve

export interface LocationData {
    city: string;
    slug: string;
    postalCode: string;
    region: string;
    description: string;
    landmarks: string[];
    services: string[];
    testimonial?: {
        text: string;
        author: string;
        service: string;
    };
    mapUrl: string;
    latitude?: number;
    longitude?: number;
}

export const locations: LocationData[] = [
    {
        city: 'Alberton',
        slug: 'alberton',
        postalCode: '1448',
        region: 'Gauteng, South Africa',
        description:
            'Premier landscaping, instant lawn installation, and pool builds in Alberton. We provide Kikuyu grass installation, garden remodeling, and irrigation systems for homes and businesses.',
        landmarks: [
            'Meyersdal Estate',
            'Brackenhurst',
            'Newmarket Park',
            'Alberton City Shopping Centre',
        ],
        services: [
            'Instant Lawn Installation (Kikuyu, Evergreen, LM)',
            'Pool Builds & Renovations',
            'Landscaping & Garden Remodeling',
            'Irrigation & Boreholes',
            'Composite Decking',
            'Clearview Fencing',
            'Tree Felling',
            'JOJO Tanks',
        ],
        testimonial: {
            text: 'Thank you for the beautiful transformation! Our garden looks amazing with the new Kikuyu grass and pebble paths.',
            author: 'Nadia & Faizel',
            service: 'Garden Remodeling',
        },
        mapUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.366472651475!2d28.1066!3d-26.2583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95101234567890%3A0xabcdef1234567890!2s151%20Mc%20Bride%20St%2C%20Brackenhurst%2C%20Alberton%2C%201448%2C%20South%20Africa!5e0!3m2!1sen!2sza!4v1706654400000!5m2!1sen!2sza',
        latitude: -26.2667,
        longitude: 28.1167
    },
    {
        city: 'Meyersdal',
        slug: 'meyersdal',
        postalCode: '1448',
        region: 'Gauteng, South Africa',
        description:
            'Expert landscaping and pool renovations in Meyersdal Estate. From deck steel work to complete garden transformations, we deliver quality results in 2-5 days.',
        landmarks: [
            'Meyersdal Estate',
            'Meyersdal Eco Estate',
            'Meyersdal Nature Reserve',
        ],
        services: [
            'Pool Deck Construction',
            'Garden Remodeling',
            'Hedge Trimming',
            'Pebble Paths',
            'Dump Rock Features',
            'Kikuyu Grass Installation',
            'Plant Installation (Agaves, Aloes)',
        ],
        testimonial: {
            text: 'Deck steel work 90% done in just 2 days! Beautiful pool area, highly recommend SC Landscapers.',
            author: 'Meyersdal Resident',
            service: 'Pool Deck',
        },
        mapUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14376.0!2d28.05!3d-26.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMeyersdal!5e0!3m2!1sen!2sza!4v1234567890',
    },
    {
        city: 'Brackenhurst',
        slug: 'brackenhurst',
        postalCode: '1448',
        region: 'Gauteng, South Africa',
        description:
            'Serving Brackenhurst with professional landscaping services. Instant lawn installation, irrigation systems, and complete garden makeovers.',
        landmarks: [
            'Brackenhurst Shopping Centre',
            'Brackenhurst Primary School',
        ],
        services: [
            'Instant Lawn (Kikuyu, LM, Evergreen)',
            'Compost & Lawn Dressing',
            'Irrigation Systems',
            'Boreholes',
            'Tree Felling',
            'Garden Edging',
            'Flagstones',
        ],
        mapUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.366472651475!2d28.1066!3d-26.2583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95101234567890%3A0xabcdef1234567890!2s151%20Mc%20Bride%20St%2C%20Brackenhurst%2C%20Alberton%2C%201448%2C%20South%20Africa!5e0!3m2!1sen!2sza!4v1234567890',
    },
    {
        city: 'Johannesburg South',
        slug: 'johannesburg-south',
        postalCode: '2091',
        region: 'Gauteng, South Africa',
        description:
            'Professional landscaping services for Johannesburg South. We handle residential and commercial projects with expertise and efficiency.',
        landmarks: [
            'South Gate Mall',
            'Johannesburg South',
        ],
        services: [
            'Commercial Landscaping',
            'Residential Gardens',
            'Pool Builds',
            'Composite Decking',
            'Tennis Courts',
            'Multi-Purpose Sports Courts',
            'Water Purification Systems',
        ],
        mapUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14376.0!2d28.0!3d-26.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sJohannesburg!5e0!3m2!1sen!2sza!4v1234567890',
    },
];

// Helper function to get location by slug
export const getLocationBySlug = (slug: string): LocationData | undefined => {
    return locations.find((loc) => loc.slug === slug);
};

// Helper function to get all location slugs (for routing)
export const getLocationSlugs = (): string[] => {
    return locations.map((loc) => loc.slug);
};
