import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const WorkerCard = ({ worker }) => {
  const { language } = useLanguage();

  return (
    <Link to={`/worker/${worker.id}`} className="block">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center space-x-4 mb-4 active:scale-95 transition-transform">
        <img
          src={worker.image_url || `https://i.pravatar.cc/150?u=${worker.id}`}
          alt={worker.name}
          className="w-16 h-16 rounded-full object-cover shadow-sm border border-gray-50"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-gray-800">{worker.name}</h3>
          <p className="text-sm text-green-600 font-medium">
            {language === 'en' ? worker.category_name_en : worker.category_name_ml}
          </p>
          <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <MapPin size={14} className="text-gray-400" />
              <span>{worker.area}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star size={14} className="text-yellow-400 fill-current" />
              <span>{worker.rating}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default WorkerCard;
