import React, { useState, useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { ThemeContext } from '@/contexts/themeContext';
import { toast } from 'sonner';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // 使用默认值以避免context未提供时的错误
  const authContext = useContext(AuthContext);
  const themeContext = useContext(ThemeContext);
  
  const isAuthenticated = authContext?.isAuthenticated || false;
  const logout = authContext?.logout || (() => {});
  const user = authContext?.user || { name: null, email: null, avatar: null };
  const toggleTheme = themeContext?.toggleTheme || (() => {});const isDark = themeContext?.isDark || true;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = () => {
    // 模拟登录
    toast.success('已登录');
  };

  const handleSignup = () => {
    // 模拟注册
    toast.success('注册成功');
  };

  const handleLogout = () => {
    logout();
    toast.success('已登出');
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0f172a]/90 backdrop-blur-md shadow-lg py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <div className="w-10 h-10 bg-gradient-primary flex items-center justify-center mr-3">
                <i className="fa-solid fa-blade-runner text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold">明<span className="text-gradient">DAO</span></span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/features" className="text-gray-300 hover:text-white transition-colors">核心优势</Link>
            <Link to="/how-it-works" className="text-gray-300 hover:text-white transition-colors">职业路径</Link>
            <Link to="/testimonials" className="text-gray-300 hover:text-white transition-colors">学员反馈</Link>
            <Link to="/faq" className="text-gray-300 hover:text-white transition-colors">常见问题</Link>
            
            <button 
              onClick={toggleTheme}
              className="p-2 bg-white/10 hover:bg-white/20 transition-colors"
              aria-label={isDark ? "切换到亮色模式" : "切换到暗色模式"}
            >
              <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} text-gray-200`}></i>
            </button>

            {!isAuthenticated ? (
              <>
                <button 
                  onClick={handleLogin}
                  className="px-4 py-2 text-white bg-transparent border border-white/20 hover:bg-white/10 transition-colors"
                >
                  登录
                </button>
                <button 
                  onClick={handleSignup}
                  className="px-4 py-2 bg-gradient-primary hover:opacity-90 text-white transition-all"
                >
                  预约面试
                </button>
              </>
            ) : (
              <div className="relative group">
                <button className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-white/20 flex items-center justify-center overflow-hidden">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name || '用户头像'} className="w-full h-full object-cover" />
                    ) : (
                      <i className="fa-solid fa-user text-white"></i>
                    )}
                  </div>
                  <span className="text-white">{user.name || '用户'}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-[#1e293b] shadow-xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="py-2">
                    <Link to="/dashboard" className="block px-4 py-2 text-gray-200 hover:bg-white/10 transition-colors">
                      交易系统
                    </Link>
                    <Link to="/settings" className="block px-4 py-2 text-gray-200 hover:bg-white/10 transition-colors">
                      个人设置
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-gray-200 hover:bg-white/10 transition-colors"
                    >
                      登出
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button 
              onClick={toggleTheme}
              className="p-2 bg-white/10 hover:bg-white/20 transition-colors mr-2"
              aria-label={isDark ? "切换到亮色模式" : "切换到暗色模式"}
            >
              <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} text-gray-200`}></i>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="打开菜单"
            >
              <i className="fa-solid fa-bars text-gray-200"></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <Link 
              to="/features" 
              className="block px-4 py-2 text-gray-200 hover:bg-white/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              核心优势
            </Link>
            <Link 
              to="/how-it-works" 
              className="block px-4 py-2 text-gray-200 hover:bg-white/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              职业路径
            </Link>
            <Link 
              to="/testimonials" 
              className="block px-4 py-2 text-gray-200 hover:bg-white/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              学员反馈
            </Link>
            <Link 
              to="/faq" 
              className="block px-4 py-2 text-gray-200 hover:bg-white/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              常见问题
            </Link>
            
            {!isAuthenticated ? (
              <>
                <button 
                  onClick={() => {
                    handleLogin();
                    setIsOpen(false);
                  }}
                  className="w-full mt-2 px-4 py-2 text-white bg-transparent border border-white/20 hover:bg-white/10 transition-colors"
                >
                  登录
                </button>
                <button 
                  onClick={() => {
                    handleSignup();
                    setIsOpen(false);
                  }}
                  className="w-full mt-2 px-4 py-2 bg-gradient-primary hover:opacity-90 text-white transition-all"
                >
                  预约面试
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/dashboard" 
                  className="block px-4 py-2 text-gray-200 hover:bg-white/10 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  交易系统
                </Link>
                <Link 
                  to="/settings" 
                  className="block px-4 py-2 text-gray-200 hover:bg-white/10 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  个人设置
                </Link>
                <button 
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="w-full px-4 py-2 text-gray-200 hover:bg-white/10 transition-colors"
                >
                  登出
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;