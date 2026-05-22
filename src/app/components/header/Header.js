"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        {/* Logo */}
        <div className={styles.logo}>
  <Link href="/">
    <h1 style={{ margin: 0, color: '#ff6b6b' }}>🪭 Fan Shop</h1>
  </Link>
</div>

        {/* Thanh tìm kiếm */}
       {/* Thanh tìm kiếm */}
<div className={styles.searchBar}>
  <input type="text" placeholder="Tìm kiếm sản phẩm..." />
  <button>🔍 Tìm</button>  {/* Thêm chữ Tìm hoặc giữ icon 🔍 */}
</div>

        {/* Giỏ hàng & Tài khoản */}
        <div className={styles.headerActions}>
          <Link href="/cart" className={styles.cartIcon}>
            🛒
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </Link>
          <Link href="/account" className={styles.accountIcon}>
            👤
          </Link>
          <button
            className={styles.menuToggle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Menu Navigation */}
      <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}>
        <ul>
          <li><Link href="/">🏠 Trang chủ</Link></li>
          <li><Link href="/products">📦 Sản phẩm</Link></li>
          <li><Link href="/trending">🔥 Thịnh hành</Link></li>
          <li><Link href="/promotion">🎉 Khuyến mãi</Link></li>
          <li><Link href="/about">📖 Giới thiệu</Link></li>
          <li><Link href="/contact">📞 Liên hệ</Link></li>
          <li><Link href="/blog">📝 Blog</Link></li>
        </ul>
      </nav>

      {/* Mobile Menu (hiện khi click vào nút ☰) */}
      {isMenuOpen && (
        <div className={styles.mobileMenu}>
          <ul>
            <li><Link href="/" onClick={() => setIsMenuOpen(false)}>🏠 Trang chủ</Link></li>
            <li><Link href="/products" onClick={() => setIsMenuOpen(false)}>📦 Sản phẩm</Link></li>
            <li><Link href="/trending" onClick={() => setIsMenuOpen(false)}>🔥 Thịnh hành</Link></li>
            <li><Link href="/promotion" onClick={() => setIsMenuOpen(false)}>🎉 Khuyến mãi</Link></li>
            <li><Link href="/about" onClick={() => setIsMenuOpen(false)}>📖 Giới thiệu</Link></li>
            <li><Link href="/contact" onClick={() => setIsMenuOpen(false)}>📞 Liên hệ</Link></li>
            <li><Link href="/blog" onClick={() => setIsMenuOpen(false)}>📝 Blog</Link></li>
          </ul>
        </div>
      )}
    </header>
  );
}