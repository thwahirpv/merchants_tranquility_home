
"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

export default function SectionHeading({ title, subtitle, className }) {
    return (
        <div className={cn("text-center mb-12", className)}>
            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-center justify-center gap-4 mb-4"
            >
                <span className="h-[1px] w-12 bg-accent/50" />
                <h2 className="font-heading text-[28px] md:text-[34px] lg:text-[42px] font-semibold leading-[1.2] text-primary">
                    {title}
                </h2>
                <span className="h-[1px] w-12 bg-accent/50" />
            </motion.div>

            {subtitle && (
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: 0.1 }}
                    className="font-body text-[18px] md:text-[20px] font-normal leading-[1.6] text-text/80 max-w-2xl mx-auto"
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    );
}
