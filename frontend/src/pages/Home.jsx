import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Zap, Wrench, Hammer, Paintbrush, Car, BrickWall, Flame, Fan, Sparkles, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const iconMap = {
  Zap: Zap,
  Wrench: Wrench,
  Hammer: Hammer,
  Paintbrush: Paintbrush,
  Car: Car,
  BrickWall: BrickWall,
  Flame: Flame,
  Fan: Fan,
  Broom: Sparkles,
};

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const { language, toggleLanguage } = useLanguage();

  useEffect(() => {
    // In a real app, fetch from backend. Here we use mock data for initial dev if backend is down.
    fetch('http://localhost:5000/api/categories')
      .then(res => {
        if (!res.ok) throw new Error('Backend not ok');
        return res.json();
      })
      .then(data => setCategories(data))
      .catch(err => {
         console.log('Backend not available, using mock data', err);
         setCategories([
            { id: 1, name_en: 'Electrician', name_ml: 'ഇലക്ട്രീഷ്യൻ', icon_name: 'Zap' },
            { id: 2, name_en: 'Plumber', name_ml: 'പ്ലമ്പർ', icon_name: 'Wrench' },
         ]);
      });
  }, []);

  return (
    <div className="p-4">
      <header className="flex justify-between items-center mb-6 pt-2">
        <div>
          <h1 className="text-2xl font-bold text-green-700">GramConnect</h1>
          <p className="text-sm text-gray-500">
            {language === 'en' ? 'Find local workers easily' : 'പ്രാദേശിക തൊഴിലാളികളെ എളുപ്പത്തിൽ കണ്ടെത്തുക'}
          </p>
        </div>
        <button onClick={toggleLanguage} className="p-2 bg-white rounded-full shadow-sm text-green-600">
          <Languages size={24} />
        </button>
      </header>

      <div className="relative mb-8">
        <input
          type="text"
          placeholder={language === 'en' ? "Search services or workers..." : "സേവനങ്ങൾ തിരയുക..."}
          className="w-full p-4 pl-12 rounded-2xl bg-white shadow-sm border border-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Search className="absolute left-4 top-4 text-gray-400" size={24} />
      </div>

      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        {language === 'en' ? 'Services' : 'സേവനങ്ങൾ'}
      </h2>
      
      <div className="grid grid-cols-3 gap-4">
        {categories.map((category) => {
          const IconComponent = iconMap[category.icon_name] || Zap;
          return (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl shadow-sm border border-gray-50 active:scale-95 transition-transform"
            >
              <div className="bg-green-50 p-3 rounded-full mb-2">
                <IconComponent size={28} className="text-green-600" />
              </div>
              <span className="text-xs text-center font-medium text-gray-700 line-clamp-2">
                {language === 'en' ? category.name_en : category.name_ml}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
