import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  LayoutDashboard, FileText, BookOpen, User, Globe, 
  Settings, HelpCircle, Users, Award
} from 'lucide-react';

const AcademicSidebar = ({ user }) => {
  const { t } = useTranslation();

  // Définition des liens de navigation
  const navLinks = [
    { path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: t('navigation.dashboard') },
    { path: '/publications', icon: <FileText className="w-5 h-5" />, label: t('navigation.publications') },
    { path: '/courses', icon: <BookOpen className="w-5 h-5" />, label: t('navigation.courses') },
    { path: '/cv', icon: <User className="w-5 h-5" />, label: t('navigation.cv') },
    { path: '/website', icon: <Globe className="w-5 h-5" />, label: t('navigation.website') }
  ];

  return (
    <div className="h-full w-64 flex flex-col bg-white dark:bg-zinc-800 border-r border-gray-200 dark:border-zinc-700 transition-colors duration-200">
      {/* Logo et titre */}
      <div className="px-4 py-5 flex items-center border-b border-gray-200 dark:border-zinc-700">
  <img
      src="/src/assets/images/logo_platforme.jpg"
      alt="AP"
      className="h-10 w-10 object-contain rounded"
    />        <div className="ml-3">
          <h1 className="text-lg font-semibold text-gray-900 dark:text-white">AcademicProfile</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">University Platform</p>
        </div>
      </div>
      
      {/* Profil utilisateur 
      <div className="px-4 py-5 border-b border-gray-200 dark:border-zinc-700">
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-full bg-blue-500 dark:bg-blue-600 flex items-center justify-center text-white overflow-hidden">
            {user.profileImage ? (
              <img src={user.profileImage} alt={user.fullName} className="h-full w-full object-cover" />
            ) : (
              <span className="text-lg font-medium">{user?.name?.charAt(0) || user?.fullName?.charAt(0) || 'U'}</span>
            )}
          </div>
          <div className="ml-3">
            <h2 className="text-sm font-medium text-gray-900 dark:text-white">{user.fullName}</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{user.email}</p>
          </div>
        </div>
      </div>*/}
      
      {/* Navigation principale */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center px-4 py-2.5 text-sm font-medium rounded-lg 
              ${isActive 
                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-700'}
              transition-colors duration-200
            `}
          >
            {item.icon}
            <span className="ml-3">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      
      {/* Section secondaire */}
      <div className="px-4 py-4 space-y-1 border-t border-gray-200 dark:border-zinc-700">
        <NavLink 
          to="/settings"
          className={({ isActive }) => `
            flex items-center px-4 py-2.5 text-sm font-medium rounded-lg 
            ${isActive 
              ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-700'}
            transition-colors duration-200
          `}
        >
          <Settings className="w-5 h-5" />
          <span className="ml-3">{t('navigation.settings')}</span>
        </NavLink>
        
        <NavLink 
          to="/help"
          className={({ isActive }) => `
            flex items-center px-4 py-2.5 text-sm font-medium rounded-lg 
            ${isActive 
              ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-700'}
            transition-colors duration-200
          `}
        >
          <HelpCircle className="w-5 h-5" />
          <span className="ml-3">{t('navigation.help')}</span>
        </NavLink>
      </div>
      
      {/* Pied de la barre latérale */}
      <div className="px-4 py-4 border-t border-gray-200 dark:border-zinc-700">
        <div className="text-xs text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} UCA</p>
          <p className="mt-1">v1.0.0</p>
        </div>
      </div>
    </div>
  );
};

export default AcademicSidebar;