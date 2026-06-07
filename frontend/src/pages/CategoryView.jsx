import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import WorkerCard from '../components/WorkerCard';
import { useLanguage } from '../context/LanguageContext';

const CategoryView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [workers, setWorkers] = useState([]);
  const [categoryName, setCategoryName] = useState({ en: '', ml: '' });

  useEffect(() => {
    fetch(`http://localhost:5000/api/workers?category=${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Backend not ok');
        return res.json();
      })
      .then(data => {
        setWorkers(data);
        if (data.length > 0) {
          setCategoryName({
            en: data[0].category_name_en,
            ml: data[0].category_name_ml,
          });
        }
      })
      .catch(err => {
         console.log('Backend not available, using mock data', err);
         setWorkers([
           {
             id: 1, name: 'Rahul K', category_name_en: 'Electrician', category_name_ml: 'ഇലക്ട്രീഷ്യൻ',
             area: 'Ward 1', rating: 4.5, image_url: 'https://i.pravatar.cc/150?u=rahul'
           }
         ]);
         setCategoryName({ en: 'Electrician', ml: 'ഇലക്ട്രീഷ്യൻ' });
      });
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-green-600 text-white p-4 sticky top-0 z-10 shadow-md flex items-center">
        <button onClick={() => navigate(-1)} className="mr-4 p-2 -ml-2 active:bg-green-700 rounded-full">
          <ChevronLeft size={28} />
        </button>
        <h1 className="text-xl font-semibold">
          {language === 'en' ? categoryName.en : categoryName.ml}
        </h1>
      </header>

      <div className="p-4">
        {workers.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            {language === 'en' ? 'No workers found.' : 'തൊഴിലാളികളെ കണ്ടെത്തിയില്ല.'}
          </p>
        ) : (
          workers.map((worker) => (
            <WorkerCard key={worker.id} worker={worker} />
          ))
        )}
      </div>
    </div>
  );
};

export default CategoryView;
