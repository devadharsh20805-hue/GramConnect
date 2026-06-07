import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Phone, MessageCircle, MapPin, Star, Briefcase } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const WorkerProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [worker, setWorker] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/workers/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Backend not ok');
        return res.json();
      })
      .then(data => setWorker(data))
      .catch(err => {
         console.log('Backend not available, using mock data', err);
         setWorker({
            id: 1, name: 'Rahul K', category_name_en: 'Electrician', category_name_ml: 'ഇലക്ട്രീഷ്യൻ',
            phone: '9876543210', whatsapp: '9876543210', experience_years: 5, area: 'Ward 1, Junction',
            rating: 4.5, description_en: 'Expert in home wiring and appliance repair.',
            description_ml: 'വീട്ടു വയറിംഗും ഉപകരണങ്ങൾ നന്നാക്കുന്നതിലും വിദഗ്ദ്ധൻ.',
            image_url: 'https://i.pravatar.cc/300?u=rahul'
         });
      });
  }, [id]);

  if (!worker) return <div className="p-4 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-white">
      <header className="relative h-64 bg-slate-100">
        <img 
          src={worker.image_url || `https://i.pravatar.cc/300?u=${worker.id}`} 
          alt={worker.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/50 to-transparent">
          <button onClick={() => navigate(-1)} className="text-white p-2 -ml-2 active:bg-black/20 rounded-full">
            <ChevronLeft size={28} />
          </button>
        </div>
      </header>

      <div className="px-6 py-6 rounded-t-3xl -mt-6 bg-white relative z-10 shadow-[0_-8px_16px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-end mb-2">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{worker.name}</h1>
            <p className="text-lg text-green-600 font-medium mt-1">
              {language === 'en' ? worker.category_name_en : worker.category_name_ml}
            </p>
          </div>
          <div className="flex flex-col items-center bg-green-50 px-3 py-1 rounded-xl">
            <Star className="text-yellow-400 fill-current mb-1" size={20} />
            <span className="font-bold text-gray-800">{worker.rating}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-6">
          <div className="flex items-center text-gray-600 bg-slate-50 px-3 py-2 rounded-lg">
            <MapPin size={18} className="mr-2 text-gray-400" />
            <span className="text-sm font-medium">{worker.area}</span>
          </div>
          <div className="flex items-center text-gray-600 bg-slate-50 px-3 py-2 rounded-lg">
            <Briefcase size={18} className="mr-2 text-gray-400" />
            <span className="text-sm font-medium">
              {worker.experience_years} {language === 'en' ? 'Years Exp.' : 'വർഷത്തെ പരിചയം'}
            </span>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            {language === 'en' ? 'About' : 'വിവരണം'}
          </h2>
          <p className="text-gray-600 leading-relaxed">
            {language === 'en' ? worker.description_en : worker.description_ml}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4">
          <a
            href={`tel:${worker.phone}`}
            className="w-full bg-green-600 text-white py-4 rounded-2xl flex items-center justify-center space-x-2 text-lg font-semibold shadow-lg shadow-green-200 active:bg-green-700 transition-colors"
          >
            <Phone size={24} />
            <span>{language === 'en' ? 'Call Now' : 'വിളിക്കുക'}</span>
          </a>
          
          {worker.whatsapp && (
            <a
              href={`https://wa.me/91${worker.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] text-white py-4 rounded-2xl flex items-center justify-center space-x-2 text-lg font-semibold shadow-lg shadow-green-100 active:bg-[#1ebd5a] transition-colors"
            >
              <MessageCircle size={24} />
              <span>{language === 'en' ? 'WhatsApp' : 'വാട്ട്‌സ്ആപ്പ്'}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkerProfile;
