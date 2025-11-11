import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  {
    value: '500+',
    label: '已培训学员',
    icon: 'fa-user-graduate'
  },
  {
    value: '12%',
    label: '通过率',
    icon: 'fa-check-circle'
  },
  {
    value: '30',
    label: '平均培训周期（天）',
    icon: 'fa-calendar-day'
  },
  {
    value: '50K+',
    label: '最高月收益',
    icon: 'fa-chart-line'
  },
  {
    value: '2',
    label: '合作经纪商',
    icon: 'fa-handshake'
  },
  {
    value: '2',
    label: '自营交易公司',
    icon: 'fa-building'
  },
  {
    value: '60-90%',
    label: '分成比例',
    icon: 'fa-pie-chart'
  },
  {
    value: '45',
    label: '试用期（天）',
    icon: 'fa-hourglass-half'
  }
];

const Stats: React.FC = () => {
  return (
    <section className="py-20 px-6 sm:px-12 md:px-20 bg-gradient-to-b from-[#0f172a] to-[#1e293b]">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            平台数据
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            真实数据展示我们的培训成果和合作网络
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 mx-auto bg-gradient-primary flex items-center justify-center mb-6">
                <i className={`fa-solid ${stat.icon} text-white text-2xl`}></i>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{stat.value}</div>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;