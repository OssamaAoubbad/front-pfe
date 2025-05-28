import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, Settings, User } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth'; 

const UserMenu = () => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loggedOut, setLoggedOut] = useState(false);

  const { user, logout } = useAuth();


  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
  logout(); // nettoie le token, contexte, etc.
  setLoggedOut(true); // déclenche la redirection via useEffect
};
useEffect(() => {
  if (loggedOut) {
    navigate('/login');
  }
}, [loggedOut, navigate]);


  return (
    <div className="relative z-50" ref={userMenuRef}>
      <button
        onClick={() => setUserMenuOpen(!userMenuOpen)}
        className="flex items-center rounded-lg bg-gray-100 dark:bg-zinc-700 p-1.5 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-transform duration-200 transform hover:scale-105"
        aria-haspopup="true"
        aria-expanded={userMenuOpen}
        aria-label={t('openUserMenu')}
      >
        <span className="sr-only">{t('openUserMenu')}</span>
        <div className="flex items-center">
          <div className="h-7 w-7 rounded-full bg-blue-500 dark:bg-blue-600 flex items-center justify-center text-white overflow-hidden">
            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt={user.fullName || 'User'}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-sm font-medium">
                {user?.name?.charAt(0) || user?.fullName?.charAt(0) || 'U'}
              </span>
            )}
          </div>
          <ChevronDown className="ml-1 h-4 w-4 text-gray-500 dark:text-gray-400" />
        </div>
      </button>

      {userMenuOpen && (
        <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white dark:bg-zinc-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none divide-y divide-gray-100 dark:divide-zinc-700 z-50">
          <div className="px-4 py-3">
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {user.fullName}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {user.email}
            </p>
            <div className="mt-2">
              <span className="inline-flex items-center rounded-full bg-blue-100 dark:bg-blue-900/30 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:text-blue-300">
                {user.roles?.map(role => role?.name).join(', ') || 'Chercheur'}
              </span>
            </div>
          </div>
          <div className="py-1">
            <a
              href="#"
              className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-700"
              onClick={(e) => {
                e.preventDefault();
                navigate('/profile');
                setUserMenuOpen(false);
              }}
            >
              <User className="mr-3 h-5 w-5 text-gray-400" />
              {t('header.profile')}
            </a>

            <a
              href="#"
              className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-700"
              onClick={(e) => {
                e.preventDefault();
                navigate('/settings');
                setUserMenuOpen(false);
              }}
            >
              <Settings className="mr-3 h-5 w-5 text-gray-400" />
              {t('header.settings')}
            </a>

            <button
  type="button"
  onClick={() => {
    handleLogout();
    setUserMenuOpen(false);
  }}
  className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 w-full text-left hover:bg-gray-100 dark:hover:bg-zinc-700"
>
  <LogOut className="mr-3 h-5 w-5 text-gray-400" />
  {t('header.logout')}
</button>

          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
