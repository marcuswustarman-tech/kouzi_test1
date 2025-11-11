import React, { useState } from 'react';
import { motion } from 'framer-motion';

const faqs = [
  {
    question: 'ChainHatch支持哪些加密货币交易所？',
    answer: 'ChainHatch目前支持Binance、Coinbase Pro、Kraken、FTX、Huobi、OKEx等15+主流加密货币交易所。我们持续扩展支持的交易平台，以满足用户的多样化需求。'
  },
  {
    question: '我需要编程知识才能使用ChainHatch吗？',
    answer: '不需要。ChainHatch提供了可视化策略编辑器，让您无需编程知识即可创建复杂的交易策略。同时，我们也支持高级用户使用JavaScript/TypeScript编写自定义策略。'
  },
  {
    question: 'ChainHatch的收费模式是什么？',
    answer: 'ChainHatch提供免费版、专业版和企业版三种收费模式。免费版包含基础功能，专业版适合活跃交易者，企业版为机构用户提供定制化解决方案。详细价格请查看我们的定价页面。'
  },
  {
    question: '我的资金安全吗？ChainHatch是否保管我的资金？',
    answer: 'ChainHatch不保管您的资金。我们只通过API连接您的交易所账户，执行交易指令。所有资金始终在您自己的交易所账户中，您可以随时撤销API权限。我们建议使用只读和交易权限，不要授予提现权限。'
  },
  {
    question: 'ChainHatch适合加密货币新手吗？',
    answer: '是的。ChainHatch设计了直观的用户界面和详细的教程，帮助新手快速上手。我们还提供了预设的策略模板，让新手可以立即开始使用专业级的交易策略。'
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
    <section className="py-20 px-6 sm:px-12 md:px-20 bg-[#0f172a]">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-4 py-1.5 text-sm font-medium bg-indigo-900/50 text-indigo-300 border border-indigo-800">
              常见问题
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl md:text-4xl font-bold mt-6 mb-6"
          >
            您可能想了解的问题
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-gray-300 max-w-2xl mx-auto"
          >
            我们收集了用户最常提出的问题，如果您有其他疑问，请随时联系我们的支持团队。
          </motion.p>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
              >
                <h3 className="text-xl font-semibold text-white">{faq.question}</h3>
                <div className={`transition-transform duration-300 ${openIndex === index ? 'transform rotate-180' : ''}`}>
                  <i className="fa-solid fa-chevron-down text-gray-400"></i>
                </div>
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6">
                  <p className="text-gray-400">{faq.answer}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 mb-4">还有其他问题？</p>
          <button className="bg-white/10 hover:bg-white/15 text-white font-medium py-3 px-8 transition-all inline-flex items-center gap-2">
            <span>联系支持团队</span>
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;