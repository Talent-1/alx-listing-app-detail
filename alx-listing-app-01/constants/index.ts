// constants/index.ts

import { PropertyProps, ReviewProps, HostProps } from "@/interfaces";

// --- MOCK DATA HELPERS ---

// Mock Host Data (Reused for all properties for simplicity)
export const MOCK_HOST: HostProps = {
    name: "Alex Johnson",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    about: "I've been hosting properties for over 5 years and love sharing great destinations with guests. Always available for local tips!"
}

// Sample Reviews (Reused for all properties for simplicity)
export const SAMPLE_REVIEWS: ReviewProps[] = [
    { id: 1, name: "Alice G.", avatar: "https://randomuser.me/api/portraits/women/1.jpg", rating: 5.0, comment: "Absolutely stunning villa, perfectly clean and excellent service!", date: "2025-10-01" },
    { id: 2, name: "Ben S.", avatar: "https://randomuser.me/api/portraits/men/2.jpg", rating: 4.5, comment: "Great location and amenities. The pool view was incredible.", date: "2025-10-15" },
    { id: 3, name: "Clara R.", avatar: "https://randomuser.me/api/portraits/women/3.jpg", rating: 5.0, comment: "The host was incredibly responsive and the property was exactly as described. A perfect retreat!", date: "2025-11-20" },
];

// --- STATIC CONSTANTS ---

// Mock Filters for the Pill component
export const MOCK_FILTERS: string[] = [
    "Top Villa",
    "Self Checkin",
    "Free Parking",
    "Free WiFi",
    "Pool",
    "Mountain View",
    "Desert View",
    "Beachfront",
    "Lakeside",
    "Fireplace",
];

// Mock Image URL for Hero Section
export const HERO_BACKGROUND_IMAGE = "https://images.unsplash.com/photo-1570198032734-73c3336709f1?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";


