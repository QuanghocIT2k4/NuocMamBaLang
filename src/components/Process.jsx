import { motion } from 'framer-motion';
import { Fish, Droplet, Container, Clock, Microscope, CheckCircle } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Fish,
    title: 'Chọn Cá Cơm Than',
    description: 'Chọn lọc những con cá cơm than tươi ngon nhất, đánh bắt từ vùng biển Ba Làng'
  },
  {
    number: '02',
    icon: Droplet,
    title: 'Muối Biển Tự Nhiên',
    description: 'Sử dụng muối biển tự nhiên theo tỷ lệ chuẩn xác, đảm bảo hương vị đặc trưng'
  },
  {
    number: '03',
    icon: Container,
    title: 'Ủ Thùng Gỗ Bời Lời',
    description: 'Ủ chượp trong thùng gỗ bời lời truyền thống, giữ nguyên bí quyết cha ông'
  },
  {
    number: '04',
    icon: Clock,
    title: '12-36 Tháng Chờ Đợi',
    description: 'Kiên nhẫn chờ đợi thời gian lên men tự nhiên, tạo nên hương vị đậm đà'
  },
  {
    number: '05',
    icon: Microscope,
    title: 'Thanh Trùng Hiện Đại',
    description: 'Áp dụng công nghệ thanh trùng hiện đại, đảm bảo an toàn vệ sinh thực phẩm'
  },
  {
    number: '06',
    icon: CheckCircle,
    title: 'Kiểm Định Chất Lượng',
    description: 'Kiểm tra chất lượng nghiêm ngặt theo tiêu chuẩn ISO 22000, HACCP'
  }
];

const ProcessStep = ({ step, index }) => {
  const isEven = index % 2 === 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`flex flex-col md:flex-row gap-8 items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      {/* Number */}
      <div className="flex-shrink-0">
        <div className="text-9xl font-bold text-gold/20 leading-none">
          {step.number}
        </div>
      </div>

      {/* Content */}
      <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
        <div className={`inline-flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : ''}`}>
          <div className="bg-turquoise p-4 rounded-full">
            <step.icon className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-navy">{step.title}</h3>
        </div>
        <p className="text-gray-600 text-lg leading-relaxed max-w-md">
          {step.description}
        </p>
      </div>

      {/* Image placeholder */}
      <div className="flex-1">
        <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl group">
          <img 
            src={`https://images.unsplash.com/photo-${index % 2 === 0 ? '1505142468610-359e7d316be0' : '1559827260-dc66d52bef19'}?q=80&w=2070`}
            alt={step.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent"></div>
        </div>
      </div>
    </motion.div>
  );
};

const Process = () => {
  return (
    <section id="process" className="py-20 bg-cream">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-navy mb-4">
            Bí Quyết 400 Năm
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Quy trình sản xuất truyền thống kết hợp công nghệ hiện đại
          </p>
        </motion.div>

        <div className="space-y-20">
          {steps.map((step, index) => (
            <ProcessStep key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
