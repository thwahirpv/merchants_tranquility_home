"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Play, Loader2, Minus, Plus } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import { fadeUp } from "@/lib/animations";
import { GALLERY_MEDIA } from "@/lib/constants";
import clsx from "clsx";

export default function Gallery() {
    const [filter, setFilter] = useState("all");
    const [visibleCount, setVisibleCount] = useState(6);
    const [selectedMediaIndex, setSelectedMediaIndex] = useState(null);

    const filteredMedia = GALLERY_MEDIA.filter(
        (item) => filter === "all" || item.type === filter
    );

    const visibleMedia = filteredMedia.slice(0, visibleCount);

    const handleLoadMore = () => {
        setVisibleCount((prev) => Math.min(prev + 6, filteredMedia.length));
    };

    const handleLoadLess = () => {
        setVisibleCount(6);
    };

    const openLightbox = (index) => {
        setSelectedMediaIndex(index);
    };

    const closeLightbox = () => {
        setSelectedMediaIndex(null);
    };

    const navigateLightbox = (direction) => {
        if (selectedMediaIndex === null) return;
        const newIndex =
            (selectedMediaIndex + direction + filteredMedia.length) % filteredMedia.length;
        setSelectedMediaIndex(newIndex);
    };

    return (
        <section id="gallery" className="py-12 md:py-16 lg:py-24 bg-secondary/5">
            <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16 text-center">
                <SectionHeading
                    title="Photo Gallery"
                    subtitle="Explore Merchant's Tranquility Home"
                />

                {/* Filter Tabs */}
                <div className="flex justify-center gap-4 mb-10">
                    {["all", "image", "video"].map((type) => (
                        <button
                            key={type}
                            aria-label={`Filter by ${type}`}
                            onClick={() => {
                                setFilter(type);
                                setVisibleCount(6); // Reset visible count on filter change
                            }}
                            className={clsx(
                                "px-6 py-2 rounded-full capitalize font-medium transition-all duration-300",
                                filter === type
                                    ? "bg-primary text-white shadow-md"
                                    : "bg-white text-text hover:bg-secondary/10"
                            )}
                        >
                            {type === "all" ? "All" : type + "s"}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {visibleMedia.map((item, index) => (
                        <figure
                            key={`${item.src}-${index}`}
                            className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer bg-gray-200"
                            onClick={() => openLightbox(index)}
                        >
                            {item.type === "video" ? (
                                <div className="relative w-full h-full">
                                    <video
                                        src={item.src}
                                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                                        muted
                                        loop
                                        playsInline
                                        preload="metadata"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <Play size={24} className="text-white fill-white ml-1" />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="relative w-full h-full">
                                    {/* Using standard img tag to debug visibility issues */}
                                    <img
                                        src={item.src}
                                        alt={item.alt}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white font-medium">
                                        View Image
                                    </div>
                                </div>
                            )}
                        </figure>
                    ))}
                </div>

                {/* Pagination Controls */}
                <div className="mt-12 flex justify-center gap-4">
                    {visibleCount < filteredMedia.length && (
                        <Button variant="outline" onClick={handleLoadMore} className="flex items-center">
                            <Plus size={18} />
                        </Button>
                    )}
                    {visibleCount > 6 && (
                        <Button variant="outline" onClick={handleLoadLess} className="flex items-center">
                            <Minus size={18} />
                        </Button>
                    )}
                </div>
            </div>

            {/* Lightbox Overlay */}
            <AnimatePresence>
                {selectedMediaIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
                        onClick={closeLightbox}
                    >
                        {/* Close Button */}
                        <button
                            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors z-50"
                            onClick={closeLightbox}
                        >
                            <X size={40} />
                        </button>

                        {/* Navigation Buttons */}
                        <button
                            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-2 text-white/60 hover:text-white transition-colors z-50 hover:bg-white/10 rounded-full"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigateLightbox(-1);
                            }}
                        >
                            <ChevronLeft size={48} />
                        </button>
                        <button
                            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-2 text-white/60 hover:text-white transition-colors z-50 hover:bg-white/10 rounded-full"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigateLightbox(1);
                            }}
                        >
                            <ChevronRight size={48} />
                        </button>

                        {/* Content */}
                        <motion.div
                            key={selectedMediaIndex}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className="relative w-full max-w-6xl aspect-video rounded-lg overflow-hidden flex items-center justify-center bg-black"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {filteredMedia[selectedMediaIndex]?.type === "video" ? (
                                <video
                                    src={filteredMedia[selectedMediaIndex].src}
                                    className="w-full h-full object-contain"
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                />
                            ) : (
                                <div className="relative w-full h-full">
                                    <Image
                                        src={filteredMedia[selectedMediaIndex]?.src || ""}
                                        alt={filteredMedia[selectedMediaIndex]?.alt || "Gallery Image"}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            )}
                        </motion.div>

                        {/* Counter */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 font-medium">
                            {selectedMediaIndex + 1} / {filteredMedia.length}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
