
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Button({
    children,
    onClick,
    className,
    variant = "primary",
    ...props
}) {
    return (
        <motion.button
            whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "px-6 py-2 md:px-8 md:py-3 rounded-full font-body cursor-pointer text-sm md:text-[15px] font-medium tracking-wide transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2",
                variant === "primary" && "bg-accent text-white focus:ring-accent",
                variant === "outline" && "border-2 border-accent text-accent hover:bg-accent hover:text-white",
                className
            )}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    );
}
