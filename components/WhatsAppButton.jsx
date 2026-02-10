
"use client";

import { motion } from "framer-motion";
import { floatingAnimation } from "@/lib/animations";
import Image from "next/image";

export default function WhatsAppButton() {
    return (
        <motion.a
            href="https://wa.me/9196633 13928"
            target="_blank"
            rel="noopener noreferrer"
            variants={floatingAnimation}
            animate="animate"
            className="fixed bottom-6 right-6 z-50 w-[60px] h-[60px] rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
            aria-label="Chat on WhatsApp"
        >
            <Image
                src="/assets/whatsapp_logo.png"
                alt="WhatsApp"
                width={60}
                height={60}
                className="object-contain"
                priority
            />
        </motion.a>
    );
}
