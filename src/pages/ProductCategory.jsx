import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, ChevronRight } from 'lucide-react';

const productCategories = {
  'nuoc-mam-truyen-thong': {
    name: 'Nước Mắm Truyền Thống',
    count: 6,
    products: [
      {
        name: 'Nước mắm cao đạm cổ xưa Ba Làng - Bình gốm 500ml',
        price: '269,000đ',
        oldPrice: '349,700đ',
        discount: '-23%',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['OCOP 4 sao', 'Chính hãng']
      },
      {
        name: 'Nước mắm cao đạm cổ xưa Ba Làng - Bình gốm 650ml',
        price: '310,000đ',
        oldPrice: '403,000đ',
        discount: '-23%',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['OCOP 4 sao', 'Chính hãng']
      },
      {
        name: 'Nước Mắm Cao Đạm 4IN Ba Làng TH Thanh Trùng Giảm Mặn Chai Thủy Tinh 500ml Combo 2 Chai',
        price: '300,000đ',
        oldPrice: '325,000đ',
        discount: '-8%',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['400 độ đạm', 'Chính hãng']
      },
      {
        name: 'Nước mắm truyền thống Ba Làng 500ml',
        price: '189,000đ',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['OCOP 4 sao']
      },
      {
        name: 'Nước mắm đặc biệt Ba Làng 750ml',
        price: '350,000đ',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['Premium']
      },
      {
        name: 'Nước mắm gia truyền Ba Làng 1L',
        price: '420,000đ',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['OCOP 4 sao', 'Best seller']
      }
    ]
  },
  'mam-tom-dac-biet': {
    name: 'Mắm Tôm Đặc Biệt',
    count: 4,
    products: [
      {
        name: 'Mắm tôm Ba Làng đặc biệt 500g',
        price: '150,000đ',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['OCOP 4 sao']
      },
      {
        name: 'Mắm tôm Ba Làng cao cấp 1kg',
        price: '280,000đ',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['Premium']
      },
      {
        name: 'Mắm tôm truyền thống hũ sành 750g',
        price: '200,000đ',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['OCOP 4 sao', 'Hũ sành']
      },
      {
        name: 'Mắm tôm đặc biệt hộp quà 500g',
        price: '180,000đ',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['Hộp quà']
      }
    ]
  },
  'mam-tep-cao-cap': {
    name: 'Mắm Tép Cao Cấp',
    count: 3,
    products: [
      {
        name: 'Mắm tép Ba Làng truyền thống 500g',
        price: '180,000đ',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['OCOP 4 sao']
      },
      {
        name: 'Mắm tép đặc biệt 750g',
        price: '250,000đ',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['Premium']
      },
      {
        name: 'Mắm tép cao cấp hũ sành 1kg',
        price: '320,000đ',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['OCOP 4 sao', 'Hũ sành']
      }
    ]
  },
  'mam-chua-thanh-hoa': {
    name: 'Mắm Chua Thanh Hóa',
    count: 2,
    products: [
      {
        name: 'Mắm chua Ba Làng đặc sản 500g',
        price: '120,000đ',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['Đặc sản']
      },
      {
        name: 'Mắm chua truyền thống hũ sành 750g',
        price: '150,000đ',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['Đặc sản', 'Hũ sành']
      }
    ]
  },
  'tinh-hoa-ba-lang': {
    name: 'Tinh Hoa Ba Làng',
    count: 5,
    products: [
      {
        name: 'Combo tinh hoa Ba Làng - Trải nghiệm',
        price: '450,000đ',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['Premium', 'Combo']
      },
      {
        name: 'Nước mắm tinh hoa 40 độ đạm - Chai 500ml',
        price: '380,000đ',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['40 độ đạm', 'Premium']
      },
      {
        name: 'Combo quà tặng cao cấp Ba Làng TH',
        price: '650,000đ',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['Quà tặng', 'Hộp gỗ']
      },
      {
        name: 'Nước mắm nhỉ Ba Làng - Bình gốm 1L',
        price: '520,000đ',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['Premium', 'Bình gốm']
      },
      {
        name: 'Set quà tặng doanh nghiệp Ba Làng TH',
        price: '850,000đ',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['Doanh nghiệp', 'Cao cấp']
      }
    ]
  },
  'combo-khuyen-mai': {
    name: 'Combo Khuyến Mãi',
    count: 8,
    products: [
      {
        name: 'Combo tiết kiệm 3 chai nước mắm',
        price: '500,000đ',
        oldPrice: '650,000đ',
        discount: '-23%',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['Tiết kiệm']
      },
      {
        name: 'Combo gia đình 5 sản phẩm',
        price: '750,000đ',
        oldPrice: '950,000đ',
        discount: '-21%',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['Best seller']
      },
      {
        name: 'Combo quà tặng Tết 2025',
        price: '1,200,000đ',
        oldPrice: '1,500,000đ',
        discount: '-20%',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['Quà Tết', 'Hộp gỗ']
      },
      {
        name: 'Combo khuyến mãi 2 chai + 1 hũ mắm tôm',
        price: '420,000đ',
        oldPrice: '550,000đ',
        discount: '-24%',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['Tiết kiệm']
      },
      {
        name: 'Combo trải nghiệm đầy đủ',
        price: '650,000đ',
        oldPrice: '800,000đ',
        discount: '-19%',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['Trải nghiệm']
      },
      {
        name: 'Combo doanh nghiệp 10 chai',
        price: '2,500,000đ',
        oldPrice: '3,200,000đ',
        discount: '-22%',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['Doanh nghiệp']
      },
      {
        name: 'Combo siêu tiết kiệm 6 chai',
        price: '950,000đ',
        oldPrice: '1,250,000đ',
        discount: '-24%',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070',
        badges: ['Siêu tiết kiệm']
      },
      {
        name: 'Combo khám phá Ba Làng',
        price: '580,000đ',
        oldPrice: '720,000đ',
        discount: '-19%',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070',
        badges: ['Khám phá']
      }
    ]
  }
};

