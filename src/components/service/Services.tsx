"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const Services = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from("[data-services-head]", {
                    y: 24,
                    opacity: 0,
                    duration: 0.75,
                    stagger: 0.1,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 82%",
                        once: true,
                    },
                });

                gsap.set("[data-service-card]", { y: 36, opacity: 0 });
                ScrollTrigger.batch("[data-service-card]", {
                    start: "top 86%",
                    once: true,
                    onEnter: (batch) => {
                        gsap.to(batch, {
                            y: 0,
                            opacity: 1,
                            duration: 0.8,
                            stagger: 0.12,
                            ease: "power3.out",
                            clearProps: "transform",
                        });
                    },
                });
            });
        },
        { scope: sectionRef }
    );

    return (
        <section ref={sectionRef} className="bg-[#F5FAF6] px-4 py-10 sm:px-6 lg:px-8 mt-10">
            <div className="mx-auto max-w-[1500px] px-4 max-md:px-0">
                {/* Header */}
                <p data-services-head className="text-[18px] font-heading uppercase tracking-wide text-[#384B38] max-md:text-sm">
                    What We Do
                </p>
                <h2 data-services-head className="mt-2 text-4xl font-heading leading-tight tracking-tight text-black sm:text-5xl lg:text-[50px] max-md:text-[30px] max-md:leading-[1.15]">
                    Responsible forestry &amp; quality timber
                </h2>
                <p data-services-head className="mt-3 max-w-[690px] text-base leading-[22px] text-[#7a7a7a] font-sans">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Pellentesque euismod scelerisque facilisis. Nullam et porttitor
                    urna. Quisque placerat nulla vitae orci vehicula laoreet.
                </p>

                {/* Cards */}
                <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {services.map((service) => (
                        <article
                            key={service.number}
                            data-service-card
                            className="relative flex flex-col overflow-hidden rounded-xl bg-white px-8 pb-8 pt-8 max-md:px-5 max-md:pb-6 max-md:pt-6"
                        >
                            {/* Icon tab */}
                            <div className="absolute right-10 top-0 flex h-[100px] w-20 items-center justify-center rounded-b-md bg-[#384B38] max-md:right-5 max-md:h-[72px] max-md:w-16">
                                <Image
                                    src={service.icon}
                                    alt=""
                                    aria-hidden="true"
                                    width={56}
                                    height={48}
                                    className="h-12 w-14 object-contain max-md:h-10 max-md:w-12"
                                />
                            </div>

                            {/* Number + title */}
                            <span className="text-[50px] font-heading font-medium leading-none tracking-tight text-[#384B38] max-md:text-[40px]">
                                {service.number}
                            </span>
                            <h3 className="mt-3 text-[32px] font-heading leading-tight tracking-tighter text-black max-md:text-[26px]">
                                {service.title}
                            </h3>

                            <p className="mt-3 text-lg font-heading text-black max-md:text-base">
                                {service.subtitle}
                            </p>

                            {/* Image */}
                            <div className="relative mt-5 aspect-[402/227] w-full overflow-hidden rounded-lg">
                                <Image
                                    src={service.image}
                                    alt={service.imageAlt}
                                    fill
                                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                    className="object-cover"
                                />
                            </div>

                            <p className="mt-4 text-base font-sans leading-[22px] text-[#7a7a7a]">
                                {service.description}
                            </p>

                            <Link
                                href={service.href}
                                className="mt-6 flex h-[50px] font-heading items-center justify-center rounded-sm bg-[#384B38] text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#2c3c2c] max-md:h-12"
                            >
                                Discover More
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;