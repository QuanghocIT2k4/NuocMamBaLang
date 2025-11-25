import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const timelineData = [
  {
    year: '1627',
    title: 'Khởi Nguồn Đức Tin',
    description: 'Giáo sĩ Alexandre de Rhodes cập bến Cửa Bạng, đánh dấu sự kiện lịch sử đầu tiên đón nhận đạo Thiên Chúa tại miền Bắc.',
    image: 'https://images.unsplash.com/photo-1604537466158-719b1972feb8?q=80&w=2069'
  },
  {
    year: '1700s',
    title: 'Ba Làng Hình Thành',
    description: 'Ba làng chài Sung Mãn, Ngoại Hải và Như Xuân gắn kết thành cộng đồng Ba Làng, nơi đức tin và nghề làm mắm song hành.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070'
  },
  {
    year: '1900s',
    title: 'Nghề Làm Mắm Phát Triển',
    description: 'Bí quyết ủ chượp cá cơm than trong thùng gỗ bời lời được truyền từ đời này sang đời khác, tạo nên hương vị đặc trưng.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070'
  },
  {
    year: '2015',
    title: 'Di Sản Văn Hóa Ẩm Thực',
    description: 'Nước mắm Ba Làng được công nhận là Di sản văn hóa ẩm thực Việt Nam, khẳng định giá trị truyền thống.',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2070'
  },
  {
    year: '2025',
    title: 'Ba Làng TH Hiện Đại',
    description: 'Kết hợp bí quyết truyền thống với công nghệ hiện đại, mang giọt mắm sạch, ngon đến mọi gia đình Việt.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070'
  }
];

const TimelineCard = ({ data, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative"
    >
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
        <div className="h-48 overflow-hidden">
          <img 
            src={data.image} 
            alt={data.title}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="p-6">
          <div className="text-6xl font-bold text-gold mb-3">{data.year}</div>
          <h3 className="text-2xl font-bold text-navy mb-3">{data.title}</h3>
          <p className="text-gray-600 leading-relaxed">{data.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Timeline = () => {
  return (
    <section id="timeline" className="py-20 bg-gradient-to-b from-cream to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-navy mb-4">
            Dấu Ấn 1627
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Khởi nguồn của một vùng di sản - Hành trình 400 năm từ cái nôi đức tin đến giọt mắm trứ danh
          </p>
        </motion.div>

        {/* Timeline line */}
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-turquoise hidden md:block"></div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {timelineData.map((item, index) => (
              <div 
                key={index}
                className={`${index % 2 === 0 ? 'md:text-right' : 'md:col-start-2'}`}
              >
                <TimelineCard data={item} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
