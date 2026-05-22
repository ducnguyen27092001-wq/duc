"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

// Dữ liệu sản phẩm (copy từ trang chủ của bạn)
const products = [
  { 
    id: "1", 
    name: "Quạt điều hòa Kangaroo KG50F103 130W", 
    price: "3.800.000đ", 
    oldPrice: "4.000.000đ", 
    discount: "-20%", 
    img: "/download.jpg",
    stock: 33,
    total: 50,
    mota: "Quạt điều hòa Kangaroo với công suất 130W, làm mát hiệu quả cho không gian 30-40m²."
  },
  { 
    id: "2", 
    name: "Quạt treo tường", 
    price: "4.000.000đ", 
    oldPrice: "800.000đ", 
    discount: "-20%",  
    img: "/download (1).jpg", 
    stock: 33,
    total: 88,
    mota: "Quạt treo tường thiết kế hiện đại, tiết kiệm diện tích."
  },
  { 
    id: "3", 
    name: "Quạt thông gió", 
    price: "1.450.000đ", 
    oldPrice: "4.000.000đ", 
    discount: "-20%",  
    img: "/download (2).jpg", 
    stock: 10,
    total: 40,
    mota: "Quạt thông gió công nghiệp, hút mùi hiệu quả."
  },
  { 
    id: "4", 
    name: "Quạt không cánh", 
    price: "6.920.000đ", 
    oldPrice: "4.000.000đ", 
    discount: "-20%",  
    img: "/download (3).jpg", 
    stock: 23,
    total: 45,
    mota: "Quạt không cánh hiện đại, an toàn cho trẻ nhỏ."
  },
  { 
    id: "5", 
    name: "Quạt trần", 
    price: "7.990.000đ", 
    oldPrice: "4.000.000đ", 
    discount: "-20%",  
    img: "/download (4).jpg", 
    stock: 30,
    total: 50,
    mota: "Quạt trần tích hợp đèn LED trang trí."
  },
];

export default function ChiTietSanPham() {
  const params = useParams();
  const productId = params.id;
  const product = products.find(p => p.id === productId);

  // Nếu không tìm thấy sản phẩm
  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h1>404</h1>
        <p>Không tìm thấy sản phẩm!</p>
        <Link href="/" style={{ color: '#ff6b6b', textDecoration: 'none' }}>
          ← Quay về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      {/* Link quay lại */}
      <Link href="/" style={{ display: 'inline-block', marginBottom: '20px', color: '#ff6b6b', textDecoration: 'none' }}>
        ← Quay lại trang chủ
      </Link>

      {/* Chi tiết sản phẩm */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '50px',
        background: 'white',
        padding: '30px',
        borderRadius: '12px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        {/* Ảnh sản phẩm */}
        <div>
          <Image 
            src={product.img} 
            alt={product.name} 
            width={500} 
            height={500} 
            style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
          />
        </div>

        {/* Thông tin sản phẩm */}
        <div>
          <h1 style={{ fontSize: '28px', color: '#333', marginBottom: '15px' }}>{product.name}</h1>
          
          <div style={{ marginBottom: '20px' }}>
            <span style={{ fontSize: '32px', color: '#ff4444', fontWeight: 'bold' }}>{product.price}</span>
            <span style={{ marginLeft: '15px', color: '#999', textDecoration: 'line-through' }}>{product.oldPrice}</span>
            <span style={{ marginLeft: '10px', background: '#ff4444', color: 'white', padding: '3px 8px', borderRadius: '20px', fontSize: '12px' }}>
              {product.discount}
            </span>
          </div>

          <div style={{ marginBottom: '20px', padding: '15px', background: '#f0f9ff', borderRadius: '8px' }}>
            <strong>Tình trạng:</strong> 
            <span style={{ color: '#4caf50', marginLeft: '10px' }}>✔ Còn hàng ({product.stock}/{product.total})</span>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '10px' }}>Mô tả sản phẩm:</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>{product.mota}</p>
          </div>

          <div style={{ display: 'flex', gap: '15px' }}>
            <button style={{
              flex: 1,
              padding: '15px',
              background: '#ff6b6b',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              🛒 Thêm vào giỏ hàng
            </button>
            <button style={{
              flex: 1,
              padding: '15px',
              background: 'white',
              color: '#ff6b6b',
              border: '2px solid #ff6b6b',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              Mua ngay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}