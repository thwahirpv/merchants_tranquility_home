
export const NAV_LINKS = [
    { href: "/", key: "home", label: "Home" },
    { href: "#amenities", key: "amenities", label: "Amenities" },
    { href: "#gallery", key: "gallery", label: "Gallery" },
    { href: "#attractions", key: "attractions", label: "Attractions" },
    { href: "#reviews", key: "reviews", label: "Reviews" },
    { href: "#contact", key: "contact", label: "Contact" },
];

export const AMENITIES = [
    {
        title: "Free WiFi",
        description: "Stay connected even in the heart of nature.",
        icon: "Wifi",
    },
    {
        title: "Cozy Bedrooms",
        description: "2 bedroom with attached bathroom ensuring ultimate relaxation.",
        icon: "BedDouble",
    },
    {
        title: "Fully Equipped Kitchen",
        description: "Prepare homemade meals away from home.",
        icon: "ChefHat",
    },
    {
        title: "Spacious Living Area",
        description: "Perfect for family bonding and indoor activities.",
        icon: "Armchair",
    },
    {
        title: "Smart TV",
        description: "Entertainment at your fingertips with a Smart TV.",
        icon: "Tv",
    },
    {
        title: "Barbecue Area",
        description: "Enjoy a delightful grill experience under the stars (on request).",
        icon: "Utensils",
    },
    {
        title: "Parking",
        description: "Free private parking available for guests.",
        icon: "Car",
    },
    {
        title: "CCTV",
        description: "24/7 security surveillance for your safety.",
        icon: "Cctv",
    },
];

export const ATTRACTIONS = [
    {
        key: "karlad",
        title: "Karlad Lake",
        image: "/assets/karlad_lake.webp",
        description: "Adventure hub with zip-lining and kayaking.",
        distance: "8.1 KM",
        mapLink: "https://maps.app.goo.gl/HMD9opQ24yBctw8U9",
    },
    {
        key: "tea",
        title: "Tea Plantation",
        image: "/assets/tea_plantation.jpg", // Using placeholder
        description: "Lush green tea gardens perfect for photography.",
        distance: "11 KM",
        mapLink: "https://maps.app.goo.gl/rDUvnnih1RgpiFpq5",
    },
    {
        key: "banasura",
        title: "Banasura Sagar Dam",
        image: "/assets/banasura_sagar_dam.jpg",
        description: "Largest earth dam in India offering boating.",
        distance: "13 KM",
        mapLink: "https://maps.app.goo.gl/LMdcsXXULa5Gdk8G9",
    },
    {
        key: "enooru",
        title: "En Ooru",
        image: "/assets/en_oor.jpg", // Using placeholder
        description: "Tribal heritage village showcasing culture.",
        distance: "16.8 KM",
        mapLink: "https://maps.app.goo.gl/Qwq1aV45BpqZvUD28",
    },
    {
        key: "lakkidi",
        title: "Lakkidi View Point",
        image: "/assets/lakkidi_viewpoint.jpg", // Using placeholder
        description: "Gateway to Wayanad with stunning valley views.",
        distance: "17.5 KM",
        mapLink: "https://maps.app.goo.gl/ze1b26zE9jzRNNHJ9",
    },
];

export const FAQS = [
    {
        question: "How can I book a stay at Merchant's Tranquility Home?",
        answer: "You can book directly by calling us or via WhatsApp at +91 96633 13928. We also accept bookings through email.",
    },
    {
        question: "Is food available?",
        answer: "No, we do not provide food services. However, guests are welcome to prepare their own meals in our fully equipped kitchen. You can also order from nearby restaurants.",
    },
    {
        question: "How far is the nearest restaurant?",
        answer: (
            <div className="flex flex-col gap-2">
                <p>Here are some popular nearby options:</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li>
                        <a
                            href="https://maps.app.goo.gl/ZZ6UpQ5VBFENxjiZ6"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent hover:underline font-medium"
                        >
                            Hunger Hub
                        </a>{" "}
                        - 1.5 KM
                    </li>
                    <li>
                        <a
                            href="https://maps.app.goo.gl/XFjr6RvwiBqEBLXe8"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent hover:underline font-medium"
                        >
                            Food way Restaurant
                        </a>{" "}
                        - 4.7 KM
                    </li>
                </ul>
            </div>
        ),
    },
    {
        question: "What are the check-in and check-out times?",
        answer: "Check-in is at 01:00 PM and check-out is at 11:00 AM. Early check-in or late check-out is subject to availability.",
    },
    {
        question: "How far is the nearest town?",
        answer: (
            <span>
                The nearest town,{" "}
                <a
                    href="https://maps.app.goo.gl/prSqUmPRFdFrZMKq9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline font-medium"
                >
                    6th Mile
                </a>
                , is conveniently located just 1.5 km away from the property.
            </span>
        ),
    },
];

