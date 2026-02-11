
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-[88px] flex items-center px-6 md:px-12 lg:px-16",
                mobileMenuOpen
                    ? "bg-background shadow-md"
                    : scrolled
                        ? "bg-background/95 backdrop-blur-sm shadow-md"
                        : "bg-transparent"
            )}
        >
            <div className="w-full max-w-[1200px] mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="relative">
                    <Image
                        src="/assets/logowithflower.png"
                        alt="Merchant's Tranquility Home"
                        width={100}
                        height={100}
                        className="h-40 w-40 object-contain object-left"
                        priority
                    />
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden md:flex gap-7" aria-label="Main Navigation">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.key}
                            href={link.href}
                            className={cn(
                                "group relative font-body text-[15px] font-medium tracking-wide transition-colors duration-300",
                                scrolled ? "text-text hover:text-accent" : "text-white hover:text-accent"
                            )}
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-accent"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-20 left-0 right-0 bg-background shadow-lg p-6 flex flex-col gap-6 md:hidden border-t border-secondary/20"
                    >
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.key}
                                href={link.href}
                                className="text-lg font-medium font-body text-text hover:text-accent"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
