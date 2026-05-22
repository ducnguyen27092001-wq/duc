"use client";

import { useState, useEffect } from "react";
import styles from "./Slider.module.css";

const banners = [
  {
    id: 1,
    title: "SALE LỚN CUỐI NĂM",
    desc: "Giảm giá lên đến 50%",
    button: "Mua ngay",
    link: "/promotion",
    image:"/images.jpg"
  },
  {
    id: 2,
    title: "QUẠT CHÍNH HÃNG",
    desc: "Hàng nhập khẩu 100%",
    button: "Xem thêm",
    link: "/products",
    image: "/quat-tich-dien-sunhouse-shd7228-g5Ic7I.png"
  },
  {
    id: 3,
    title: "FREE SHIP",
    desc: "Cho đơn hàng từ 500k",
    button: "Mua sắm ngay",
    link: "/products",
    image: "/download.jpg"
  },
];

export default function Slider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + banners.length) % banners.length);
  };

  return (
    <div className={styles.sliderContainer}>
      <div className={styles.slider}>
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`${styles.slide} ${index === currentIndex ? styles.active : ""}`}
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${banner.image})`
            }}
          >
            <div className={styles.content}>
              <h2>{banner.title}</h2>
              <p>{banner.desc}</p>
              <a href={banner.link} className={styles.button}>
                {banner.button} →
              </a>
            </div>
          </div>
        ))}
      </div>

      <button className={`${styles.arrow} ${styles.prev}`} onClick={prevSlide}>
        ❮
      </button>
      <button className={`${styles.arrow} ${styles.next}`} onClick={nextSlide}>
        ❯
      </button>

      <div className={styles.dots}>
        {banners.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ""}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}