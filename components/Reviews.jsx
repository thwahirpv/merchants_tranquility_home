
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Accordion from "./Accordion";
import { REVIEWS } from "@/lib/constants";
import { fadeUp } from "@/lib/animations";
import Button from "./Button";

export default function Reviews() {
    // Transform REVIEWS data for Accordion
    // Using review text start as "title" since prompt says "Question row: 18px font"
    // But for reviews, usually the "title" is the summary. 
    // I will use a truncated version of the text as the title for now, or add titles to constants.
    // In `constants.js`, REVIEWS only has `user`, `rating`, `text`.
    // I'll map `text` to `title` (truncated) and `text` to `content`.

    const reviewItems = REVIEWS.map(r => ({
        title: r.text.length > 50 ? r.text.substring(0, 50) + "..." : r.text, // Use text as title
        content: r.text,
        user: r.user,
        rating: r.rating
    }));

    return (
        <section id="reviews" className="relative py-12 md:py-16 lg:py-24 flex items-center justify-center">
            {/* Background Image (Parallax-like fixed or absolute) */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/heroImg.png" // Placeholder for Forest Image
                    alt="Forest Background"
                    fill
                    className="object-cover brightness-50"
                />
            </div>

            <div className="relative z-10 w-full max-w-[1000px] px-6">
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="bg-white/90 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl"
                >
                    <SectionHeading
                        title="Guest Reviews"
                        subtitle="What Our Guests Say"
                    />

                    <Accordion items={reviewItems} className="mb-8" />

                    <div className="text-center">
                        <Button
                            onClick={() => window.open("https://www.google.com/travel/search?q=Merchant%27s%20Tranquility%20home&g2lb=4965990%2C72248050%2C72248051%2C72471280%2C72560029%2C72573224%2C72647020%2C72686036%2C72803964%2C72882230%2C72958624%2C73059275%2C73064764%2C73249150%2C121522131%2C121529349&hl=en-IN&gl=in&cs=1&ssta=1&ts=CAEaKwopEicyJTB4M2JhNjczMDA1OTRiOGYzOToweDU5ZDU5ZWE5NDYwNGFlYzY&qs=CAEyE0Nnb0l4dDJTc0pUVjUtcFpFQUU4Ag&ap=ugEHcmV2aWV3cw&ictx=111", "_blank")}
                        >
                            View All Reviews
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
