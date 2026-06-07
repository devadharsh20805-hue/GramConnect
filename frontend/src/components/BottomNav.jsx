import React from 'react';
import { Home, Bell, Phone, Shield } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const BottomNav = () => {
  const location = useLocation();
  const { language } = useLanguage();

  const navItems = [
    { path: '/', icon: Home, label_en: 'Home', label_ml: 'ഹോം' },
    { path: '/announcements', icon: Bell, label_en: 'News', label_ml: 'വാർത്തകൾ' },
    { path: '/emergency', icon: Phone, label_en: 'Emergency', label_ml: 'എമർജൻസി' },
    { path: '/admin', icon: Shield, label_en: 'Admin', label_ml: 'അഡ്മിൻ' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                isActive ? 'text-green-600' : 'text-gray-500 hover:text-green-500'
              }`}
            >
              <Icon size={24} className={isActive ? 'fill-current' : ''} />
              <span className="text-[10px] font-medium">
                {language === 'en' ? item.label_en : item.label_ml}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
