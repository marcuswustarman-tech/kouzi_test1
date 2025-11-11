import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: '张同学',
    role: '职业交易员',
    date: '2024-10',
    content: '在汇刃学习的30天是我人生的转折点。从完全不懂交易到通过考核，整个过程非常系统和专业。现在我每个月都能稳定盈利，真正实现了财务自由。',
    avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=chinese%20male%20trader%20avatar%20professional&sign=8830e440743646fc33ddec5563c246a3'
  },
  {
    name: '李同学',
    role: '独立交易员',
    date: '2024-09',
    content: '之前在其他平台学了很久都没有成果，来到汇刃后才发现什么是真正的交易培训。规则清晰，考核标准明确，老师耐心指导。通过考核后拿到资金，现在已经盈利20%+。',
    avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=chinese%20male%20independent%20trader%20avatar&sign=5f9bce6b01a1f28d6a1cb6313e43c1e3'
  },
  {
    name: '王同学',
    role: '基金经理',
    date: '2024-08',
    content: '汇刃最大的优势是实战性强。不是教你理论，而是直接教你怎么在市场上赚钱。我用了25个工作日通过考核，现在管理着6位数的资金，分成比例高达80%。',
    avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=chinese%20male%20fund%20manager%20avatar&sign=f516a6c66b0803e2968b9c3d1baa98b8'
  },
  {
    name: '陈同学',
    role: '职业交易员',
    date: '2024-11',
    content: '起初我也怀疑过这个模式，但实际体验后发现确实是在培养真正的交易员。考核标准严格但合理，通过后的支持也很到位。现在每个月收入稳定在5万以上。',
    avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=chinese%20male%20professional%20trader%20avatar&sign=5b1a8688394c10cc687a6eb040421c7f'
  }
];

const Testimonials: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-20 px-6 sm:px-12 md:px-20 bg-[#1e293b] relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#6266f5] filter blur-[150px]"></div>
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#ec4899] filter blur-[150px]"></div>
        </div>
      </div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-4 py-1.5 text-sm font-medium bg-indigo-900/50 text-indigo-300 border border-indigo-800">
              学员反馈
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-6 mb-6"
          >
            学员感言
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-gray-300 max-w-3xl mx-auto"
          >
            来自真实学员的反馈，他们通过系统培训成为职业交易员
          </motion.p>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white/5 backdrop-blur-sm p-6 border border-white/10 card-hover"
            >
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 flex">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fa-solid fa-star"></i>
                  ))}
                </div>
              </div>
              <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 overflow-hidden mr-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  <p className="text-gray-500 text-xs mt-1">{testimonial.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;