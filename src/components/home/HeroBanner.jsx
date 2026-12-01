
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/pagination";

const slides = [
    {
        id: 1,
        eyebrow: "DISCOVER THE SPORA COLLECTION",
        title: "Everything You Love. One Destination.",
        description:
            "Discover thoughtfully selected products that bring style, comfort and convenience to your everyday life.",
        buttonText: "EXPLORE NOW",
        image: "/images/Electronic.webp",
        alt: "SPORA product collection",
    },
    {
        id: 2,
        eyebrow: "FASHION & LIFESTYLE",
        title: "Style That Speaks For You.",
        description:
            "Discover modern styles and everyday essentials that express your individuality.",
        buttonText: "EXPLORE FASHION",
        image: "/images/Fasion.webp",
        alt: "Fashion collection",
    },
    {
        id: 3,
        eyebrow: "HOME & LIVING",
        title: "Make Your Everyday Feel Better.",
        description:
            "Thoughtfully designed essentials that bring comfort and character into your space.",
        buttonText: "EXPLORE HOME",
        image: "/images/Furniture.webp",
        alt: "Home and living collection",
    },
];

function HeroBanner() {
    const swiperRef = useRef(null);

    return (
        <section className="bg-[#f5f5f5] px-4 py-6 sm:px-6 md:py-8 lg:px-12">
            <div className="relative mx-auto max-w-[1440px]">

                <Swiper
                    modules={[Pagination, Autoplay]}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    loop
                    slidesPerView={1}
                    className="spora-hero-swiper overflow-hidden rounded-xl bg-white shadow-[0_8px_35px_rgba(0,0,0,0.06)] [&_.swiper-pagination]:!bottom-6 [&_.swiper-pagination]:!left-7 [&_.swiper-pagination]:!right-auto [&_.swiper-pagination]:!w-auto [&_.swiper-pagination-bullet]:!bg-neutral-400 [&_.swiper-pagination-bullet-active]:!bg-neutral-950 sm:[&_.swiper-pagination]:!left-12 md:[&_.swiper-pagination]:!left-14"
                >
                    {slides.map((slide) => (
                        <SwiperSlide key={slide.id}>
                            <div className="grid min-h-[580px] grid-cols-1 bg-white md:min-h-[520px] md:grid-cols-2">

                                {/* Text Content */}
                                <div className="flex flex-col items-start justify-center px-7 pb-16 pt-12 sm:px-12 md:px-10 md:pb-16 lg:px-16 xl:px-20">

                                    <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-500 sm:text-[11px]">
                                        {slide.eyebrow}
                                    </p>

                                    <h1 className="max-w-xl text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-950 sm:text-5xl lg:text-[54px]">
                                        {slide.title}
                                    </h1>

                                    <p className="mt-5 max-w-md text-sm leading-7 text-neutral-600 sm:mt-6 sm:text-base">
                                        {slide.description}
                                    </p>

                                    <Link
                                        to="/products"
                                        className="group mt-7 inline-flex items-center gap-3 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-neutral-950 transition-colors duration-300 hover:text-neutral-500 sm:mt-8 sm:text-[13px]"
                                    >
                                        <span className="relative">
                                            {slide.buttonText}
                                            <span className="absolute -bottom-1 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
                                        </span>

                                        <FiArrowRight
                                            size={17}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </Link>
                                </div>

                                {/* Banner Image */}
                                <div className="h-[260px] w-full overflow-hidden sm:h-[360px] md:h-[520px]">
                                    <img
                                        src={slide.image}
                                        alt={slide.alt}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom Navigation */}
                <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2 sm:bottom-6 sm:right-8 md:bottom-7 md:right-10">
                    <button
                        type="button"
                        onClick={() => swiperRef.current?.slidePrev()}
                        aria-label="Previous slide"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-all duration-300 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white sm:h-10 sm:w-10"
                    >
                        <FiArrowLeft size={17} />
                    </button>

                    <button
                        type="button"
                        onClick={() => swiperRef.current?.slideNext()}
                        aria-label="Next slide"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-all duration-300 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white sm:h-10 sm:w-10"
                    >
                        <FiArrowRight size={17} />
                    </button>
                </div>

            </div>
        </section>
    );
}

export default HeroBanner;
