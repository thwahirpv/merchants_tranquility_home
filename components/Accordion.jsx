
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Accordion({ items, className }) {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className={cn("flex flex-col gap-4", className)}>
            {items.map((item, index) => (
                <div
                    key={index}
                    className="border-b border-gray-200 last:border-none pb-4"
                >
                    <button
                        onClick={() => toggle(index)}
                        className="flex items-center justify-between w-full text-left focus:outline-none group py-2"
                    >
                        <span className="font-heading text-[18px] font-medium text-primary group-hover:text-accent transition-colors duration-300">
                            {item.question || item.title} {/* Support both question (FAQ) and title (Reviews) */}
                        </span>
                        <span className="p-2 rounded-full cursor-pointer bg-secondary/10 text-secondary group-hover:bg-accent group-hover:text-white transition-all duration-300">
                            <motion.div
                                animate={{ rotate: openIndex === index ? 45 : 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Plus size={20} />
                            </motion.div>
                        </span>
                    </button>

                    <AnimatePresence>
                        {openIndex === index && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                                className="overflow-hidden"
                            >
                                <div className="font-body text-[16px] text-text/80 leading-[1.7] py-2">
                                    {item.answer || item.content || item.text}
                                </div>
                                {/* Render rating if available (for Reviews) */}
                                {item.rating && (
                                    <div className="flex gap-1 mt-2 mb-2 text-accent">
                                        {[...Array(item.rating)].map((_, i) => (
                                            <span key={i}>★</span>
                                        ))}
                                    </div>
                                )}
                                {item.user && (
                                    <p className="font-body text-[14px] font-semibold text-primary mt-1">
                                        - {item.user}
                                    </p>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}
