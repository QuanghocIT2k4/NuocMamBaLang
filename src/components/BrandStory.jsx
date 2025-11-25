import { motion } from 'framer-motion';
import { Heart, Waves, Sparkles } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Đức Tin',
    description: 'Giữ trọn niềm tin và sự trung thực trong từng công đoạn sản xuất'
  },
  {
    icon: Waves,
    title: 'Truyền Thống',
    description: 'Kế thừa bí quyết làm mắm 400 năm của cha ông'
  },
  {
    icon: Sparkles,
    title: 'Chất Lượng',
    description: 'Cam kết sản phẩm sạch, ngon và an toàn cho sức khỏe'
  }
];

const BrandStory = () => {
  return (
    <section id="brand-story" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1604537466158-719b1972feb8?q=80&w=2069" 
                  alt="Nhà thờ Ba Làng"
                  className="rounded-2xl shadow-xl w-full h-64 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070" 
                  alt="Làng chài"
                  className="rounded-2xl shadow-xl w-full h-48 object-cover"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070" 
                  alt="Thùng gỗ ủ mắm"
                  className="rounded-2xl shadow-xl w-full h-48 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070" 
                  alt="Biển Ba Làng"
                  className="rounded-2xl shadow-xl w-full h-64 object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">
              Từ Cái Nôi Đức Tin <br />
              <span className="text-gold">Đến Giọt Mắm Trứ Danh</span>
            </h2>
            
            <div className="space-y-4 text-gray-700 leading-relaxed mb-8">
              <p>
                Lịch sử của Ba Làng không chỉ được viết bằng sóng biển, mà còn được đánh dấu bằng một sự kiện chấn động phương Bắc. Vào ngày lễ Thánh Giuse năm 1627, cửa biển Cửa Bạng (nay là Ba Làng) là nơi con thuyền của giáo sĩ Đắc Lộ (Alexandre de Rhodes) cập bến, biến nơi đây trở thành cái nôi đầu tiên đón nhận đạo Thiên Chúa tại Đàng Ngoài.
              </p>
              <p>
                Chính tại vùng đất giao thoa văn hóa lịch sử ấy, cộng đồng giáo dân của ba làng chài: Sung Mãn, Ngoại Hải và Như Xuân đã gắn kết lại thành tên gọi chung Ba Làng. Dưới tiếng chuông nhà thờ ngân vang suốt gần 4 thế kỷ, người dân Ba Làng không chỉ giữ trọn đức tin mà còn giữ trọn cái nghề ủ chượp cá cơm than của cha ông.
              </p>
              <p>
                Ba Làng TH ra đời là sự kế thừa của dòng chảy lịch sử 400 năm ấy. Chúng tôi gìn giữ những thùng gỗ bời lời cũ kỹ, nơi cá và muối được ủ kỹ lưỡng từ 12 đến 36 tháng theo bí quyết của những giáo dân làng chài xưa.
              </p>
            </div>

            {/* Values */}
            <div className="space-y-4">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-cream hover:bg-turquoise-light/20 transition-colors duration-300"
                >
                  <div className="bg-gold p-3 rounded-full">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy mb-1">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
