import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Announcements = () => {
  const { language } = useLanguage();
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/announcements')
      .then(res => {
        if (!res.ok) throw new Error('Backend not ok');
        return res.json();
      })
      .then(data => setAnnouncements(data))
      .catch(err => {
         console.log('Backend not available, using mock data', err);
         setAnnouncements([
           {
             id: 1, 
             title_en: 'Panchayat Meeting', 
             title_ml: 'പഞ്ചായത്ത് യോഗം', 
             content_en: 'Gram Sabha meeting will be held on 15th of this month at Panchayat Hall.', 
             content_ml: 'ഈ മാസം 15ന് പഞ്ചായത്ത് ഹാളിൽ ഗ്രാമസഭ യോഗം നടക്കും.',
             created_at: new Date().toISOString()
           }
         ]);
      });
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {language === 'en' ? 'Announcements' : 'അറിയിപ്പുകൾ'}
      </h1>
      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="font-bold text-lg text-green-700 mb-2">
              {language === 'en' ? announcement.title_en : announcement.title_ml}
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {language === 'en' ? announcement.content_en : announcement.content_ml}
            </p>
            <p className="text-xs text-gray-400 mt-4">
              {new Date(announcement.created_at).toLocaleDateString()}
            </p>
          </div>
        ))}
        {announcements.length === 0 && (
          <p className="text-center text-gray-500 mt-10">No announcements.</p>
        )}
      </div>
    </div>
  );
};

export default Announcements;
