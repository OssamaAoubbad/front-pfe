import React, { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { useAuth } from '../../hooks/useAuth';
import { useDarkMode } from '../../hooks/useDarkMode';

import Header from './Header';
import Footer from './Footer';
import AcademicSidebar from './Sidebar';
import MobileSidebar from './Sidebar/MobileSidebar';
import QuickActions from './QuickActions';
import Loader from '../common/Loader';
import TutorialTooltip from '../common/TutorialTooltip';
import { useEffect } from 'react';

const AcademicLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { darkMode } = useDarkMode();
  const { t, i18n } = useTranslation();
  const { user, isLoading, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Direction des styles pour RTL/LTR
  const directionClass = i18n.language === 'ar' ? 'rtl-content' : '';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (isLoading) {
    return <Loader message={t('loading')} />;
  }

  
useEffect(() => {
  if (!isLoading && !user) {
    navigate('/login');
  }
}, [isLoading, user, navigate]);

  return (
    <div className={`flex h-screen bg-gray-50 dark:bg-zinc-900 transition-colors duration-200 ${directionClass}`}>
      {/* Sidebar for desktop */}
      <div className="hidden md:flex">
        <AcademicSidebar user={user} />
      </div>
      
      {/* Mobile sidebar overlay */}
      <MobileSidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        user={user} 
      />
      
      {/* Main content area */}
      <div className="flex flex-1 flex-col">
        <Header 
          user={user} 
          onOpenSidebar={() => setSidebarOpen(true)}
          onLogout={handleLogout}
        />
  
        {/* Page content - utilise Outlet de React Router v6 */}
        <main className="flex-1 overflow-y-auto bg-gray-100 dark:bg-zinc-900 transition-colors duration-200 relative z-10">
          <Outlet />
          <Footer />
        </main>
      </div>
      
      {/* Quick Actions */}
      <QuickActions />
      
      {/* Tour Guide Tooltip - conditional rendering */}
      {user.showTutorial && (
        <TutorialTooltip 
          onDismiss={() => {/* Logic to dismiss tutorial */}} 
          onStartTour={() => {/* Logic to start tutorial */}}
        />
      )}
    </div>
  );
};

export default AcademicLayout;