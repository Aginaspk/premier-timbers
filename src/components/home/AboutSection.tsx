"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

const stats = [
    { value: "60+", target: 60, decimals: 0, suffix: "+", label: "Years of Experience" },
    { value: "1.5M", target: 1.5, decimals: 1, suffix: "M", label: "Cubic Metres of Log" },
    { value: "1.2M", target: 1.2, decimals: 1, suffix: "M", label: "Made of wood" },
];

type AboutProp = {
    isPadding: boolean;
}
export default function AboutSection({ isPadding }: AboutProp) {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from("[data-about-left-img]", {
                    y: 30,
                    opacity: 0,
                    duration: 0.85,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: "[data-about-left-img]",
                        start: "top 85%",
                        once: true,
                    },
                });

                gsap.from("[data-about-stat]", {
                    y: 22,
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: "[data-about-stats]",
                        start: "top 88%",
                        once: true,
                    },
                });

                const statNumbers = gsap.utils.toArray<HTMLElement>("[data-stat-number]");
                statNumbers.forEach((el) => {
                    const target = Number(el.dataset.target ?? 0);
                    const decimals = Number(el.dataset.decimals ?? 0);
                    const suffix = el.dataset.suffix ?? "";
                    const counter = { val: 0 };

                    gsap.to(counter, {
                        val: target,
                        duration: 1.4,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: "[data-about-stats]",
                            start: "top 88%",
                            once: true,
                        },
                        onUpdate: () => {
                            el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
                        },
                    });
                });

                gsap.from("[data-about-right]", {
                    y: 26,
                    opacity: 0,
                    duration: 0.75,
                    stagger: 0.1,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: "[data-about-right-col]",
                        start: "top 82%",
                        once: true,
                    },
                });
            });
        },
        { scope: sectionRef }
    );

    return (
        <section ref={sectionRef} className={`bg-white px-5 pb-12  sm:px-8 md:px-12 lg:pb-16 ${isPadding ? "pt-5 md:pt-60" : " pt-12"}`}>
            <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-2 lg:gap-16">
                {/* LEFT */}
                <div className="flex flex-col justify-between gap-10 max-md:gap-6">
                    <div data-about-left-img className="relative aspect-[753/424] w-full overflow-hidden rounded-2xl">
                        <Image
                            src="/home/about1.jpg"
                            alt="Two workers in hard hats and safety vests in a timber warehouse"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover"
                            priority
                        />
                    </div>

                    <div data-about-stats className="grid grid-cols-3 gap-4 max-sm:gap-2">
                        {stats.map((stat) => (
                            <div key={stat.label} data-about-stat className="flex flex-col">
                                <span
                                    data-stat-number
                                    data-target={stat.target}
                                    data-decimals={stat.decimals}
                                    data-suffix={stat.suffix}
                                    className="text-5xl font-medium font-heading leading-none tracking-tighter text-[#384B38] sm:text-6xl xl:text-[88px] max-sm:text-[34px]"
                                >
                                    {stat.value}
                                </span>
                                <span className="mt-3 font-sans text-sm text-black sm:text-base max-sm:mt-2 max-sm:text-xs">
                                    {stat.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT */}
                <div data-about-right-col className="flex flex-col">
                    <p data-about-right className="text-lg uppercase font-heading tracking-wide text-[#384B38] max-md:text-sm">
                        About Us
                    </p>

                    <h2 data-about-right className="mt-3 text-4xl font-heading  leading-[1.05] tracking-tight text-black sm:text-5xl xl:text-[50px] max-sm:text-[30px] max-sm:leading-[1.15]">
                        Where Quality Timber Meets Six Decades of Craftsmanship
                    </h2>

                    <p data-about-right className="mt-4 max-w-[740px] font-sans text-base leading-[25px] text-[#7a7a7a] max-md:leading-6">
                        For 64 years, Premier Timbers has been a trusted name in the manufacture and export of timber, delivering the highest quality raw wood and services. From timber seasoning and treatment to sawing, planing, carpentry and joinery, we handle every stage with skill and care. Our reputation has spread far, and we have proudly served homes and businesses across the state.
                    </p>

                    <div data-about-right className="relative mt-4 aspect-[754/225] w-full overflow-hidden rounded-2xl max-md:aspect-[16/9]">
                        <Image
                            src="/home/about22.jpeg"
                            alt="Timber crane loading logs onto a truck in a forest"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover"
                        />
                    </div>

                    <div data-about-right className="mt-10 flex flex-wrap items-center gap-8 lg:mt-auto lg:pt-16 max-md:mt-6 max-md:gap-3">
                        <Link
                            href={"#"}
                            className="inline-flex items-center gap-3 rounded-md border border-white bg-[#384b38] px-8 py-4 text-sm font-medium font-heading text-white shadow-lg  max-md:justify-center max-md:whitespace-nowrap max-md:px-4 max-md:py-3 max-md:text-xs"
                        >
                            DISCOVER MORE
                        </Link>

                        <div className="flex items-center gap-4 max-md:gap-2">
                            <div className="h-14 w-14 bg-[#384b38] rounded-full flex justify-center items-center max-md:h-10 max-md:w-10 max-md:shrink-0"><PhoneCall className="h-6 w-6 text-white max-md:h-5 max-md:w-5" /></div>
                            <span className="text-lg max-md:text-sm">Call The Branch<br /><span className="text-xl text-[#384b38] max-md:text-[15px]">+917736736728</span></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}