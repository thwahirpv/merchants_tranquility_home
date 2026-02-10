
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import { ATTRACTIONS } from "@/lib/constants";
import { fadeUp } from "@/lib/animations";

export default function Attractions() {
    return (
        <section id="attractions" className="py-12 md:py-16 lg:py-24 bg-background">
            <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
                <SectionHeading
                    title="Discover Wayanad"
                    subtitle="Top Attractions Near Merchant's Tranquility Home"
                />

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        spaceBetween={24}
                        slidesPerView={1}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        pagination={{ clickable: true, dynamicBullets: true }}
                        className="!pb-16"
                        style={{
                            "--swiper-pagination-bottom": "0px",
                            "--swiper-theme-color": "#2E4F29", // Primary color (approx)
                        }}
                    >
                        {ATTRACTIONS.map((attraction) => (
                            <SwiperSlide key={attraction.key}>
                                <div className="group relative h-[400px] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                                    {/* Image (Using hero as placeholder if specific one fails, but logic here assumes paths exist. 
                      Since they don't, I'll force hero image for now to prevent broken images) */}
                                    {/* Image */}
                                    <Image
                                        src={attraction.image}
                                        alt={attraction.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4">
                                        <h3 className="text-white font-heading text-[22px] font-semibold mb-1 transition-transform duration-300">
                                            {attraction.title}
                                        </h3>

                                        <div className=" text-white/90">
                                            <p className="text-accent font-medium text-[14px] mb-2 font-body">
                                                {attraction.distance} away
                                            </p>
                                            <p className="font-body text-[14px] mb-4 line-clamp-2">
                                                {attraction.description}
                                            </p>
                                            <Button
                                                variant="primary"
                                                className="w-full text-xs py-2 h-auto"
                                                onClick={() => window.open(attraction.mapLink, "_blank")}
                                            >
                                                Get Directions
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </motion.div>

                <div className="text-center mt-12">
                    <Button onClick={() => window.open("https://www.keralatourism.org/wayanad", "_blank")}>View All Attractions</Button>
                </div>
            </div>
        </section>
    );
}
