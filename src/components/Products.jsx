import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const products = [
  {
    name: 'Nước Mắm Truyền Thống',
    description: 'Ủ chượp 12-36 tháng, đạm đà vị biển',
    badge: 'OCOP 4 sao',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
    slug: 'nuoc-mam-truyen-thong'
  },
  {
    name: 'Mắm Tôm Đặc Biệt',
    description: 'Hương thơm đặc trưng, chất lượng cao cấp',
    badge: 'Di sản văn hóa',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
    slug: 'mam-tom-dac-biet'
  },
  {
    name: 'Mắm Tép Cao Cấp',
    description: 'Tép biển tươi ngon, công thức truyền thống',
    badge: 'OCOP 4 sao',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
    slug: 'mam-tep-cao-cap'
  },
  {
    name: 'Mắm Chua Thanh Hóa',
    description: 'Vị chua thanh, đặc sản xứ Thanh',
    badge: 'Đặc sản',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
    slug: 'mam-chua-thanh-hoa'
  },
  {
    name: 'Tinh Hoa Ba Làng',
    description: 'Dòng sản phẩm cao cấp nhất',
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
    slug: 'tinh-hoa-ba-lang'
  },
  {
    name: 'Combo Khuyến Mãi',
    description: 'Trọn bộ sản phẩm ưu đãi đặc biệt',
    badge: 'Tiết kiệm',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
    slug: 'combo-khuyen-mai'
  }
];

const ProductCard = ({ product, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      {/* Badge */}
      <div className="absolute top-4 right-4 z-10 bg-gold px-4 py-2 rounded-full flex items-center gap-2">
        <Award className="w-4 h-4 text-white" />
        <span className="text-white text-sm font-semibold">{product.badge}</span>
      </div>

      {/* Image */}
      <div className="h-64 overflow-hidden bg-cream">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-navy mb-2 group-hover:text-gold transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-600 mb-6">{product.description}</p>
        
        <a 
          href={`/san-pham/${product.slug}`}
          className="block w-full bg-navy hover:bg-gold text-white py-3 rounded-full font-semibold transition-all duration-300 transform group-hover:scale-105 text-center"
        >
          Xem Chi Tiết
        </a>
      </div>

      {/* Hover border effect */}
      <div className="absolute inset-0 border-4 border-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
    </motion.div>
  );
};

const Products = () => {
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-turquoise-light/10 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-navy mb-4">
            Khám Phá Sản Phẩm
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tinh hoa Ba Làng - Nơi di sản lịch sử và hương vị truyền thống hòa quyện làm một
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-navy mb-4 italic">
            " Tự hào thương hiệu truyền thống gần 400 năm. Chứng nhận Di sản văn hóa ẩm thực Việt Nam - 2015 "
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
