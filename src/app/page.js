"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import Slider from "./components/slider/Slider";

export default function Home() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: "1", name: "Quạt Đứng Công Nghiệp Vinawind", priceDisplay: "1.200.000đ", rating: 5, sold: 120, image: "/download.jpg" },
    { id: "2", name: "Quạt Treo Tường Senko TR1628", priceDisplay: "450.000đ", rating: 4, sold: 85, image: "/download (1).jpg" },
    { id: "3", name: "Quạt Bàn Mitsubishi D16-GV", priceDisplay: "890.000đ", rating: 5, sold: 210, image: "/QUAT_0001s_0000_B301.jpg" },
    { id: "4", name: "Quạt Trần Panasonic 4 Cánh", priceDisplay: "2.350.000đ", rating: 5, sold: 45, image: "/download (4).jpg" },
    { id: "5", name: "Quạt Hơi Nước Kangaroo KG50F62", priceDisplay: "3.200.000đ", rating: 4, sold: 30, image: "/images (1).jpg" },
    { id: "6", name: "Quạt Hộp Asia F16001", priceDisplay: "380.000đ", rating: 4, sold: 156, image: "/download (6).jpg" },
    { id: "7", name: "Quạt Tích Điện Sunhouse SHD7223", priceDisplay: "1.050.000đ", rating: 5, sold: 92, image: "/quat-tich-dien-sunhouse-shd7228-g5Ic7I.png" },
    { id: "8", name: "Quạt Tháp Tiross TS9181", priceDisplay: "1.850.000đ", rating: 4, sold: 25, image: "/images.jpg" },
    { id: "9", name: "Quạt Thông Gió âm trần Tico", priceDisplay: "290.000đ", rating: 4, sold: 310, image: "/download (2).jpg" },
    { id: "10", name: "Quạt Sàn Chân Quỳ Hatari", priceDisplay: "950.000đ", rating: 5, sold: 67, image: "/screenshot_1714706085.png" }
  ];

  const renderStars = (rating) => "⭐".repeat(rating);

  return (
    <div className={styles.container}>
      <Slider />
      <main className={styles.main}>
        <div className={styles.productGrid}>
          {products.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.imageWrapper}>
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  width={300}   
                  height={300}  
                  className={styles.productImg}
                />
              </div>
              <div className={styles.productInfo}>
                <Link href={`/product/${product.id}`} className={styles.productName}>
                  <h5>{product.name}</h5>
                </Link>
                <div className={styles.productRating}>
                  <span>{renderStars(product.rating)}</span>
                  <span> | Đã bán {product.sold}</span>
                </div>
                <div className={styles.productPrice}>
                  <strong className={styles.price}>{product.priceDisplay}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}