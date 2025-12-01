// interfaces/index.ts

export interface PropertyAddress {
    state: string;
    city: string;
    country: string;
}

export interface PropertyOffers {
    bed: string;
    shower: string;
    occupants: string;
}

// 👈 NEW: Review Interface
export interface ReviewProps {
    id: number;
    name: string;
    avatar: string;
    rating: number; 
    comment: string;
    date: string;
}

// 👈 NEW: Host Interface
export interface HostProps {
    name: string;
    avatar: string;
    about: string;
}

// 👈 UPDATED: Property Interface
export interface PropertyProps {
    id: number; // 👈 ADDED
    name: string;
    address: PropertyAddress;
    rating: number;
    category: string[];
    price: number;
    offers: PropertyOffers;
    image: string; // Main image
    images: string[]; // 👈 ADDED (for the image grid)
    description: string; // 👈 ADDED (for the main description)
    host: HostProps; // 👈 ADDED (for the "About Host" tab)
    reviews: ReviewProps[]; // 👈 ADDED (for the ReviewSection)
    discount: string;
}