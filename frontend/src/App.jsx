import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import CategoryView from './pages/CategoryView';
import WorkerProfile from './pages/WorkerProfile';
import AdminDashboard from './pages/AdminDashboard';
import Announcements from './pages/Announcements';
import Emergency from './pages/Emergency';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 pb-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:id" element={<CategoryView />} />
            <Route path="/worker/:id" element={<WorkerProfile />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/emergency" element={<Emergency />} />
          </Routes>
          <BottomNav />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
