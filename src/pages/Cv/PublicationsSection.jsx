import React, { useState, useEffect } from 'react';
import { 
  FileText, Search, Plus, ChevronLeft, 
  ExternalLink, Sparkles, Filter, CheckCircle2,
  ArrowUpNarrowWide, List, Grid2x2 
} from 'lucide-react';
// Import du service API pour rester cohérent avec les autres sections
import publicationApi from '../../services/api/publications.service';

const PublicationsSection = ({ selectedPublicationIds, onChange, onPrevious, onEnhanceContent }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [publications, setPublications] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPublications, setFilteredPublications] = useState([]);
  const [sortBy, setSortBy] = useState('date'); // date, title, journal
  const [filterBy, setFilterBy] = useState('all'); // all, articles, conferences, books
  const [viewMode, setViewMode] = useState('table'); // table, grid
  
  // Chargement de toutes les publications
  useEffect(() => {
    const fetchPublications = async () => {
      try {
        setIsLoading(true);
        // Utiliser le service API si disponible, sinon fallback axios
        const response = publicationApi 
          ? await publicationApi.getAllPublications()
          : await axios.get('/api/publications');
        
        const publicationsData = publicationApi ? response.data : response.data;
        setPublications(publicationsData);
        setFilteredPublications(publicationsData);
      } catch (error) {
        console.error('Erreur lors du chargement des publications:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchPublications();
  }, []);
  
  // Filtrage et tri des publications
  useEffect(() => {
    let filtered = publications;
    
    // Filtrage par recherche
    if (searchQuery !== '') {
      filtered = filtered.filter(
        pub => 
          pub.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
          pub.authors?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (pub.keywords && pub.keywords.some(keyword => 
            keyword.toLowerCase().includes(searchQuery.toLowerCase())
          )) ||
          (pub.abstract && pub.abstract.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (pub.journal && pub.journal.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (pub.conference && pub.conference.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    // Filtrage par type
    if (filterBy !== 'all') {
      filtered = filtered.filter(pub => {
        switch (filterBy) {
          case 'articles':
            return pub.type === 'article' || pub.journal;
          case 'conferences':
            return pub.type === 'conference' || pub.conference;
          case 'books':
            return pub.type === 'book' || pub.bookTitle;
          default:
            return true;
        }
      });
    }
    
    // Tri
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'journal':
          return (a.journal || a.conference || '').localeCompare(b.journal || b.conference || '');
        case 'date':
        default:
          return new Date(b.publicationDate || 0) - new Date(a.publicationDate || 0);
      }
    });
    
    setFilteredPublications(filtered);
  }, [searchQuery, publications, sortBy, filterBy]);
  
  // Gérer la sélection/désélection d'une publication
  const handleTogglePublication = (publicationId) => {
    if (selectedPublicationIds.includes(publicationId)) {
      onChange(selectedPublicationIds.filter(id => id !== publicationId));
    } else {
      onChange([...selectedPublicationIds, publicationId]);
    }
  };

  // Sélection/désélection de toutes les publications filtrées
  const handleSelectAll = () => {
    const allFilteredIds = filteredPublications.map(pub => pub.id);
    const hasAllSelected = allFilteredIds.every(id => selectedPublicationIds.includes(id));
    
    if (hasAllSelected) {
      // Désélectionner toutes les publications filtrées
      onChange(selectedPublicationIds.filter(id => !allFilteredIds.includes(id)));
    } else {
      // Sélectionner toutes les publications filtrées
      const newSelected = [...new Set([...selectedPublicationIds, ...allFilteredIds])];
      onChange(newSelected);
    }
  };

  // Suggestions IA pour sélection automatique (fonctionnalité optionnelle)
  const handleSmartSelection = async () => {
    if (!onEnhanceContent) return;
    
    try {
      const prompt = `Analyse ces publications et suggère les 5-8 plus pertinentes pour un CV académique:
      Publications: ${publications.map(p => `"${p.title}" (${p.journal || p.conference || 'N/A'})`).join(', ')}
      
      Critères: impact, pertinence, récence, prestige du journal/conférence
      Retourne: Liste des titres recommandés`;

      const suggestions = await onEnhanceContent('publications', prompt);
      if (suggestions) {
        // Parser les suggestions et sélectionner automatiquement
        const suggestedTitles = suggestions.split('\n').map(line => line.trim());
        const suggestedIds = publications
          .filter(pub => suggestedTitles.some(title => pub.title.includes(title.replace(/[^\w\s]/gi, ''))))
          .map(pub => pub.id);
        
        onChange([...new Set([...selectedPublicationIds, ...suggestiedIds])]);
      }
    } catch (error) {
      console.error('Erreur lors de la sélection intelligente:', error);
    }
  };
  
  // Formater la date de publication
  const formatDate = (dateString) => {
    if (!dateString) return 'Date non spécifiée';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } catch (e) {
      return dateString;
    }
  };

  // Obtenir le type de publication
  const getPublicationType = (publication) => {
    if (publication.journal) return 'Article';
    if (publication.conference) return 'Conférence';
    if (publication.bookTitle) return 'Livre';
    return 'Autre';
  };

  // Obtenir la couleur du badge selon le type
  const getTypeColor = (publication) => {
    const type = getPublicationType(publication);
    switch (type) {
      case 'Article': return 'bg-blue-100 text-blue-800';
      case 'Conférence': return 'bg-green-100 text-green-800';
      case 'Livre': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="pb-5 border-b border-gray-200 flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-indigo-500" />
            Publications
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Sélectionnez les publications à afficher sur votre CV
          </p>
        </div>
        <div className="flex gap-2">
          {onEnhanceContent && (
            <button
              onClick={handleSmartSelection}
              className="inline-flex items-center px-3 py-2 border border-purple-300 shadow-sm text-sm leading-4 font-medium rounded-md text-purple-700 bg-purple-50 hover:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
              <Sparkles className="-ml-0.5 mr-2 h-4 w-4" />
              Sélection IA
            </button>
          )}
          <a
            href="/publications/new"
            className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Plus className="-ml-0.5 mr-2 h-4 w-4" />
            Nouvelle publication
          </a>
        </div>
      </div>

      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-grow">
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                placeholder="Rechercher par titre, auteur, mot-clé, journal..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="block py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="all">Tous types</option>
              <option value="articles">Articles</option>
              <option value="conferences">Conférences</option>
              <option value="books">Livres</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="block py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="date">Trier par date</option>
              <option value="title">Trier par titre</option>
              <option value="journal">Trier par journal</option>
            </select>

            <div className="flex border border-gray-300 rounded-md">
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 ${viewMode === 'table' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-400'}`}
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 border-l border-gray-300 ${viewMode === 'grid' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-400'}`}
              >
                <Grid2x2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4 p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center text-sm text-gray-600">
          <CheckCircle2 className="h-4 w-4 mr-2 text-indigo-500" />
          <span className="font-medium">{selectedPublicationIds.length}</span>
          <span className="ml-1">publication{selectedPublicationIds.length !== 1 ? 's' : ''} sélectionnée{selectedPublicationIds.length !== 1 ? 's' : ''}</span>
          <span className="mx-2">•</span>
          <span>{filteredPublications.length} affichée{filteredPublications.length !== 1 ? 's' : ''}</span>
        </div>
        
        {filteredPublications.length > 0 && (
          <button
            onClick={handleSelectAll}
            className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
          >
            {filteredPublications.every(pub => selectedPublicationIds.includes(pub.id)) 
              ? 'Tout désélectionner' 
              : 'Tout sélectionner'}
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="py-12 flex justify-center">
          <svg className="animate-spin h-8 w-8 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      ) : filteredPublications.length === 0 ? (
        <div className="py-12 bg-gray-50 text-center rounded-lg">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune publication trouvée</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchQuery ? 'Aucun résultat pour cette recherche. Essayez avec d\'autres termes.' : 'Vous n\'avez pas encore ajouté de publications.'}
          </p>
        </div>
      ) : viewMode === 'table' ? (
        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                  Titre & Auteurs
                </th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 hidden md:table-cell">
                  Type & Journal
                </th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 hidden md:table-cell">
                  Date
                </th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredPublications.map((publication) => (
                <tr 
                  key={publication.id} 
                  className={`transition-colors ${selectedPublicationIds.includes(publication.id) ? 'bg-indigo-50' : 'hover:bg-gray-50'}`}
                >
                  <td className="py-4 pl-4 pr-3 text-sm sm:pl-6">
                    <div className="flex items-start">
                      <input
                        id={`publication-${publication.id}`}
                        name={`publication-${publication.id}`}
                        type="checkbox"
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mt-1 mr-3"
                        checked={selectedPublicationIds.includes(publication.id)}
                        onChange={() => handleTogglePublication(publication.id)}
                      />
                      <div className="flex-grow">
                        <div className="font-medium text-gray-900 leading-tight">{publication.title}</div>
                        <div className="text-gray-500 text-xs mt-1">{publication.authors}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-sm text-gray-500 hidden md:table-cell">
                    <div className="flex flex-col">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mb-1 ${getTypeColor(publication)}`}>
                        {getPublicationType(publication)}
                      </span>
                      <span className="text-xs">{publication.journal || publication.conference || '-'}</span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 hidden md:table-cell">
                    {formatDate(publication.publicationDate)}
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                    <a
                      href={`/publications/${publication.id}`}
                      className="text-indigo-600 hover:text-indigo-900 flex items-center justify-end"
                    >
                      <span className="mr-1">Voir</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        // Vue grille (grid)
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPublications.map((publication) => (
            <div 
              key={publication.id}
              className={`border rounded-lg p-4 transition-all cursor-pointer ${
                selectedPublicationIds.includes(publication.id) 
                  ? 'border-indigo-300 bg-indigo-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleTogglePublication(publication.id)}
            >
              <div className="flex items-start mb-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mt-1 mr-3"
                  checked={selectedPublicationIds.includes(publication.id)}
                  onChange={() => handleTogglePublication(publication.id)}
                />
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(publication)}`}>
                  {getPublicationType(publication)}
                </span>
              </div>
              <h4 className="font-medium text-gray-900 text-sm leading-tight mb-2">
                {publication.title}
              </h4>
              <p className="text-xs text-gray-500 mb-2">{publication.authors}</p>
              <p className="text-xs text-gray-400">
                {publication.journal || publication.conference} • {formatDate(publication.publicationDate)}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 pt-5 border-t border-gray-200 flex justify-between">
        <button
          type="button"
          onClick={onPrevious}
          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Précédent
        </button>
        <button
          type="button"
          onClick={() => window.scrollTo(0, 0)}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Terminer
        </button>
      </div>
    </div>
  );
};

export default PublicationsSection;