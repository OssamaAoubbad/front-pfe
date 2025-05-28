// src/pages/publications/PublicationDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import publicationApi from '@/services/api/publications.service';
import AISummaryGenerator from './AISummaryGenerator';
import { 
  ArrowLeft, Edit, Trash2, FileText, Copy, 
  Calendar, Users, Book, Award, ExternalLink, Tag
} from 'lucide-react';

const PublicationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [publication, setPublication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    const fetchPublication = async () => {
      setLoading(true);
      try {
        const response = await publicationApi.getPublicationById(id);
        
        if (response.success) {
          setPublication(response.data);
          setError(null);
        } else {
          setError(response.error || 'Erreur lors du chargement de la publication');
        }
      } catch (err) {
        setError('Une erreur inattendue est survenue');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPublication();
  }, [id]);

  const handleSummaryUpdate = (newSummary) => {
    if (publication) {
      setPublication({
        ...publication,
        aiGeneratedSummary: newSummary
      });
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette publication ?')) {
      setLoading(true);
      try {
        const response = await publicationApi.deletePublication(id);
        
        if (response.success) {
          navigate('/publications');
        } else {
          setError(response.error || 'Erreur lors de la suppression');
          setLoading(false);
        }
      } catch (err) {
        setError('Une erreur inattendue est survenue lors de la suppression');
        setLoading(false);
        console.error(err);
      }
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      })
      .catch(err => {
        console.error('Erreur lors de la copie: ', err);
      });
  };

  if (loading && !publication) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loader-container">
          <div className="loader"></div>
          <p className="mt-4 text-gray-600">Chargement de la publication...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6 my-8 bg-red-50 border border-red-200 rounded-lg">
        <div className="flex items-center text-red-700 mb-4">
          <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path>
          </svg>
          <h2 className="text-lg font-semibold">Erreur</h2>
        </div>
        <p className="mb-4">{error}</p>
        <Link to="/publications" className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour à la liste
        </Link>
      </div>
    );
  }

  if (!publication) {
    return (
      <div className="max-w-4xl mx-auto p-6 my-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Publication non trouvée</h2>
        <Link to="/publications" className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour à la liste
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-sm rounded-lg overflow-hidden">
      {/* Header avec navigation et titre */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b">
        <div className="flex items-center text-sm text-gray-600 mb-4">
          <Link to="/publications" className="hover:text-blue-600 transition-colors flex items-center">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Publications
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-800">Détail</span>
        </div>
        
        <div className="flex justify-between items-start">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1 break-words max-w-3xl">
            {publication.title}
          </h1>
          
          <div className="flex space-x-2 shrink-0 ml-4">
            <Link 
              to={`/publications/${id}/edit`}
              className="inline-flex items-center px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
            >
              <Edit className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Modifier</span>
            </Link>
            <button 
              onClick={handleDelete}
              className="inline-flex items-center px-3 py-2 bg-white border border-red-500 text-red-500 text-sm rounded-md hover:bg-red-50 transition-colors"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Supprimer</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Corps principal avec métadonnées et contenu */}
      <div className="p-6">
        {/* Carte des métadonnées */}
        <div className="bg-gray-50 rounded-lg p-5 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {publication.authors && publication.authors.length > 0 && (
              <div className="flex items-start">
                <Users className="w-5 h-5 text-gray-500 mt-0.5 mr-2" />
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Auteurs</h3>
                  <p className="text-gray-800">{publication.authors.join(', ')}</p>
                </div>
              </div>
            )}
            
            {publication.journal && (
              <div className="flex items-start">
                <Book className="w-5 h-5 text-gray-500 mt-0.5 mr-2" />
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Journal</h3>
                  <p className="text-gray-800">{publication.journal}</p>
                </div>
              </div>
            )}
            
            {publication.conference && (
              <div className="flex items-start">
                <Award className="w-5 h-5 text-gray-500 mt-0.5 mr-2" />
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Conférence</h3>
                  <p className="text-gray-800">{publication.conference}</p>
                </div>
              </div>
            )}
            
            {publication.publicationDate && (
              <div className="flex items-start">
                <Calendar className="w-5 h-5 text-gray-500 mt-0.5 mr-2" />
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Date de publication</h3>
                  <p className="text-gray-800">
                    {new Date(publication.publicationDate).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            )}
            
            {publication.doi && (
              <div className="flex items-start">
                <ExternalLink className="w-5 h-5 text-gray-500 mt-0.5 mr-2" />
                <div>
                  <h3 className="text-sm font-medium text-gray-500">DOI</h3>
                  <a 
                    href={`https://doi.org/${publication.doi}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {publication.doi}
                  </a>
                </div>
              </div>
            )}
            
            {publication.externalSource && (
              <div className="flex items-start">
                <svg className="w-5 h-5 text-gray-500 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Source</h3>
                  <p className="text-gray-800">{publication.externalSource}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Section Résumé */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b pb-2">Résumé</h2>
          <div className="prose max-w-none">
            {publication.abstract_ ? (
              <p className="text-gray-700 leading-relaxed">{publication.abstract_}</p>
            ) : (
              <p className="text-gray-500 italic">Aucun résumé disponible</p>
            )}
          </div>
        </section>
        
        {/* Section Mots-clés */}
        {publication.keywords && publication.keywords.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b pb-2">Mots-clés</h2>
            <div className="flex flex-wrap gap-2">
              {publication.keywords.map((keyword, index) => (
                <span key={index} className="inline-flex items-center px-2.5 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                  <Tag className="w-3 h-3 mr-1" />
                  {keyword}
                </span>
              ))}
            </div>
          </section>
        )}
        
        {/* Section AI Summary Generator */}
        <section className="mb-8 bg-indigo-50 rounded-lg p-5">
          <AISummaryGenerator
            publicationId={parseInt(id)}
            initialSummary={publication.aiGeneratedSummary}
            onSummaryUpdate={handleSummaryUpdate}
          />
        </section>
        
        {/* Section PDF */}
        {publication.pdfUrl && (
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b pb-2">Document PDF</h2>
            <div className="flex space-x-4">
              <a 
                href={publication.pdfUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                <FileText className="w-5 h-5 mr-2" />
                Consulter le PDF
              </a>
              <button 
                onClick={() => copyToClipboard(publication.pdfUrl)}
                className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
              >
                <Copy className="w-5 h-5 mr-2" />
                Copier le lien
              </button>
            </div>
            {copySuccess && (
              <div className="mt-2 text-green-600 text-sm">
                Lien copié avec succès!
              </div>
            )}
          </section>
        )}
        
        {/* Section Citation */}
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b pb-2">Citation</h2>
          <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
            <p className="text-gray-700 font-mono text-sm mb-2">
              {publication.generateAPACitation || 'Citation APA non disponible'}
            </p>
            <button 
              className="inline-flex items-center px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 rounded transition-colors"
              onClick={() => copyToClipboard(publication.generateAPACitation)}
            >
              <Copy className="w-4 h-4 mr-1" />
              Copier la citation
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PublicationDetail;