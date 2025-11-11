import React from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const CTA: React.FC = () => {
  const handleApply = () => {
    toast.success('预约面试成功，请等待审核');
  };
  
  return (
    <section className="py-24 px-6 sm:px-12 md:px-20 bg-gradient-to-b from-[#1e293b] to-[#0f172a] relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full opacity-30">
          <div className="absolute top-1/3 left-1/3 w-[40rem] h-[40rem] bg-[#6266f5] filter blur-[150px]"></div>
          <div className="absolute bottom-1/3 right-1/3 w-[40rem] h-[40rem] bg-[#8b5cf6] filter blur-[150px]"></div>
        </div>
      </div>
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#1e293b]/80 backdrop-blur-lg p-12 border border-white/10 text-center shadow-2xl"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">准备好开启您的外汇交易员生涯了吗？</span>
          </h2>
          
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">
            明DAO将助您成为专业的外汇交易员，实现财务自由。立即预约面试，迈出您职业交易的第一步。</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md mx-auto">
            <button 
              onClick={handleApply}
              className="bg-gradient-primary hover:opacity-90 text-white font-medium py-3 px-8 transition-all flex-1 flex items-center justify-center gap-2"
            >
              <span>立即预约面试</span>
              <i className="fa-solid fa-arrow-right"></i>
            </button>
            <button className="bg-white/10 hover:bg-white/15 text-white font-medium py-3 px-8 transition-all flex-1 flex items-center justify-center gap-2 backdrop-blur-sm border border-white/20">
              <i className="fa-solid fa-headset"></i>
              <span>咨询客服</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;