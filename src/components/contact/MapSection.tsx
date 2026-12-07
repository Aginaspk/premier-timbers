"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const MapSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from(containerRef.current, {
                    y: 30,
                    opacity: 0,
                    duration: 0.85,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 86%",
                        once: true,
                    },
                });
            });
        },
        { scope: containerRef }
    );

    return (
        <div ref={containerRef} className="w-full h-[40vh] md:h-[60vh]">
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3928.383016399324!2d76.329281!3d10.067669!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080e9ca95b6df3%3A0x8d6039d580ba14b8!2sPremier%20Timber%20Industries!5e0!3m2!1sen!2sin!4v1794553159681!5m2!1sen!2sin" className="h-full w-full" style={{ border: 0 }} loading="lazy" ></iframe>
        </div>
    );
}

export default MapSection;