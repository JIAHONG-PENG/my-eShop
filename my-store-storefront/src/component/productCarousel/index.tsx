"use client";

import React, { FC, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import ProductCard from "../productCard";

import { ProductCarouselProps } from "./productCarousel.types";

import styles from "./productCarousel.module.scss";

const ProductCarousel: FC<ProductCarouselProps> = ({ product = [], title }) => {
    const { t } = useTranslation();

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className={styles.productContainer}>
            <div className={styles.title}>
                <p>{title && t(title)}</p>
                <div className={styles.seeAll}>See all {">>>"}</div>
            </div>
            <Swiper
                slidesPerView={"auto"}
                spaceBetween={5}
                loop={true}
                navigation={true}
                modules={[Navigation]}
                className={styles.mySwiper}
            >
                {product?.map((item) => {
                    return (
                        <SwiperSlide
                            key={item.id}
                            className={styles.productItem}
                        >
                            <ProductCard product={item} />
                        </SwiperSlide>
                    );
                })}
            </Swiper>
        </div>
    );
};

export default ProductCarousel;
