import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '1',
    title: '规则学习',
    subtitle: '第1-5个工作日',
    description: '完成15个标准进场点练习，熟悉外汇交易系统基本规则',
    note: '5天内未通过规则考核将被劝退',
    icon: 'fa-book'
  },
  {
    number: '2',
    title: '盈利练习',
    subtitle: '第6-20个工作日',
    description: '找到适合自己的外汇交易品种，按照盈利考核标准进行练习',
    note: '保持操作一致性，不错单、不漏单、不亏损',
    icon: 'fa-chart-line'
  },
  {
    number: '3',
    title: '盈利考核',
    subtitle: '第21-30个工作日',
    description: '连续10个工作日每天做到不错单、不漏单、不亏损',
    note: '通过考核进入小额实盘阶段',
    icon: 'fa-check-circle'
  },
  {
    number: '★',
    title: '职业交易员',
    subtitle: '小额实盘 大额矩阵',
    description: '20个工作日小额实盘固化后，进入大额矩阵',
    note: '完全自由的工作时间，开始独立外汇交易员生涯',
    icon: 'fa-trophy'
  }
];

const HowItWorks: React.FC = () => {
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
    <section className="py-20 px-6 sm:px-12 md:px-20 bg-[#0f172a] relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-full h-full opacity-10">
          <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-[#8b5cf6] filter blur-[150px]"></div>
          <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-[#ec4899] filter blur-[150px]"></div>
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
              系统化培养
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-6 mb-6"
          >
            职业发展路径
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-gray-300 max-w-3xl mx-auto"
          >
            30个工作日系统化培养，从新手到职业外汇交易员的完整路径
          </motion.p>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative"
            >
              <div className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 h-full card-hover">
                <div className={`text-4xl font-bold mb-4 ${index === 3 ? 'text-yellow-400' : 'text-gradient'}`}>
                  {step.number}
                </div>
                <div className="w-14 h-14 bg-gradient-primary flex items-center justify-center mb-6">
                  <i className={`fa-solid ${step.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="text-xl font-semibold mb-1 text-white">{step.title}</h3>
                <p className="text-gray-400 mb-3 text-sm">{step.subtitle}</p>
                <p className="text-gray-300 mb-4">{step.description}</p>
                <div className="bg-white/5 p-3 mt-auto">
                  <p className="text-sm text-gray-400">{step.note}</p>
                </div>
              </div>
              
              {/* Connecting line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 right-[-2rem] transform -translate-y-1/2 w-8 h-0.5 bg-gradient-to-r from-[#6266f5] to-transparent"></div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;