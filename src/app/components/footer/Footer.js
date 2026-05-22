import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        {/* Cột 1: Giới thiệu */}
        <div className={styles.footerSection}>
          <h3>🏪 Về Chúng Tôi</h3>
          <p>
            Chuyên cung cấp các thiết bị điện gia dụng, quạt điều hòa chính hãng 
            với giá tốt nhất thị trường.
          </p>
          <div className={styles.socialLinks}>
  <button className={styles.socialBtn}>📘 Facebook</button>
  <button className={styles.socialBtn}>📷 Instagram</button>
  <button className={styles.socialBtn}>▶️ YouTube</button>
  <button className={styles.socialBtn}>💬 Zalo</button>
</div>
        </div>

        {/* Cột 2: Liên kết nhanh */}
        <div className={styles.footerSection}>
          <h3>🔗 Liên kết nhanh</h3>
          <ul>
            <li><Link href="/">Trang chủ</Link></li>
            <li><Link href="/about">Giới thiệu</Link></li>
            <li><Link href="/contact">Liên hệ</Link></li>
            <li><Link href="/blog">Tin tức</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
          </ul>
        </div>

        {/* Cột 3: Hỗ Trợ Khách Hàng */}
        <div className={styles.footerSection}>
          <h3>📞 Hỗ Trợ Khách Hàng</h3>
          <ul>
            <li><Link href="/policy">Chính sách bảo hành</Link></li>
            <li><Link href="/payment">Hình thức thanh toán</Link></li>
            <li><Link href="/delivery">Giao hàng tận nơi</Link></li>
            <li><Link href="/return">Chính sách đổi trả</Link></li>
            <li><Link href="/privacy">Chính sách bảo mật</Link></li>
          </ul>
        </div>

        {/* Cột 4: Thông tin liên hệ (MỚI - CHI TIẾT HƠN) */}
        <div className={styles.footerSection}>
          <h3>📍 Thông tin liên hệ</h3>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <span>🏢</span>
              <div>
                <strong>Địa chỉ:</strong>
                <p>123 Đường ABC, Phường XYZ, Quận 1, TP. Hồ Chí Minh</p>
              </div>
            </div>
            
            <div className={styles.contactItem}>
              <span>📞</span>
              <div>
                <strong>Hotline:</strong>
                <p>1900 1234 (8h00 - 21h00)</p>
              </div>
            </div>
            
            <div className={styles.contactItem}>
              <span>📱</span>
              <div>
                <strong>Điện thoại:</strong>
                <p>028.1234.5678</p>
              </div>
            </div>
            
            <div className={styles.contactItem}>
              <span>✉️</span>
              <div>
                <strong>Email:</strong>
                <p>hotro@fanshop.vn</p>
              </div>
            </div>
            
            <div className={styles.contactItem}>
              <span>⏰</span>
              <div>
                <strong>Giờ làm việc:</strong>
                <p>Thứ 2 - Chủ nhật: 8:00 - 21:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bản đồ Google Maps (Thêm mới) */}
      <div className={styles.mapContainer}>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.123456789!2d106.629664!3d10.823099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317529123456789%3A0x123456789!2zVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5o!5e0!3m2!1svi!2s!4v1234567890123!5m2!1svi!2s" 
          width="100%" 
          height="200" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy"
          title="Bản đồ cửa hàng"
        ></iframe>
      </div>

      <div className={styles.footerBottom}>
        <p>&copy; 2026 Fan Shop - Cửa hàng quạt điện uy tín. Tất cả quyền được bảo lưu.</p>
        <div className={styles.paymentMethods}>
          <span>Visa</span>
          <span>Mastercard</span>
          <span>MoMo</span>
          <span>ZaloPay</span>
          <span>COD</span>
        </div>
      </div>
    </footer>
  );
}