// --- PROPERTY LISTINGS (Updated with all required fields) ---

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
    {
        id: 1,
        name: "Villa Ocean Breeze",
        address: {
            state: "Seminyak",
            city: "Bali",
            country: "Indonesia"
        },
        rating: 4.89,
        category: ["Luxury Villa", "Pool", "Free Parking", "Beach Access", "Free WiFi"],
        price: 3200,
        offers: { bed: "3", shower: "3", occupants: "4-6" },
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1600596542815-ffad4d3205aa?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1595526362354-94d75d78a879?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1544737156-f40c763b06db?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1588726880436-e7e601831818?q=80&w=2670&auto=format&fit=crop"],
        description: "This is a luxury, contemporary villa with breathtaking views of the ocean. Perfect for families or a group getaway seeking peace and high-end amenities in Seminyak.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: ""
    },
    {
        id: 2,
        name: "Mountain Escape Chalet",
        address: {
            state: "Aspen",
            city: "Colorado",
            country: "USA"
        },
        rating: 4.70,
        category: ["Mountain View", "Fireplace", "Self Checkin", "Ski Access"],
        price: 1800,
        offers: { bed: "4", shower: "2", occupants: "5-7" },
        image: "https://images.unsplash.com/photo-1584813589990-252c40c3132d?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1528775438815-fa825b440409?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1563853177651-7f9859f518e3?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1554992985-7973d4d7a8e2?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1549487737-147814407b48?q=80&w=2670&auto=format&fit=crop"],
        description: "A cozy and rustic chalet nestled in the Colorado Rockies. Enjoy unparalleled mountain views and easy access to Aspen's best ski slopes.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "30"
    },
    {
        id: 3,
        name: "Cozy Desert Retreat",
        address: {
            state: "Palm Springs",
            city: "California",
            country: "USA"
        },
        rating: 4.92,
        category: ["Desert View", "Pet Friendly", "Self Checkin", "Hot Tub"],
        price: 1500,
        offers: { bed: "2", shower: "1", occupants: "2-3" },
        image: "https://images.unsplash.com/photo-1547372439-e93297a70a80?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1558913926-2917718e24ef?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1554995207-a18c98363720?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1615873968600-fa52c6f131a9?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1506721517173-95889658b1cc?q=80&w=2670&auto=format&fit=crop"],
        description: "Find tranquility in this beautifully designed desert home. The perfect spot to unwind, stargaze, and enjoy the Palm Springs sun.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: ""
    },
    {
        id: 4,
        name: "City Lights Penthouse",
        address: {
            state: "New York",
            city: "New York",
            country: "USA"
        },
        rating: 4.85,
        category: ["City View", "Free WiFi", "24h Checkin", "Central Location"],
        price: 4500,
        offers: { bed: "2", shower: "2", occupants: "2-4" },
        image: "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1570129477751-2485c2c95408?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop"],
        description: "Experience the pulse of Manhattan from this stunning high-rise penthouse. Panoramic views and modern luxury await in the heart of the city.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "15"
    },
    {
        id: 5,
        name: "Riverside Cabin",
        address: {
            state: "Queenstown",
            city: "Otago",
            country: "New Zealand"
        },
        rating: 4.77,
        category: ["Riverside", "Private Dock", "Free Kayaks", "Hiking Trails"],
        price: 2800,
        offers: { bed: "3", shower: "2", occupants: "4-6" },
        image: "https://images.unsplash.com/photo-1505506874188-eb82845c48b2?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop"],
        description: "Secluded cabin perfect for nature lovers. Enjoy fishing, kayaking, and hiking right from your doorstep in the beautiful Queenstown region.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "20"
    },
    {
        id: 6,
        name: "Modern Beachfront Villa",
        address: {
            state: "Sidemen",
            city: "Bali",
            country: "Indonesia"
        },
        rating: 4.95,
        category: ["Beachfront", "Private Pool", "Chef Service", "Spa"],
        price: 5000,
        offers: { bed: "5", shower: "4", occupants: "8-10" },
        image: "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1507146522033-91129ac25056?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1588726880436-e7e601831818?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1627993081047-920147926b47?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1563853177651-7f9859f518e3?q=80&w=2670&auto=format&fit=crop"],
        description: "An architectural masterpiece right on the sand. Featuring a massive infinity pool and included chef service for the ultimate luxury escape.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: ""
    },
    {
        id: 7,
        name: "Lakeside Chalet",
        address: {
            state: "Banff",
            city: "Alberta",
            country: "Canada"
        },
        rating: 4.65,
        category: ["Lakeside", "Mountain View", "Hiking Trails", "Kayak Rental"],
        price: 2300,
        offers: { bed: "3", shower: "3", occupants: "4-5" },
        image: "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1549487737-147814407b48?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1570129477751-2485c2c95408?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop"],
        description: "A serene hideaway by Lake Louise. Ideal for those who love the outdoors, offering stunning views and immediate access to Banff National Park.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "10"
    },
    {
        id: 8,
        name: "Tropical Garden Villa",
        address: {
            state: "Koh Samui",
            city: "Surat Thani",
            country: "Thailand"
        },
        rating: 4.80,
        category: ["Garden", "Free Parking", "Self Checkin", "Hammocks"],
        price: 2750,
        offers: { bed: "3", shower: "3", occupants: "5-6" },
        image: "https://images.unsplash.com/photo-1563853177651-7f9859f518e3?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop"],
        description: "A private oasis surrounded by lush tropical gardens. Perfect for relaxation and exploring the natural beauty of Koh Samui.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "25"
    },
    {
        id: 9,
        name: "Urban Loft",
        address: {
            state: "Berlin",
            city: "Berlin",
            country: "Germany"
        },
        rating: 4.60,
        category: ["City Center", "Free WiFi", "24h Checkin", "Work Space"],
        price: 2000,
        offers: { bed: "2", shower: "1", occupants: "2-3" },
        image: "https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1549487737-147814407b48?q=80&w=2670&auto=format&fit=crop"],
        description: "Chic and modern loft apartment in Berlin's dynamic city center. Ideal for business travelers or couples wanting quick access to nightlife.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: ""
    },
    {
        id: 10,
        name: "Secluded Forest Cabin",
        address: {
            state: "Whistler",
            city: "British Columbia",
            country: "Canada"
        },
        rating: 4.72,
        category: ["Secluded", "Hot Tub", "Self Checkin", "Nature Walks"],
        price: 2600,
        offers: { bed: "4", shower: "2", occupants: "5-7" },
        image: "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop"],
        description: "Unplug and relax in this tranquil cabin deep in the Whistler forests. Features a private hot tub under the stars.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "40"
    },
    {
        id: 11,
        name: "Cliffside Villa",
        address: {
            state: "Amalfi",
            city: "Salerno",
            country: "Italy"
        },
        rating: 4.93,
        category: ["Cliffside", "Infinity Pool", "Sea View", "Private Terrace"],
        price: 6000,
        offers: { bed: "4", shower: "4", occupants: "6-8" },
        image: "https://images.unsplash.com/photo-1507146522033-91129ac25056?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop"],
        description: "Breathtaking views from the Amalfi Coast. This villa offers sheer luxury, an infinity pool seemingly suspended over the sea, and unparalleled elegance.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "50"
    },
    {
        id: 12,
        name: "Coastal Escape Villa",
        address: {
            state: "Noosa",
            city: "Queensland",
            country: "Australia"
        },
        rating: 4.83,
        category: ["Beachfront", "Pet Friendly", "Free Parking", "BBQ Area"],
        price: 3400,
        offers: { bed: "3", shower: "3", occupants: "4-6" },
        image: "https://images.unsplash.com/photo-1558913926-2917718e24ef?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1549487737-147814407b48?q=80&w=2670&auto=format&fit=crop"],
        description: "A bright, modern home just steps from Noosa's famous beaches. Ideal for families, including your furry friends.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: ""
    },
    {
        id: 13,
        name: "Historical Villa",
        address: {
            state: "Florence",
            city: "Tuscany",
            country: "Italy"
        },
        rating: 4.67,
        category: ["Historical", "Free Breakfast", "Self Checkin", "Vineyard"],
        price: 2700,
        offers: { bed: "2", shower: "2", occupants: "2-4" },
        image: "https://images.unsplash.com/photo-1549487737-147814407b48?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop"],
        description: "A stunning 16th-century villa offering a taste of Tuscan history. Surrounded by rolling hills and vineyards, just outside Florence.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "35"
    },
    {
        id: 14,
        name: "Downtown Apartment",
        address: {
            state: "Tokyo",
            city: "Tokyo",
            country: "Japan"
        },
        rating: 4.81,
        category: ["City Center", "Free WiFi", "Public Transport", "Compact"],
        price: 2200,
        offers: { bed: "1", shower: "1", occupants: "2" },
        image: "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop"],
        description: "A sleek, minimalist apartment in the vibrant heart of Tokyo. Perfect for solo travelers or couples wanting an authentic urban experience.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: ""
    },
    {
        id: 15,
        name: "Luxury Safari Lodge",
        address: {
            state: "Serengeti",
            city: "Mara",
            country: "Tanzania"
        },
        rating: 4.97,
        category: ["Safari", "Guided Tours", "Free Breakfast", "Game Drives"],
        price: 4500,
        offers: { bed: "4", shower: "4", occupants: "6-8" },
        image: "https://images.unsplash.com/photo-1558913926-2917718e24ef?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1549487737-147814407b48?q=80&w=2670&auto=format&fit=crop"],
        description: "An exclusive lodge in the heart of the Serengeti. Enjoy daily game drives and five-star service in this unforgettable safari experience.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "20"
    },
    {
        id: 16,
        name: "Countryside Cottage",
        address: {
            state: "Cotswolds",
            city: "Gloucestershire",
            country: "UK"
        },
        rating: 4.58,
        category: ["Countryside", "Fireplace", "Self Checkin", "Gardens"],
        price: 1800,
        offers: { bed: "2", shower: "1", occupants: "2-4" },
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop"],
        description: "A charming, traditional stone cottage nestled in the picturesque English Cotswolds. Perfect for a cozy, relaxing retreat.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "25"
    },
    {
        id: 17,
        name: "Riverfront Mansion",
        address: {
            state: "Paris",
            city: "Île-de-France",
            country: "France"
        },
        rating: 4.86,
        category: ["Riverfront", "Private Garden", "Self Checkin", "City View"],
        price: 5000,
        offers: { bed: "4", shower: "3", occupants: "6-8" },
        image: "https://images.unsplash.com/photo-1600596542815-ffad4d3205aa?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop"],
        description: "A majestic mansion situated on the banks of the Seine in Paris. Offers a blend of classical Parisian elegance and modern convenience.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "30"
    },
    {
        id: 18,
        name: "Ski Chalet",
        address: {
            state: "Zermatt",
            city: "Valais",
            country: "Switzerland"
        },
        rating: 4.75,
        category: ["Mountain View", "Ski Access", "Fireplace", "Hot Tub"],
        price: 3900,
        offers: { bed: "3", shower: "3", occupants: "4-5" },
        image: "https://images.unsplash.com/photo-1584813589990-252c40c3132d?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop"],
        description: "A cozy Zermatt chalet with direct access to world-class ski trails. Perfect for winter sports enthusiasts.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: ""
    },
    {
        id: 19,
        name: "Island Paradise Villa",
        address: {
            state: "Mahe",
            city: "Victoria",
            country: "Seychelles"
        },
        rating: 4.98,
        category: ["Beachfront", "Private Pool", "Chef Service", "Spa"],
        price: 6500,
        offers: { bed: "5", shower: "5", occupants: "8-10" },
        image: "https://images.unsplash.com/photo-1595526362354-94d75d78a879?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop"],
        description: "The ultimate luxury escape in the Seychelles. Private white sand beach, butler service, and an unforgettable view.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: "60"
    },
    {
        id: 20,
        name: "Clifftop Retreat",
        address: {
            state: "Cape Town",
            city: "Western Cape",
            country: "South Africa"
        },
        rating: 4.78,
        category: ["Ocean View", "Private Pool", "Self Checkin", "Hiking"],
        price: 4100,
        offers: { bed: "3", shower: "3", occupants: "4-5" },
        image: "https://images.unsplash.com/photo-1563853177651-7f9859f518e3?q=80&w=2670&auto=format&fit=crop",
        images: ["https://images.unsplash.com/photo-1574362848130-cf47d79b9a67?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1571576403061-002f23f114c0?q=80&w=2670&auto=format&fit=crop", "https://images.unsplash.com/photo-1582268611958-ab529623d38c?q=80&w=2670&auto=format&fit=crop"],
        description: "Perched dramatically on a Cape Town cliff, this retreat offers spectacular panoramic views of the Atlantic Ocean and Table Mountain.",
        host: MOCK_HOST,
        reviews: SAMPLE_REVIEWS,
        discount: ""
    }
];