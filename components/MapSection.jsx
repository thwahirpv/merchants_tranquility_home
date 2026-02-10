
"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import { fadeUp } from "@/lib/animations";

export default function MapSection() {
    return (
        <section id="contact" className="py-12 md:py-16 lg:py-24 bg-secondary/5 relative overflow-hidden">
            {/* Decorative floral background or texture could go here */}

            <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
                <SectionHeading title="Find Us on the Map" />

                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 bg-white rounded-3xl p-6 md:p-10 shadow-lg">
                    {/* Left: Contact Info */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex-1 flex flex-col justify-center gap-6"
                    >
                        <h3 className="font-heading text-[28px] font-semibold text-primary">
                            Merchant&apos;s Tranquility Home
                        </h3>

                        <div className="flex items-center gap-1 text-accent font-semibold">
                            {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                            <span className="ml-2 font-body text-[16px] text-text">4.8</span>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-secondary shrink-0 mt-1" size={24} />
                                <p className="font-body text-[16px] text-text/80">
                                    Vythiri, Wayanad, Kerala 673575
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <Phone className="text-secondary shrink-0" size={24} />
                                <a href="tel:+919663313928" className="font-body text-[16px] text-text/80 hover:text-accent transition-colors">
                                    +91 96633 13928
                                </a>
                            </div>

                            <div className="flex items-center gap-4">
                                <Mail className="text-secondary shrink-0" size={24} />
                                <a href="mailto:merchantstranquilityhomes@hotmail.com" className="font-body text-[16px] text-text/80 hover:text-accent transition-colors">
                                    merchantstranquilityhomes@hotmail.com
                                </a>
                            </div>
                        </div>

                        <div className="mt-4">
                            <Button onClick={() => window.open("https://maps.app.goo.gl/KEpA7QwMjY64HvAP9", "_blank")}>
                                Get Directions
                            </Button>
                        </div>
                    </motion.div>

                    {/* Right: Map Iframe */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex-1 h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-inner bg-gray-100"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24269.09616432265!2d75.98703015781065!3d11.61868961216268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba67300594b8f39%3A0x59d59ea94604aec6!2sMerchant&#39;s%20Tranquility%20home!5e0!3m2!1sen!2sin!4v1770735200385!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full h-full"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
