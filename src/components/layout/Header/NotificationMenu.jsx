import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Bell, ExternalLink, BookOpen, Calendar, MessageSquare, Users } from 'lucide-react';
import { useNotifications } from '../../../hooks/useNotifications';

const NotificationsMenu = () => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notificationsRef = useRef(null);
  const { t } = useTranslation();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  useEffect(() => {
    function handleClickOutside(event) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'citation':
        return <ExternalLink className="h-5 w-5 text-amber-500" />;
      case 'review':
        return <BookOpen className="h-5 w-5 text-purple-500" />;
      case 'reminder':
        return <Calendar className="h-5 w-5 text-blue-500" />;
      case 'message':
        return <MessageSquare className="h-5 w-5 text-green-500" />;
      case 'collaboration':
        return <Users className="h-5 w-5 text-indigo-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="relative z-50" ref={notificationsRef}>
      <button 
        onClick={() => setNotificationsOpen(!notificationsOpen)}
        className="relative rounded-lg bg-gray-100 dark:bg-zinc-700 p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-transform duration-200 transform hover:scale-105"
      >
        <span className="sr-only">{t('header.notifications')}</span>
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white ring-2 ring-white dark:ring-zinc-800">{unreadCount}</span>
        )}
      </button>
      
      {notificationsOpen && (
        <div 
          className="absolute right-0 mt-2 w-80 origin-top-right rounded-md bg-white dark:bg-zinc-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none divide-y divide-gray-100 dark:divide-zinc-700 z-50"
          style={{ maxHeight: '80vh', overflowY: 'auto' }}
        >
          <div className="px-4 py-3 flex justify-between items-center">
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">{t('header.notifications')}</h3>
            {unreadCount > 0 && (
              <span className="text-xs text-white bg-blue-500 px-2 py-0.5 rounded-full">{unreadCount} {t('header.new')}</span>
            )}
          </div>
          
          {notifications.length > 0 ? (
            <div className="py-1 max-h-80 overflow-y-auto">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className={`
                    block px-4 py-3 text-sm 
                    ${!item.read ? 'bg-blue-50 dark:bg-blue-900/10' : ''} 
                    hover:bg-gray-100 dark:hover:bg-zinc-700
                  `}
                  onClick={() => markAsRead(item.id)}
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 pt-0.5">
                      <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-zinc-700 flex items-center justify-center">
                        {getNotificationIcon(item.type)}
                      </div>
                    </div>
                    <div className="ml-3 w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {item.message}
                      </p>
                      <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                        {t('notification.timeAgo', { time: item.time })}
                      </p>
                    </div>
                    {!item.read && (
                      <div className="ml-2 flex-shrink-0">
                        <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-6 text-center">
              <Bell className="mx-auto h-8 w-8 text-gray-400 dark:text-gray-500" />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{t('notification.empty')}</p>
            </div>
          )}
          
          <div className="py-1">
            <button
              onClick={() => {
                markAllAsRead();
                setNotificationsOpen(false);
              }}
              className="block w-full px-4 py-2 text-sm text-center text-blue-600 dark:text-blue-400 font-medium hover:bg-gray-100 dark:hover:bg-zinc-700"
            >
              {t('header.viewAll')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationsMenu;