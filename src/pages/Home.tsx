import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import { toast } from 'sonner';

// 纪录片数据
const documentaries = [
  {
    title: '百万美金交易员',
    rating: 8.7,
    description: '这部纪录片展现了交易员培训的真实过程，从筛选到培养，再到成为职业交易员的完整路径。了解交易员这个职业的真实面貌，以及成为顶尖交易员需要具备的素质。',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=trader%20documentary%20million%20dollar%20traders%20poster%20finance&sign=f0dda5842465ec0e2cff7e880fba2cb2'
  },
  {
    title: '交易员：转瞬百万',
    rating: 8.0,
    description: '深入展示交易员的日常工作和心理压力，揭示在二级市场中如何做出快速决策，以及职业交易员所需要的心理素质和专业技能。这是一个高压但充满机会的职业。',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=trader%20documentary%20million%20in%20a%20flash%20poster%20finance&sign=623363a4b88daff14420112a8789dbc9'
  }
];

// 收入数据
const incomeData = [
  {
    level: '初级交易员',
    range: '¥10,000 - ¥30,000'
  },
  {
    level: '中级交易员',
    range: '¥30,000 - ¥60,000'
  },
  {
    level: '资深交易员',
    range: '¥60,000 - ¥100,000+'
  }
];

// 申请条件数据
const requirements = {
  profile: [
    '大专学历以上，35岁以下',
    '认真、细心、耐心、心理健康',
    '性格内向、稳重、纪律严明且执行力强'
  ],
  timeEnvironment: [
    '连续30个工作日（约45天）',
    'Windows电脑',
    '独立的交易环境，专注不被打扰'
  ],
  onlineTime: [
    '周一到周五 13:30-21:30',
    '每天20:00团队长会议室复盘'
  ],
  notSuitable: [
    '期望通过交易"暴富"或有"赌徒"心态的人',
    '无法冷静面对市场波动，优柔寡断的人'
  ]
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWatchVideo = (title: string) => {
    toast.info(`即将播放: ${title}`);
  };

  const handleApply = () => {
    toast.success('预约面试成功，请等待审核');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        style={{ opacity, scale }}
        className="relative py-24 px-6 sm:px-12 md:px-20 overflow-hidden"
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#0f172a] to-[#1e293b]"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6266f5] filter blur-[120px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8b5cf6] filter blur-[120px]"></div>
          </div>
        </div>
        
        <div className="container mx-auto max-w-7xl flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-2">
              明DAO
            </h1>
            <p className="text-xl md:text-2xl text-gray-300">精准、专业、高效</p>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-4xl font-bold tracking-tight mb-10"
          >
            免费培养真正的外汇交易专家
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md"
          >
            <button className="bg-gradient-primary hover:opacity-90 text-white font-medium py-3 px-8 transition-all flex-1 flex items-center justify-center gap-2">
              <span>了解外汇培训</span>
              <i className="fa-solid fa-arrow-right"></i>
            </button>
            <button className="bg-white/10 hover:bg-white/15 text-white font-medium py-3 px-8 transition-all flex-1 flex items-center justify-center gap-2 backdrop-blur-sm border border-white/20">
              <i className="fa-solid fa-sign-in-alt"></i>
              <span>进入交易系统</span>
            </button>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 flex justify-center"
        >
          <div className="relative w-full max-w-4xl">
            <div className="absolute inset-0 bg-gradient-to-r from-[#6266f5]/20 via-[#8b5cf6]/20 to-[#ec4899]/20 blur-xl"></div>
            <div className="relative bg-white/5 backdrop-blur-md overflow-hidden border border-white/10 p-4 shadow-2xl">
              <img 
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=forex%20trading%20platform%20dashboard%20interface%20charts%20analytics%20professional%20dark%20theme&sign=fdb998a99bff89e736ad30a464755fb8" 
                alt="外汇交易平台界面" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </motion.div>
      </motion.section>{/* Features Section - 核心优势 */}
      <Features />

      {/* Comparison Section - 对比部分 */}
      <section className="py-20 px-6 sm:px-12 md:px-20 bg-[#0f172a]">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              VS 传统外汇培训
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-8 border border-white/10 shadow-xl"
            >
              <h3 className="text-2xl font-bold mb-6 text-gradient">明DAO</h3>
              <ul className="space-y-4">
                {[
                  '完全免费 - 无任何培训费用',
                  '实战培养 - 30天系统化职业训练',
                  '精准筛选 - 不适合直接劝退，避免浪费时间',
                  '资金支持 - 通过考核后提供交易资金',
                  '高额分成 - 盈利60%-90%归你所有',
                  '职业发展 - 培养独立交易员或基金经理',
                  '严格纪律 - 军事化管理，培养职业素养'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fa-solid fa-check text-green-400 mt-1 mr-3"></i>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-8 border border-white/10 shadow-xl"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-400">传统培训机构</h3>
              <ul className="space-y-4">
                {[
                  '高额学费 - 动辄数万元培训费',
                  '理论为主 - 缺乏实战指导',
                  '来者不拒 - 只要交钱就能学',
                  '自负盈亏 - 交易全靠自己',
                  '无后续支持 - 培训结束即结束',
                  '无职业规划 - 学完后自己摸索',
                  '松散管理 - 容易养成不良交易习惯'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fa-solid fa-times text-red-400 mt-1 mr-3"></i>
                    <span className="text-gray-400">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-12 text-lg text-gray-300 max-w-3xl mx-auto"
          >
            我们致力于用最短的时间从大量人群中筛选出少数适合做外汇交易的人才并进行培养并给予支持
          </motion.p>
        </div>
      </section>

      {/* How It Works Section - 职业发展路径 */}
      <HowItWorks />

      {/* Requirements Section - 申请条件 */}
      <section className="py-20 px-6 sm:px-12 md:px-20 bg-gradient-to-b from-[#1e293b] to-[#0f172a]">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              你是否符合基本条件
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              严格的准入标准，确保外汇培训质量 - 每个人只有一次进入的机会
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white/5 backdrop-blur-sm p-8 border border-white/10"
            >
              <div className="w-14 h-14 bg-gradient-primary flex items-center justify-center mb-6">
                <i className="fa-solid fa-users text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">人群画像</h3>
              <ul className="space-y-3">
                {requirements.profile.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fa-solid fa-circle-check text-green-400 mt-1 mr-3"></i>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/5 backdrop-blur-sm p-8 border border-white/10"
            >
              <div className="w-14 h-14 bg-gradient-primary flex items-center justify-center mb-6">
                <i className="fa-solid fa-clock text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">时间与环境</h3>
              <ul className="space-y-3">
                {requirements.timeEnvironment.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fa-solid fa-circle-check text-green-400 mt-1 mr-3"></i>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white/5 backdrop-blur-sm p-8 border border-white/10"
            >
              <div className="w-14 h-14 bg-gradient-primary flex items-center justify-center mb-6">
                <i className="fa-solid fa-calendar-alt text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">在线时间</h3>
              <ul className="space-y-3">
                {requirements.onlineTime.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fa-solid fa-circle-check text-green-400 mt-1 mr-3"></i>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 bg-white/5 backdrop-blur-sm p-8 border border-white/10"
          >
            <h3 className="text-xl font-semibold mb-4 text-white flex items-center">
              <i className="fa-solid fa-exclamation-triangle text-yellow-400 mr-3"></i>
              明确不适合的人群
            </h3>
            <ul className="space-y-3">
              {requirements.notSuitable.map((item, index) => (
                <li key={index} className="flex items-start">
                  <i className="fa-solid fa-times-circle text-red-400 mt-1 mr-3"></i>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 bg-white/5 backdrop-blur-sm p-8 border border-white/10"
          >
            <h3 className="text-xl font-semibold mb-4 text-white flex items-center">
              <i className="fa-solid fa-info-circle text-blue-400 mr-3"></i>
              重要提醒
            </h3>
            <p className="text-gray-300 mb-4">
              每个人只有一次进入的机会请在充分了解并确认自己符合全部条件后再申请。
            </p>
            <p className="text-gray-300">
              我们专注培养真正适合外汇交易的人才。在外汇交易的世界里，有些人天生不适合。他们急于求成，却不知自己真正追求什么；他们只瞥一眼表象，便止步不前，无法洞察事物的深层本质。如果你属于这一类，或许其他行业更能发挥你的长处。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Documentaries Section - 纪录片推荐 */}
      <section className="py-20 px-6 sm:px-12 md:px-20 bg-[#0f172a]">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              了解交易员职业
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              交易员是个自由职业，不受时间空间限制 - 通过纪录片深入了解这个职业
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {documentaries.map((doc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm overflow-hidden border border-white/10 card-hover"
              >
                <div className="relative">
                  <img 
                    src={doc.image} 
                    alt={doc.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button 
                      onClick={() => handleWatchVideo(doc.title)}
                      className="w-16 h-16 bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
                    >
                      <i className="fa-solid fa-play text-white text-2xl"></i>
                    </button>
                  </div>
                  <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 text-sm font-medium">
                    豆瓣评分 {doc.rating}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-white">{doc.title}</h3>
                  <p className="text-gray-400 mb-4">{doc.description}</p>
                  <button 
                    onClick={() => handleWatchVideo(doc.title)}
                    className="inline-flex items-center text-gradient hover:underline"
                  >
                    观看视频 <i className="fa-solid fa-arrow-right ml-2"></i>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Income Section - 收入展示 */}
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
              学员真实收益展示
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {incomeData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 text-center"
              >
                <h3 className="text-xl font-semibold mb-4 text-white">{item.level}</h3>
                <p className="text-3xl md:text-4xl font-bold text-gradient">{item.range}</p>
                <p className="text-gray-400 mt-2">月收入范围</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {[13, 14, 15].map((num) => (
              <div key={num} className="bg-white/5 backdrop-blur-sm p-4 border border-white/10 overflow-hidden">
                <img 
                  src={`https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=forex%20trading%20profit%20screenshot%20demo%20${num}&sign=demo${num}`} 
                  alt={`学员收益 ${num}`} 
                  className="w-full h-48 object-cover"
                />
              </div>
            ))}
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center mt-4 text-gray-400"
          >
            以上为学员真实交易收益截图
          </motion.p>
        </div>
      </section>

      {/* Stats Section - 平台数据 */}
      <Stats />

      {/* Testimonials Section - 学员感言 */}
      <Testimonials />

      {/* Application Tips Section - 申请提示 */}
      <section className="py-20 px-6 sm:px-12 md:px-20 bg-gradient-to-b from-[#1e293b] to-[#0f172a]">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              准备好开启你的外汇交易员生涯了吗？
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              记住：最大风险是淘汰，成本是时间。若明朗、准备就绪，预约面试。通过后，入训。
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 max-w-3xl mx-auto"
          >
            <h3 className="text-2xl font-semibold mb-6 text-center">特别提示</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: '最终通过率', value: '10-15%', desc: '我们培养真正适合的人，留下极少数，劝返大多数' },
                { label: '淘汰原因', value: '不适合这一行业', desc: '' },
                { label: '机会次数', value: '只有一次', desc: '' },
                { label: '时间成本', value: '45天', desc: '' },
                { label: '金钱成本', value: '完全免费', desc: '' }
              ].map((item, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm p-4 border border-white/10">
                  <h4 className="text-gray-400 mb-2">{item.label}</h4>
                  <p className="text-xl font-bold text-white mb-1">{item.value}</p>
                  {item.desc && <p className="text-sm text-gray-400">{item.desc}</p>}
                </div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <button 
                onClick={handleApply}
                className="bg-gradient-primary hover:opacity-90 text-white font-medium py-3 px-8 transition-all inline-flex items-center gap-2"
              >
                <span>立即预约面试</span>
                <i className="fa-solid fa-arrow-right"></i>
              </button>
              <p className="text-gray-400 mt-4">请在充分了解并确认自己符合全部条件后再申请</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA />
    </div>
  );
}