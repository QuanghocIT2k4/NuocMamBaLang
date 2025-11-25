import { Phone, Mail, MapPin, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer" className="bg-navy-dark text-white py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Logo & Slogan */}
          <div>
            <div className="mb-4">
              <div className="text-3xl font-bold text-gold">BA LÀNG TH</div>
              <div className="text-sm text-turquoise">SINCE 1627</div>
            </div>
            <p className="text-gray-400 italic">
              "Gói trọn đức tin trong từng giọt mắm"
            </p>
          </div>

          {/* Column 2: Sản Phẩm */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gold">Sản Phẩm</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Nước Mắm Truyền Thống</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Mắm Tôm Đặc Biệt</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Mắm Tép Cao Cấp</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Mắm Chua Thanh Hóa</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Tinh Hoa Ba Làng</a></li>
            </ul>
          </div>

          {/* Column 3: Về Chúng Tôi */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gold">Về Chúng Tôi</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Câu Chuyện Ba Làng</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Lịch Sử 400 Năm</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Quy Trình Sản Xuất</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Chứng Nhận</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Tin Tức</a></li>
            </ul>
          </div>

          {/* Column 4: Liên Hệ */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gold">Liên Hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-turquoise flex-shrink-0 mt-1" />
                <span className="text-gray-400">Ba Làng, Nghi Sơn, Thanh Hóa</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-turquoise" />
                <a href="tel:0986861627" className="text-gray-400 hover:text-gold transition-colors">
                  0986.861.627
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-turquoise" />
                <a href="mailto:info@balangth.vn" className="text-gray-400 hover:text-gold transition-colors">
                  info@balangth.vn
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Facebook className="w-5 h-5 text-turquoise" />
                <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Ba Làng TH. Since 1627 - Di sản văn hóa ẩm thực Việt Nam
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
