
"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Accordion from "./Accordion";
import { FAQS } from "@/lib/constants";
import { fadeUp } from "@/lib/animations";

export default function FAQ() {
    return (
        <section id="faq" className="py-12 md:py-16 lg:py-24 bg-background">
            <div className="max-w-[800px] mx-auto px-6 md:px-12 lg:px-16">
                <SectionHeading
                    title="Frequently Asked Questions"
                    subtitle="Everything you need to know about your stay"
                />

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-6 md:p-8 shadow-sm"
                >
                    <Accordion items={FAQS} />
                </motion.div>
            </div>
        </section>
    );
}
