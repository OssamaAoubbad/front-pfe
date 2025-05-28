
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { format, formatDistance } from 'date-fns';
import { fr } from 'date-fns/locale';
import publicationApi from '@/services/api/publications.service';
import { useAuth } from '../../hooks/useAuth';

// Composants fictifs - à remplacer par vos propres imports si nécessaire
const Tooltip = ({ children, content }) => (
  <div className="group relative inline-block">
    {children}
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 text-xs text-white bg-gray-900 dark:bg-gray-800 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap before:content-[''] before:absolute before:left-1/2 before:top-full before:-translate-x-1/2 before:border-4 before:border-transparent before:border-t-gray-900 dark:before:border-t-gray-800 z-10">
      {content}
    </div>
  </div>
);

const PublicationsList = () => {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState('grid');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [publicationToDelete, setPublicationToDelete] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const navigate = useNavigate();
    const { isAuthenticated, user, isLoading } = useAuth();



const [currentUser] = useState(() => {
  try {
    const storedUser =
      localStorage.getItem('user') || sessionStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    console.error("Erreur lors du parsing de l'utilisateur :", error);
    return null;
  }
});

const isValidDate = (date) => {
  return date instanceof Date && !isNaN(date.getTime());
};
  // Fonction pour récupérer les publications
  const fetchPublications = useCallback(async (refreshing = false) => {
    if (!currentUser) {
      setError("Utilisateur non connecté");
      setLoading(false);
      return;
    }

    try {
      refreshing ? setIsRefreshing(true) : setLoading(true);
      const response = await publicationApi.getUserPublications(currentUser.id);
      
      if (response.success) {
        setPublications(response.data);
        setError(null);
      } else {
        setError(response.error || 'Erreur lors du chargement des publications');
      }
    } catch (err) {
      setError('Erreur serveur ou réseau',err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [currentUser]);

  // Chargement initial des publications
  useEffect(() => {
    fetchPublications();
  }, [fetchPublications]);

  // Filtrage et tri des publications
  const filteredPublications = useMemo(() => {
    let filtered = [...publications];
    
    // Filtre par statut
    if (filterStatus !== 'all') {
      filtered = filtered.filter(pub => pub.status === filterStatus);
    }
    
    // Filtre par recherche
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(pub => 
        pub.title?.toLowerCase().includes(search) ||
        pub.description?.toLowerCase().includes(search) ||
        pub.tags?.some(tag => tag.toLowerCase().includes(search))
      );
    }
    return filtered.sort((a, b) => {
  const dateA = new Date(a.createdAt);
  const dateB = new Date(b.createdAt);

  if (!isValidDate(dateA) || !isValidDate(dateB)) return 0;

  switch(sortBy) {
    case 'oldest':
      return dateA - dateB;
    case 'title':
      return a.title.localeCompare(b.title);
    case 'status':
      return a.status.localeCompare(b.status);
    case 'recent':
    default:
      return dateB - dateA;
  }
});
    // Tri
  /*
    return filtered.sort((a, b) => {
      switch(sortBy) {
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'title':
          return a.title.localeCompare(b.title);
        case 'status':
          return a.status.localeCompare(b.status);
        case 'recent':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });*/
  }, [publications, searchTerm, sortBy, filterStatus]);

  // Gérer la suppression d'une publication
  const handleDeletePublication = async (id) => {
    try {
      setLoading(true);
      const response = await publicationApi.deletePublication(id);
      
      if (response.success) {
        setPublications(prev => prev.filter(pub => pub.id !== id));
        // Notification succès
        showNotification('Publication supprimée avec succès', 'success');
      } else {
        // Notification erreur
        showNotification(response.error || 'Erreur lors de la suppression', 'error');
      }
    } catch {
      // Notification erreur
      showNotification('Erreur serveur lors de la suppression', 'error');
    } finally {
      setLoading(false);
      closeDeleteConfirm();
    }
  };

  // Fonction fictive pour afficher une notification
  const showNotification = (message, type) => {
    console.log(`Notification ${type}: ${message}`);
    // Implémentez votre système de notification ici
  };

  // Ouvrir la confirmation de suppression
  const openDeleteConfirm = (publication) => {
    setPublicationToDelete(publication);
    setIsDeleteConfirmOpen(true);
  };

  // Fermer la confirmation de suppression
  const closeDeleteConfirm = () => {
    setPublicationToDelete(null);
    setIsDeleteConfirmOpen(false);
  };

  // Composant de carte de publication avec design riche
  const PublicationCard = ({ publication }) => {
   // const dateFormatted = format(new Date(publication.createdAt), 'dd MMM yyyy', { locale: fr });
    //const timeAgo = formatDistance(new Date(publication.createdAt), new Date(), { addSuffix: true, locale: fr });
    const createdAtDate = new Date(publication.createdAt);
const dateFormatted = isValidDate(createdAtDate)
  ? format(createdAtDate, 'dd MMM yyyy', { locale: fr })
  : 'Date inconnue';

const timeAgo = isValidDate(createdAtDate)
  ? formatDistance(createdAtDate, new Date(), { addSuffix: true, locale: fr })
  : 'Inconnu';
    return (
      <div className="group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full border border-gray-200 dark:border-gray-700">
        {/* Bannière d'image avec overlay pour le statut */}
        <div className="relative h-48 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10"></div>
          <img 
            src={publication.coverImage || 'https://via.placeholder.com/500x300?text=Publication'} 
            alt={publication.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute top-4 right-4 z-20">
            <span 
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                publication.status === 'published' 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/70 dark:text-green-200' 
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-900/70 dark:text-amber-200'
              }`}
            >
              <span className={`mr-1.5 w-2 h-2 rounded-full ${
                publication.status === 'published' ? 'bg-green-500' : 'bg-amber-500'
              }`}></span>
              {publication.status === 'published' ? 'Publié' : 'Brouillon'}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 right-4 z-20">
            <h3 className="text-white text-xl font-bold line-clamp-2 drop-shadow-md">
              {publication.title}
            </h3>
          </div>
        </div>
        
        {/* Corps de la carte */}
        <div className="flex-grow p-4">
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
            {publication.description || "Aucune description disponible pour cette publication."}
          </p>
          
          {/* Tags */}
          {publication.tags && publication.tags.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-1.5">
              {publication.tags.slice(0, 3).map((tag, index) => (
                <span 
                  key={index} 
                  className="inline-block px-2 py-1 text-xs font-medium rounded-md bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300"
                >
                  {tag}
                </span>
              ))}
              {publication.tags.length > 3 && (
                <Tooltip content={publication.tags.slice(3).join(', ')}>
                  <span className="inline-block px-2 py-1 text-xs font-medium rounded-md bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 cursor-help">
                    +{publication.tags.length - 3}
                  </span>
                </Tooltip>
              )}
            </div>
          )}
          
          {/* Date de création */}
          <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <Tooltip content={dateFormatted}>
              <span>{timeAgo}</span>
            </Tooltip>
          </div>
        </div>
        
        {/* Actions */}
        <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/80 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <button 
            onClick={() => openDeleteConfirm(publication)}
            className="p-2 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
            aria-label="Supprimer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
          
          <div className="flex space-x-2">
            <button 
              onClick={() =>     navigate(`/publications/edit/${publication.id}`)
}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Modifier
            </button>
            
            <Link 
              to={`/publications/${publication.id}`}
/*               target="_blank"
 */              className="inline-flex items-center px-3 py-1.5 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Visualiser
            </Link>
          </div>
        </div>
        
        {/* Badge de vues/statistiques */}
        {publication.views && (
          <div className="absolute top-4 left-4 z-20">
            <Tooltip content="Nombre de vues">
              <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-black/60 text-white backdrop-blur-sm rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {publication.views}
              </span>
            </Tooltip>
          </div>
        )}
      </div>
    );
  };

  // Composant de ligne pour le mode liste
  const PublicationRow = ({ publication }) => {
    return (
      <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/70 transition-colors">
        <td className="px-4 py-3 whitespace-nowrap">
          <div className="flex items-center">
            <div className="h-10 w-10 flex-shrink-0 mr-3">
              <img 
                className="h-10 w-10 rounded-md object-cover" 
                src={publication.coverImage || 'https://via.placeholder.com/40?text=P'} 
                alt=""
              />
            </div>
            <div className="truncate max-w-xs">
              <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {publication.title}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {publication.description || "Aucune description"}
              </div>
            </div>
          </div>
        </td>
        <td className="px-4 py-3 whitespace-nowrap">
          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
            publication.status === 'published' 
              ? 'bg-green-100 text-green-800 dark:bg-green-900/70 dark:text-green-200' 
              : 'bg-amber-100 text-amber-800 dark:bg-amber-900/70 dark:text-amber-200'
          }`}>
            {publication.status === 'published' ? 'Publié' : 'Brouillon'}
          </span>
        </td>
        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
          {isValidDate(new Date(publication.createdAt))
  ? format(new Date(publication.createdAt), 'dd/MM/yyyy', { locale: fr })
  : 'N/A'}
          
        </td>
        <td className="px-4 py-3 whitespace-nowrap">
          <div className="flex items-center space-x-2">
            <button
              onClick={() =>     navigate(`/publications/edit/${publication.id}`)}
              // Utilisez history.push() pour naviguer


              className="p-1.5 text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              aria-label="Modifier"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <Link
              to={`/publications/${publication.id}`}
              //target="_blank"
              className="p-1.5 text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              aria-label="Visualiser"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </Link>
            <button
              onClick={() => openDeleteConfirm(publication)}
              className="p-1.5 text-gray-700 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400 transition-colors"
              aria-label="Supprimer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </td>
      </tr>
    );
  };

  // Composant pour l'état vide
  const EmptyState = () => (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-500 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Aucune publication disponible</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
        Vous n'avez pas encore créé de publications. Commencez par en créer une nouvelle ou importez-en depuis des sources externes.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={ ()=>   navigate('/publications/new')} // Utilisez history.push() pour naviguer
          className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Créer une publication
        </button>
        <button
          onClick={  ()=> navigate('/publications/import')} // Utilisez history.push() pour naviguer
          className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          Importer une publication
        </button>
      </div>
    </div>
  );

  // Composant de barre d'état de chargement (skeleton) pour les cartes
  const CardSkeleton = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-200 dark:border-gray-700 h-full animate-pulse">
      <div className="h-48 bg-gray-200 dark:bg-gray-700"></div>
      <div className="p-4">
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-3"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/5 mb-4"></div>
        <div className="flex gap-2 mb-4">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
        </div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
      </div>
      <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/80 border-t border-gray-200 dark:border-gray-700 flex justify-between">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-8"></div>
        <div className="flex space-x-2">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
        </div>
      </div>
    </div>
  );

  // Composant de confirmation de suppression
  const DeleteConfirmationModal = () => {
    if (!isDeleteConfirmOpen || !publicationToDelete) return null;
    
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
        <div 
          className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4 overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Confirmer la suppression</h3>
          </div>
          <div className="px-6 py-4">
            <p className="text-gray-700 dark:text-gray-300">
              Êtes-vous sûr de vouloir supprimer la publication <span className="font-medium">{publicationToDelete.title}</span> ? Cette action est irréversible.
            </p>
          </div>
          <div className="px-6 py-3 bg-gray-50 dark:bg-gray-800/80 flex justify-end space-x-3">
            <button
              className="px-4 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onClick={closeDeleteConfirm}
            >
              Annuler
            </button>
            <button
              className="px-4 py-2 rounded-md text-white bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 transition-colors"
              onClick={() => publicationToDelete && handleDeletePublication(publicationToDelete.id)}
            >
              Supprimer
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-12">
      {/* Barre d'en-tête avec ombre portée et effets de verre */}
      <div className="sticky top-0 z-10 backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-blue-600 dark:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6" />
              </svg>
              Mes Publications
              {isRefreshing && (
                <svg className="ml-3 animate-spin h-5 w-5 text-blue-600 dark:text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
            </h1>

            {/* Barre d'actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <input
                  type="text"
                  placeholder="Rechercher une publication..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white transition-all"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 hover:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              <div className="flex gap-2">
                {/* Filtre par statut */}
                <div className="relative">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="appearance-none pl-3 pr-10 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">Tous</option>
                    <option value="published">Publiés</option>
                    <option value="draft">Brouillon</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                    </svg>
                  </div>
                </div>

                {/* Tri */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none pl-3 pr-10 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="recent">Plus récents</option>
                    <option value="oldest">Plus anciens</option>
                    <option value="title">Par titre</option>
                    <option value="status">Par statut</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                    </svg>
                  </div>
                </div>

                {/* Boutons d'affichage */}
                <div className="flex rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' 
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' 
                      : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
                    aria-label="Vue grille"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' 
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' 
                      : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
                    aria-label="Vue liste"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
                  </button>
                </div>

                {/* Bouton rafraîchir */}
                <button
                  onClick={() => fetchPublications(true)}
                  disabled={isRefreshing}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Rafraîchir"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>

                {/* Bouton nouvelle publication avec menu déroulant */}
                <div className="relative group">
                  <button
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                              onClick={() => navigate('/publications/new')}

                    aria-label="Créer une publication"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Nouvelle
                  </button>
                  <div className="absolute right-0 z-10 mt-1 w-56 origin-top-right rounded-md bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none divide-y divide-gray-100 dark:divide-gray-700 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 transform scale-95 group-hover:scale-100">
                    <div className="py-1">
                      <button
                        onClick={() => navigate('/publications/new')}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Créer une publication
                      </button>
                      <button
                        onClick={() => navigate('/publications/import')}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Importer une publication
                      </button>
                    </div>
                    <div className="py-1">
                      <button
                        onClick={() => navigate('/publications/templates')}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Utiliser un modèle
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Message d'erreur */}
        {error && (
          <div className="rounded-md bg-red-50 dark:bg-red-900/20 p-4 mb-6 border border-red-100 dark:border-red-800">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800 dark:text-red-200">Erreur</h3>
                <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                  <p>{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Affichage des publications */}
        {loading && publications.length === 0 ? (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
            : ""
          }>
            {viewMode === 'grid' ? (
              // Skeleton loader en mode grille
              Array(6).fill(0).map((_, i) => <CardSkeleton key={i} />)
            ) : (
              // Skeleton loader en mode liste
              <div className="bg-white dark:bg-gray-800 shadow-sm rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 animate-pulse">
                <div className="px-4 py-5 sm:p-6">
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-6"></div>
                  <div className="space-y-4">
                    {Array(5).fill(0).map((_, i) => (
                      <div key={i} className="flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="h-10 w-10 bg-gray-200 dark:bg-gray-700 rounded-md mr-3"></div>
                          <div>
                            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-40 mb-2"></div>
                            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-8"></div>
                          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-8"></div>
                          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-8"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : publications.length === 0 ? (
          <EmptyState />
        ) : filteredPublications.length === 0 ? (
          // Message aucun résultat de recherche
          <div className="flex flex-col items-center justify-center text-center py-12">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Aucun résultat trouvé</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Aucune publication ne correspond à votre recherche 
              {searchTerm && <span className="font-medium">"{searchTerm}"</span>}
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterStatus('all');
              }}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Effacer les filtres
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          // Mode grille
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPublications.map(publication => (
                <PublicationCard key={publication.id} publication={publication} />
              ))}
            </div>
            {/* Affichage du nombre de résultats */}
            <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">
              {filteredPublications.length === publications.length
                ? `${publications.length} publication${publications.length > 1 ? 's' : ''} au total`
                : `${filteredPublications.length} résultat${filteredPublications.length > 1 ? 's' : ''} sur ${publications.length} publication${publications.length > 1 ? 's' : ''}`}
            </div>
          </>
        ) : (
          // Mode liste
          <div className="bg-white dark:bg-gray-800 shadow-sm rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Publication
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Statut
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Date
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredPublications.map(publication => (
                    <PublicationRow key={publication.id} publication={publication} />
                  ))}
                </tbody>
              </table>
            </div>
            {/* Affichage du nombre de résultats */}
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-900/30 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
              {filteredPublications.length === publications.length
                ? `${publications.length} publication${publications.length > 1 ? 's' : ''} au total`
                : `${filteredPublications.length} résultat${filteredPublications.length > 1 ? 's' : ''} sur ${publications.length} publication${publications.length > 1 ? 's' : ''}`}
            </div>
          </div>
        )}
      </div>

      {/* Modal de confirmation de suppression */}
      <DeleteConfirmationModal />

      {/* Notification toast flottante (fictive) */}
      <div className="fixed bottom-4 right-4 z-50 max-w-md w-full transform transition-all duration-300 ease-in-out scale-0 opacity-0" id="toast-notification">
        {/* Contenu de la notification ici */}
      </div>
    </div>
  );
};

export default PublicationsList;
