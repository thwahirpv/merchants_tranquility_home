
export const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
    },
};

export const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
    },
};

export const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

export const slowZoom = {
    hidden: { scale: 1 },
    visible: {
        scale: 1.05,
        transition: { duration: 20, ease: "linear", repeat: Infinity, repeatType: "mirror" }
    },
};

export const floatingAnimation = {
    animate: {
        y: [0, -8, 0],
        transition: {
            duration: 2.5,
            ease: "easeInOut",
            repeat: Infinity,
        },
    },
};

export const slideInLeft = {
    hidden: { x: -100, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
    },
};