const allCategories = [
  { slug: 'tinh-hoa-ba-lang', name: 'Tinh hoa Ba Làng TH', count: 5 },
  { slug: 'nuoc-mam-truyen-thong', name: 'Nước mắm Ba Làng TH', count: 6 },
  { slug: 'mam-tom-dac-biet', name: 'Mắm tôm Ba Làng TH', count: 4 },
  { slug: 'mam-tep-cao-cap', name: 'Mắm tép Ba Làng TH', count: 3 },
  { slug: 'mam-chua-thanh-hoa', name: 'Mắm chua Ba Làng TH', count: 2 },
  { slug: 'combo-khuyen-mai', name: 'Combo khuyến mãi', count: 8 }
];

const ProductCategory = () => {
  const { slug } = useParams();
  const category = productCategories[slug] || productCategories['nuoc-mam-truyen-thong'];

  return (
    <div className="min-h-screen bg-cream pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <a href="/" className="hover:text-gold transition-colors">TRANG CHỦ</a>
          <ChevronRight className="w-4 h-4" />
          <a href="/san-pham" className="hover:text-gold transition-colors">SẢN PHẨM</a>
          <ChevronRight className="w-4 h-4" />
          <span className="text-navy font-semibold uppercase">{category.name}</span>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-32">
              <h3 className="text-xl font-bold text-navy mb-6">DANH MỤC SẢN PHẨM</h3>
              <div className="space-y-2">
                {allCategories.map((cat) => (
                  <a
                    key={cat.slug}
                    href={`/san-pham/${cat.slug}`}
                    className={`block px-4 py-3 rounded-lg transition-all ${
                      cat.slug === slug
                        ? 'bg-gold text-white font-semibold'
                        : 'hover:bg-turquoise-light/20 text-gray-700'
                    }`}
                  >
                    {cat.name}
                    <span className="float-right text-sm">({cat.count})</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-navy">{category.name}</h2>
              <div className="text-gray-600">
                Showing all {category.products.length} results
              </div>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {category.products.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
                >
                  {/* Discount Badge */}
                  {product.discount && (
                    <div className="absolute top-4 left-4 z-10 bg-gold text-white px-3 py-1 rounded-full font-bold">
                      {product.discount}
                    </div>
                  )}

                  {/* Product Image */}
                  <div className="relative h-64 overflow-hidden bg-cream">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Badges */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      {product.badges.map((badge, i) => (
                        <div
                          key={i}
                          className="bg-turquoise text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                        >
                          <Award className="w-3 h-3" />
                          {badge}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-navy mb-3 line-clamp-2 min-h-[3.5rem]">
                      {product.name}
                    </h3>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-gold">{product.price}</span>
                      {product.oldPrice && (
                        <span className="text-gray-400 line-through">{product.oldPrice}</span>
                      )}
                    </div>

                    <button className="w-full bg-navy hover:bg-gold text-white py-3 rounded-full font-semibold transition-all duration-300">
                      Xem Chi Tiết
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCategory;
