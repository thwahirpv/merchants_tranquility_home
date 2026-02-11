
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "./Button";
import { fadeUp, slowZoom } from "@/lib/animations";

export default function Hero() {
    return (
        <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-center">
            {/* Background Image with Zoom Effect */}
            <motion.div
                variants={slowZoom}
                initial="hidden"
                animate="visible"
                className="absolute inset-0 z-0"
            >
                <Image
                    src="/assets/heroImg.png" // Ensure this path matches the moved file
                    alt="Merchant's Tranquility Homestay"
                    fill
                    className="object-cover"
                    priority
                    quality={90}
                />
            </motion.div>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60 z-10" />

            {/* Content */}
            <div className="relative z-20 px-6  max-w-[1000px] mx-auto text-white flex flex-col items-center gap-4">
                <motion.h1
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    className="w-full max-w-[600px] md:max-w-[850px] lg:max-w-[900px] relative"
                >
                    <Image
                        src="/assets/logo_onlytext.png"
                        alt="Merchant's Tranquility Home - 2BHK Private Villa in Wayanad"
                        width={800}
                        height={100}
                        className="w-full h-auto drop-shadow-md"
                        priority
                    />
                </motion.h1>

                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.2 }}
                    className="font-body text-sm md:text-[20px] font-normal leading-[1.6] opacity-90 max-w-2xl text-balance"
                >
                    A Serene Homestay in the Heart of Wayanad
                </motion.p>

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.4 }}
                    className="mt-2"
                >
                    <Button onClick={() => window.open("https://wa.me/9196633 13928", "_blank")}>
                        Book Your Stay
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
