"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";


export default function ProductDetail() {
  const params = useParams();
  const id = params.id; // Lấy id từ URL (ví dụ: 1, 2, 3...)

  // Mảng dữ liệu giống hệt bên trang chủ của bạn
  const products = [
    { id: "1", name: "Quạt Đứng Công Nghiệp Vinawind", priceDisplay: "1.200.000đ", rating: 5, sold: 120, image: "/download.jpg", desc: "Quạt đứng công nghiệp Vinawind công suất lớn, vận hành êm ái, phù hợp cho không gian rộng." },
    { id: "2", name: "Quạt Treo Tường Senko TR1628", priceDisplay: "450.000đ", rating: 4, sold: 85, image: "/download (1).jpg", desc: "Quạt treo tường Senko có điều khiển từ xa tiện lợi, tiết kiệm không gian." },
    { id: "3", name: "Quạt Bàn Mitsubishi D16-GV", priceDisplay: "890.000đ", rating: 5, sold: 210, image: "/QUAT_0001s_0000_B301.jpg", desc: "Quạt bàn Mitsubishi nhập khẩu cao cấp, thiết kế hiện đại, độ bền cao." },
    { id: "4", name: "Quạt Trần Panasonic 4 Cánh", priceDisplay: "2.350.000đ", rating: 5, sold: 45, image: "/download (4).jpg", desc: "Quạt trần Panasonic 4 cánh sang trọng, nhiều cấp độ gió, an toàn tuyệt đối." },
    { id: "5", name: "Quạt Hơi Nước Kangaroo KG50F62", priceDisplay: "3.200.000đ", rating: 4, sold: 30, image: "/images (1).jpg", desc: "Quạt hơi nước Kangaroo làm mát sâu, lọc không khí, phù hợp cho mùa hè oi bức." },
    { id: "6", name: "Quạt Hộp Asia F16001", priceDisplay: "380.000đ", rating: 4, sold: 156, image: "/download (6).jpg", desc: "Quạt hộp Asia nhỏ gọn, an toàn cho gia đình có trẻ nhỏ, dễ dàng di chuyển." },
    { id: "7", name: "Quạt Tích Điện Sunhouse SHD7223", priceDisplay: "1.050.000đ", rating: 5, sold: 92, image: "/quat-tich-dien-sunhouse-shd7228-g5Ic7I.png", desc: "Quạt tích điện Sunhouse dung lượng pin lớn, cứu cánh hiệu quả cho những ngày mất điện." },
    { id: "8", name: "Quạt Tháp Tiross TS9181", priceDisplay: "1.850.000đ", rating: 4, sold: 25, image: "/images.jpg", desc: "Quạt tháp Tiross thiết kế dạng tháp tinh tế, không tốn diện tích, luồng gió mát dịu." },
    { id: "9", name: "Quạt Thông Gió âm trần Tico", priceDisplay: "290.000đ", rating: 4, sold: 310, image: "/download (2).jpg", desc: "Quạt thông gió âm trần Tico hút mùi hiệu quả, vận hành cực êm." },
    { id: "10", name: "Quạt Sàn Chân Quỳ Hatari", priceDisplay: "950.000đ", rating: 5, sold: 67, image: "/screenshot_1714706085.png", desc: "Quạt sàn chân quỳ Hatari thương hiệu Thái Lan, khung sắt chắc chắn, gió siêu mạnh." }
  ];

  // Tìm sản phẩm có id trùng với id trên URL
  const product = products.find((item) => item.id === id);

  // Nếu gõ bừa id không có trong danh sách
  if (!product) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2>Không tìm thấy sản phẩm này!</h2>
        <Link href="/">Quay lại trang chủ</Link>
      </div>
    );
  }

  const renderStars = (rating) => "⭐".repeat(rating);

  return (
    <div style={{ padding: "40px", maxWidth: "1200px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <Link href="/" style={{ textDecoration: "none", color: "#0070f3", display: "inline-block", marginBottom: "20px" }}>
        ← Quay lại trang chủ
      </Link>
      
      <div style={{ display: "flex", gap: "50px", flexWrap: "wrap" }}>
        {/* Khối bên trái: Hình ảnh */}
        <div style={{ flex: "1", minWidth: "300px", border: "1px solid #eee", padding: "20px", borderRadius: "8px", display: "flex", justifyContent: "center" }}>
          <Image 
            src={product.image} 
            alt={product.name} 
            width={400}   
            height={400}  
            style={{ objectFit: "contain" }}
          />
        </div>

        {/* Khối bên phải: Thông tin sản phẩm */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          <h1 style={{ fontSize: "28px", marginBottom: "15px", color: "#333" }}>{product.name}</h1>
          
          <div style={{ marginBottom: "15px", color: "#666" }}>
            <span>{renderStars(product.rating)}</span>
            <span style={{ marginLeft: "10px" }}>| Đã bán {product.sold}</span>
          </div>

          <div style={{ backgroundColor: "#fafafa", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
            <span style={{ fontSize: "24px", fontWeight: "bold", color: "#ff4d4f" }}>{product.priceDisplay}</span>
          </div>

          <div style={{ marginBottom: "25px", lineHeight: "1.6" }}>
            <h4 style={{ marginBottom: "8px", color: "#555" }}>Mô tả sản phẩm:</h4>
            <p style={{ color: "#666" }}>{product.desc}</p>
          </div>

          <button style={{ backgroundColor: "#ff4d4f", color: "white", padding: "12px 30px", border: "none", borderRadius: "5px", fontSize: "16px", cursor: "pointer", fontWeight: "bold" }}>
            MUA NGAY
          </button>
        </div>
      </div>
    </div>
  );
}