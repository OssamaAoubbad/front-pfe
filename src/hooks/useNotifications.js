import { useState } from 'react';

export const useNotifications = () => {
  // Exemple de données de notification, à remplacer par un appel API réel
  const [notifications, setNotifications] = useState([
    { 
      id: 1, 
      type: 'citation', 
      title: 'Nouvelle citation', 
      message: 'Votre article "Intelligence Artificielle dans l\'Éducation" a été cité 2 fois.', 
      time: '2h', 
      read: false 
    },
    { 
      id: 2, 
      type: 'review', 
      title: 'Demande de révision', 
      message: 'Vous avez été invité à réviser un article pour la conférence ICAI 2024.', 
      time: '1j', 
      read: false 
    },
    { 
      id: 3, 
      type: 'reminder', 
      title: 'Rappel de soumission', 
      message: 'La date limite pour soumettre à EDUTECH 2025 est dans 3 jours.', 
      time: '6h', 
      read: true 
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead
  };
};