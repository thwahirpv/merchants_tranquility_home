
"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import SectionHeading from "./SectionHeading";
import { AMENITIES } from "@/lib/constants";
import * as LucideIcons from "lucide-react";

export default function Amenities() {
    return (
        <section id="amenities" className="py-12 md:py-16 lg:py-24 bg-background">
            <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
                <SectionHeading
                    title="Amenities"
                    subtitle="Modern Comforts in a Charming Retreat"
                />

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="flex flex-wrap justify-center gap-8"
                >
                    {AMENITIES.map((amenity, index) => {
                        const Icon = LucideIcons[amenity.icon] || LucideIcons.HelpCircle;

                        return (
                            <motion.div
                                key={index}
                                variants={fadeUp}
                                className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.34rem)] bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col items-center text-center gap-4 group border border-transparent hover:border-accent/20"
                            >
                                <div className="p-4 rounded-full bg-secondary/10 text-secondary group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                    <Icon size={32} strokeWidth={1.5} />
                                </div>

                                <h3 className="font-heading text-[20px] font-semibold text-primary">
                                    {amenity.title}
                                </h3>

                                <p className="font-body text-[14px] text-text/70 leading-[1.5]">
                                    {amenity.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
