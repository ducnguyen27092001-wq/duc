import "./globals.css";
// Sử dụng @ để trỏ thẳng về thư mục src, giúp đường dẫn luôn chính xác
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
export const metadata = {
  title: "Fan Shop",
  description: "Cửa hàng quạt điện",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}