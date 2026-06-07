import React from 'react';
import { Phone, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Emergency = () => {
  const { language } = useLanguage();

  const emergencyContacts = [
    { title_en: 'Ambulance', title_ml: 'ആംബുലൻസ്', phone: '108' },
    { title_en: 'Police', title_ml: 'പോലീസ്', phone: '100' },
    { title_en: 'Fire Force', title_ml: 'ഫയർ ഫോഴ്സ്', phone: '101' },
    { title_en: 'Women Helpline', title_ml: 'വനിതാ ഹെൽപ്പ്‌ലൈൻ', phone: '1091' },
    { title_en: 'Panchayat Office', title_ml: 'പഞ്ചായത്ത് ഓഫീസ്', phone: '0471-2345678' }
  ];

  return (
    <div className="p-4">
      <div className="flex items-center space-x-2 mb-6">
        <AlertTriangle className="text-red-500" size={28} />
        <h1 className="text-2xl font-bold text-gray-800">
          {language === 'en' ? 'Emergency Contacts' : 'അടിയന്തര നമ്പറുകൾ'}
        </h1>
      </div>

      <div className="space-y-4">
        {emergencyContacts.map((contact, index) => (
          <div key={index} className="bg-white p-4 rounded-2xl shadow-sm border border-red-50 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-lg text-gray-800">
                {language === 'en' ? contact.title_en : contact.title_ml}
              </h2>
              <p className="text-red-600 font-bold tracking-wider">{contact.phone}</p>
            </div>
            <a
              href={`tel:${contact.phone}`}
              className="bg-red-100 p-4 rounded-full text-red-600 active:bg-red-200 transition-colors"
            >
              <Phone size={24} className="fill-current" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Emergency;
