
"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary text-background pt-16 pb-8">
            <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
                    {/* Column 1: Brand */}
                    <div className="space-y-6">
                        {/* <h2 className="font-heading text-[28px] font-semibold text-accent">
                            Merchant&apos;s Tranquility Home
                        </h2> */}
                        <Link className="" href="/">
                            <Image
                                src="/assets/logowithflower.png"
                                alt="Merchant's Tranquility Home"
                                width={200}
                                height={200}
                                className="w-44 md:w-48 h-auto py-3"
                            />
                        </Link>

                        <p className="font-body text-[14px] opacity-80 leading-[1.5] max-w-sm">
                            Experience the serenity of Wayanad with modern comforts and warm hospitality. Your perfect getaway awaits.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" aria-label="Visit our Facebook page" className="p-2 bg-secondary/20 rounded-full hover:bg-accent transition-colors duration-300">
                                <Facebook size={20} />
                            </Link>
                            <Link href="#" aria-label="Visit our Instagram profile" className="p-2 bg-secondary/20 rounded-full hover:bg-accent transition-colors duration-300">
                                <Instagram size={20} />
                            </Link>
                            <Link href="#" aria-label="Visit our Twitter profile" className="p-2 bg-secondary/20 rounded-full hover:bg-accent transition-colors duration-300">
                                <Twitter size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="space-y-6">
                        <h3 className="font-heading text-[20px] font-semibold text-white">Quick Links</h3>
                        <ul className="space-y-3 font-body text-[14px] opacity-80 leading-[1.5]">
                            <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
                            <li><Link href="#amenities" className="hover:text-accent transition-colors">Amenities</Link></li>
                            <li><Link href="#gallery" className="hover:text-accent transition-colors">Gallery</Link></li>
                            <li><Link href="#attractions" className="hover:text-accent transition-colors">Attractions</Link></li>
                            <li><Link href="#reviews" className="hover:text-accent transition-colors">Guest Reviews</Link></li>
                            <li><Link href="#contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact */}
                    <div className="space-y-6">
                        <h3 className="font-heading text-[20px] font-semibold text-white">Contact Us</h3>
                        <div className="space-y-4 font-body text-[14px] opacity-80 leading-[1.5]">
                            <div className="flex items-start gap-3">
                                <MapPin size={20} className="text-secondary mt-1 shrink-0" />
                                <span>Vythiri, Wayanad, Kerala 673575</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone size={20} className="text-secondary shrink-0" />
                                <a href="tel:+919663313928" aria-label="Call us at +91 96633 13928" className="hover:text-accent transition-colors">
                                    +91 96633 13928
                                </a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail size={20} className="text-secondary shrink-0" />
                                <a href="mailto:merchantstranquilityhome@gmail.com" aria-label="Email us at merchantstranquilityhome@gmail.com" className="hover:text-accent transition-colors">
                                    merchantstranquilityhome@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-center items-center gap-4 text-[14px] opacity-60 font-body leading-[1.5]">
                    <p>&copy; {currentYear} Merchant&apos;s Tranquility Home. All rights reserved.</p>
                    {/* <div className="flex gap-6">
                        <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link>
                    </div> */}
                </div>
            </div>
        </footer>
    );
}