export const REVIEWS = [
    {
        user: "Sourav Prem",
        rating: 5,
        text: "A good family stay! The property perfectly matched our group of 5. Functional kitchen, cozy hall, and beautiful location with pleasant seating spaces.",
    },
    {
        user: "Aisha Mukaram sait",
        rating: 5,
        text: "A very beautiful homestay in a peaceful, scenic place. Well maintained and managed with all amenities. Highly recommended when visiting Wayanad!",
    },
    {
        user: "Haamid Fuzail",
        rating: 5,
        text: "A beautiful villa with a lovely ambience, perfectly located away from the city’s hustle. Truly memorable stay. Highly recommended for a peaceful getaway.",
    },
    {
        user: "Bakthiar Ahmed",
        rating: 5,
        text: "Perfect place to relax with family! Very neat and tidy homely atmosphere. Delicious restaurants and picturesque view points are within short distance.",
    },
];

export const GALLERY_MEDIA = [
    // Images
    { type: "image", src: "/gallery/photo_6_2026-02-07_10-20-32.jpg", alt: "Merchant's Tranquility Home exterior view with lush greenery" },
    { type: "image", src: "/gallery/photo_52_2026-02-07_10-20-32.jpg", alt: "Spacious living area with comfortable seating" },
    { type: "image", src: "/gallery/photo_21_2026-02-07_10-20-32.jpg", alt: "Modern kitchen equipped with essential amenities" },

    // Videos
    { type: "video", src: "/gallery/IMG_0365.MOV", alt: "Video tour of the homestay surroundings" },
    { type: "video", src: "/gallery/IMG_0337.MOV", alt: "Walkthrough of the villa interior" },
    { type: "video", src: "/gallery/IMG_0359.MOV", alt: "Scenic view from the balcony" },

    // Images
    { type: "image", src: "/gallery/photo_7_2026-02-07_10-20-32.jpg", alt: "Cozy bedroom with large windows and natural light" },
    { type: "image", src: "/gallery/photo_45_2026-02-07_10-20-32.jpg", alt: "Dining area perfect for family meals" },
    { type: "image", src: "/gallery/photo_49_2026-02-07_10-20-32.jpg", alt: "Well-maintained bathroom with modern fixtures" },

    // Videos
    { type: "video", src: "/gallery/IMG_0340.MOV", alt: "Relaxing evening atmosphere at the homestay" },
    { type: "video", src: "/gallery/IMG_0381.MOV", alt: "Morning mist covering the Wayanad hills" },
    { type: "video", src: "/gallery/IMG_0382.MOV", alt: "Guests enjoying the outdoor sit-out area" },

    { type: "image", src: "/gallery/photo_25_2026-02-07_10-20-32.jpg", alt: "Beautiful flower garden in front of the villa" },
    { type: "image", src: "/gallery/photo_43_2026-02-07_10-20-32.jpg", alt: "Side view of the villa showcasing traditional architecture" },
    { type: "image", src: "/gallery/photo_40_2026-02-07_10-20-32.jpg", alt: "Pathway leading to the main entrance" },
    { type: "image", src: "/gallery/photo_34_2026-02-07_10-20-32.jpg", alt: "Closeup of interior decor details" },
    { type: "image", src: "/gallery/photo_12_2026-02-07_10-20-32.jpg", alt: "Wide angle shot of the living room" },
    { type: "image", src: "/gallery/photo_10_2026-02-07_10-20-32.jpg", alt: "Guest bedroom with comfortable double bed" },
];
