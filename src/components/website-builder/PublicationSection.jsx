// src/components/website-builder/preview-sections/PublicationsSection.jsx - Adapté pour utiliser publicationApi
import React, { useState, useEffect } from 'react';
import { 
  HiOutlineDocumentText, 
  HiOutlineExternalLink,
  
} from 'react-icons/hi';
import publicationApi from '../../services/api/publications.service';
import { useAuth } from '../../hooks/useAuth';

export default function PublicationsSection({ section, colors, typography }) {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  
  // Vérification des props pour éviter les erreurs
  const content = section?.content || {};
  const sectionTitle = section?.title || 'Publications';
  
  useEffect(() => {
    // Fonction pour charger les publications de l'enseignant
    const fetchPublications = async () => {
      if (!user || !user.id) {
        setLoading(false);
        setError("Aucun utilisateur connecté");
        return;
      }
      
      try {
        setLoading(true);
        
        // Utiliser le service API existant
        const result = await publicationApi.getUserPublications(user.id);
        
        if (result.success && Array.isArray(result.data)) {
          setPublications(result.data);
        } else {
          setError(result.error || "Impossible de charger les publications");
          setPublications(getDummyPublications());
        }
      } catch (err) {
        console.error("Erreur lors du chargement des publications:", err);
        setError("Une erreur est survenue lors du chargement des publications");
        
        // Publications de démo en cas d'erreur (pour la prévisualisation)
        setPublications(getDummyPublications());
      } finally {
        setLoading(false);
      }
    };
    
    fetchPublications();
  }, [user]);
  
  // Publications fictives pour la prévisualisation
  const getDummyPublications = () => {
    return [
      {
        id: 1,
        title: "Advances in Machine Learning for Academic Research",
        authors: `${user?.firstName || 'Prénom'} ${user?.lastName || 'Nom'}, A. Collaborateur, B. Chercheur`,
        journal: "Journal of Computer Science",
        year: new Date().getFullYear(),
        abstract: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod, nisl eget aliquam ultricies.",
        url: "#",
        doi: "10.1000/xyz123"
      },
      {
        id: 2,
        title: "Implementing Neural Networks for Educational Platforms",
        authors: `${user?.firstName || 'Prénom'} ${user?.lastName || 'Nom'}, C. Scientifique`,
        journal: "IEEE Transactions on Education",
        year: new Date().getFullYear() - 1,
        abstract: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        url: "#",
        doi: "10.1000/abc456"
      },
      {
        id: 3,
        title: "A Survey on Web Technologies for Academic Sites",
        authors: `${user?.firstName || 'Prénom'} ${user?.lastName || 'Nom'}, D. Expert, E. Professeur`,
        journal: "International Conference on Web Engineering",
        year: new Date().getFullYear() - 1,
        abstract: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
        url: "#",
        doi: "10.1000/def789"
      }
    ];
  };
  
  // Filtrer et trier les publications en fonction des paramètres de la section
  const getFilteredPublications = () => {
    let filtered = [...publications];
    
    // Limiter le nombre de publications affichées
    if (content.maxItems && content.maxItems > 0) {
      filtered = filtered.slice(0, content.maxItems);
    }
    
    // Trier par année (le plus récent d'abord)
    filtered.sort((a, b) => b.year - a.year);
    
    return filtered;
  };
  
  // Grouper les publications par année ou autre critère
  const getGroupedPublications = () => {
    const filtered = getFilteredPublications();
    
    if (content.groupBy === 'year') {
      const grouped = {};
      
      filtered.forEach(pub => {
        if (!grouped[pub.year]) {
          grouped[pub.year] = [];
        }
        grouped[pub.year].push(pub);
      });
      
      return grouped;
    }
    
    // Si pas de groupement ou autre critère non implémenté
    return { 'all': filtered };
  };
  
  // Rendu d'une publication
  const renderPublication = (pub) => {
    return (
      <div key={pub.id} className="border-b pb-4 mb-4">
        <h3 className="text-lg font-medium mb-1" style={{ color: colors?.primary }}>
          {pub.title}
        </h3>
        <p className="text-sm mb-2" style={{ color: colors?.secondary }}>
          {pub.authors}
        </p>
        <p className="text-sm text-gray-600">
          {pub.journal}, {pub.year}
        </p>
        
        {content.showAbstract && pub.abstract && (
          <p className="mt-2 text-sm text-gray-700">
            <span className="font-medium">Résumé:</span> {pub.abstract}
          </p>
        )}
        
        <div className="mt-2 flex space-x-3">
          {pub.url && (
            <a 
              href={pub.url} 
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs flex items-center"
              style={{ color: colors?.primary }}
            >
              <HiOutlineDocumentText className="w-4 h-4 mr-1" />
              PDF
            </a>
          )}
          
          {pub.doi && (
            <a 
              href={`https://doi.org/${pub.doi}`} 
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs flex items-center"
              style={{ color: colors?.primary }}
            >
              <HiOutlineExternalLink className="w-4 h-4 mr-1" />
              DOI
            </a>
          )}
        </div>
      </div>
    );
  };
  
  // Rendu des publications groupées
  const renderGroupedPublications = () => {
    const grouped = getGroupedPublications();
    const groupKeys = Object.keys(grouped).sort((a, b) => b - a); // Tri décroissant
    
    return groupKeys.map(key => (
      <div key={key} className="mb-6">
        {key !== 'all' && (
          <h3 className="text-xl mb-4 pb-2 border-b" style={{ color: colors?.primary }}>
            {key}
          </h3>
        )}
        
        {grouped[key].map(pub => renderPublication(pub))}
      </div>
    ));
  };
  
  if (loading) {
    return (
      <div className="py-10 px-6 text-center">
        <div className="animate-spin h-8 w-8 mx-auto border-2 border-gray-300 rounded-full border-t-blue-600"></div>
        <p className="mt-2 text-gray-500">Chargement des publications...</p>
      </div>
    );
  }
  
  return (
    <div className="py-10 px-6">
      <h2 className={`text-2xl ${typography?.headingWeight || 'font-bold'} mb-6 text-center`} style={{ color: colors?.primary }}>
        {sectionTitle}
      </h2>
      
      {error && (
        <div className="p-4 mb-4 bg-red-50 text-red-700 rounded-md">
          {error}
        </div>
      )}
      
      {publications.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-gray-500">Aucune publication trouvée.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {renderGroupedPublications()}
          
          {publications.length > (content.maxItems || 10) && (
            <div className="mt-6 text-center">
              <button 
                className="px-4 py-2 text-sm rounded-md"
                style={{ backgroundColor: colors?.secondary, color: 'white' }}
              >
                Voir toutes les publications
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}