import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: 'fa-filter',
    title: '精准筛选',
    description: '30个工作日内判断是否适合外汇交易，避免浪费时间。不适合我们会如实告知，适合则全力培养。',
    delay: 0
  },
  {
    icon: 'fa-rocket',
    title: '快速成长',
    description: '科学避开错误定式，让合适的人在30个工作日内达到专家10-20年的外汇交易水平。',
    delay: 0.1
  },
  {
    icon: 'fa-chart-pie',
    title: '高额分成',
    description: '战利品至少60%属于你，随能力提升最高可达90%以上。荣辱与共，合作共赢。',
    delay: 0.2
  }
];

const Features: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section className="py-20 px-6 sm:px-12 md:px-20 bg-gradient-to-b from-[#1e293b] to-[#0f172a]">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-4 py-1.5 text-sm font-medium bg-indigo-900/50 text-indigo-300 border border-indigo-800">
              核心优势
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-6 mb-6"
           >
            为什么选择明DAO
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-gray-300 max-w-3xl mx-auto"
          >
            专注筛选和培养顶尖外汇交易员，培养真正适合的人，留下极少数，劝返大多数
          </motion.p>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 card-hover"
            >
              <div className="text-gradient text-4xl font-bold mb-4">{index + 1}</div>
              <div className="w-14 h-14 bg-gradient-primary flex items-center justify-center mb-6">
                <i className={`fa-solid ${feature.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;