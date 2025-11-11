import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0f172a] border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-gradient-primary flex items-center justify-center mr-3">
                <i className="fa-solid fa-blade-runner text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold">明<span className="text-gradient">DAO</span></span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              汇刃专注于筛选和培养顶尖外汇交易员，通过系统化的培训体系，帮助适合的人才快速成长为专业交易员，实现财务自由。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center text-gray-400 hover:bg-white/20 hover:text-white transition-colors">
                <i className="fa-brands fa-weixin"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center text-gray-400 hover:bg-white/20 hover:text-white transition-colors">
                <i className="fa-brands fa-weibo"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center text-gray-400 hover:bg-white/20 hover:text-white transition-colors">
                <i className="fa-solid fa-envelope"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center text-gray-400 hover:bg-white/20 hover:text-white transition-colors">
                <i className="fa-solid fa-phone"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">培训项目</h3>
            <ul className="space-y-3">
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">外汇培训</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">交易系统</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">职业发展</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">收益分成</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">常见问题</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">关于我们</h3>
            <ul className="space-y-3">
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">平台简介</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">师资团队</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">合作伙伴</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">学员案例</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">联系方式</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">帮助中心</h3>
            <ul className="space-y-3">
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">申请条件</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">培训流程</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">常见问题</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">隐私政策</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">服务条款</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 汇刃. 保留所有权利。
          </p>
          <div className="flex space-x-6">
            <Link to="#" className="text-gray-400 hover:text-white text-sm transition-colors">隐私政策</Link>
            <Link to="#" className="text-gray-400 hover:text-white text-sm transition-colors">服务条款</Link>
            <Link to="#" className="text-gray-400 hover:text-white text-sm transition-colors">联系我们</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;