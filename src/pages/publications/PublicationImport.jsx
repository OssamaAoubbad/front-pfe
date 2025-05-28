// components/publications/ImportPublication.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Search, Upload, Database, BookOpen, FileText, 
  Check, AlertCircle, Settings, Shield, Users, Zap, 
  RefreshCw, CheckCircle, XCircle, Clock, Info
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import publicationApi from '@/services/api/publications.service';

const ImportPublication = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  // États principaux
  const [activeTab, setActiveTab] = useState('orcid-profile');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  
  // États pour l'import ORCID sécurisé
  const [importStatus, setImportStatus] = useState(null);
  const [loadingStatus, setLoadingStatus] = useState(true);
  
  // États pour les imports ponctuels
  const [doi, setDoi] = useState('');
  const [halId, setHalId] = useState('');
  const [arxivId, setArxivId] = useState('');
  
  // État pour les résultats d'import
  const [importResult, setImportResult] = useState(null);

  // Charger le statut d'import au montage
  useEffect(() => {
    loadImportStatus();
  }, []);

  const loadImportStatus = async () => {
    setLoadingStatus(true);
    try {
      const result = await publicationApi.getImportStatus();
      if (result.success) {
        setImportStatus(result.data);
        // Si ORCID n'est pas configuré, basculer vers l'onglet configuration
        if (!result.canImportORCID) {
          setActiveTab('manual-import');
        }
      } else {
        console.error('Erreur de chargement du statut:', result.error);
      }
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoadingStatus(false);
    }
  };

  // Import ORCID sécurisé depuis le profil
  const handleORCIDProfileImport = async () => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    setImportResult(null);
    
    try {
      const result = await publicationApi.importFromORCIDProfile();
      
      if (result.success) {
        setImportResult(result.data);
        setSuccessMessage(
          `Import réussi ! ${result.totalImported} publications importées sur ${result.totalFound} trouvées.`
        );
        
        // Redirection après succès
        setTimeout(() => {
          navigate('/publications');
        }, 3000);
      } else if (result.needsConfiguration) {
        setError('Veuillez d\'abord configurer votre ORCID ID dans votre profil.');
        setActiveTab('configuration');
      } else {
        setError(result.error?.message || 'Erreur lors de l\'import ORCID');
      }
    } catch (err) {
      console.error('Erreur ORCID import:', err);
      setError('Erreur serveur lors de l\'import');
    } finally {
      setLoading(false);
    }
  };

  // Import ponctuel
  const handleManualImport = async (source, identifier) => {
    if (!identifier?.trim()) {
      setError('Veuillez saisir un identifiant valide');
      return;
    }
    
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    setImportResult(null);
    
    try {
      const result = await publicationApi.importPublication(source, identifier);
      
      if (result.success) {
        setImportResult(result.data);
        setSuccessMessage(`Publication importée avec succès depuis ${source}`);
        
        // Redirection vers la publication importée
        setTimeout(() => {
          if (result.data?.id) {
            navigate(`/publications/${result.data.id}`);
          } else {
            navigate('/publications');
          }
        }, 2000);
      } else if (result.shouldUseProfileImport) {
        setError('Pour ORCID, utilisez l\'import sécurisé depuis votre profil configuré.');
        setActiveTab('orcid-profile');
      } else {
        setError(result.error?.message || `Erreur lors de l'import depuis ${source}`);
      }
    } catch (err) {
      console.error('Erreur import manuel:', err);
      setError('Erreur serveur lors de l\'import');
    } finally {
      setLoading(false);
    }
  };

  // Composant de statut ORCID
  const ORCIDStatusCard = () => {
    if (loadingStatus) {
      return (
        <div className="bg-gray-50 dark:bg-zinc-800 rounded-lg p-6 text-center">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-gray-400" />
          <p className="text-gray-600 dark:text-gray-400">Vérification du statut ORCID...</p>
        </div>
      );
    }

    const canImport = importStatus?.orcid?.canImport;
    const orcidId = importStatus?.orcid?.id;

    return (
      <div className={`rounded-lg p-6 border-2 ${
        canImport 
          ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800' 
          : 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800'
      }`}>
        <div className="flex items-start gap-3">
          {canImport ? (
            <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
          ) : (
            <Settings className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <h3 className={`font-medium ${
              canImport 
                ? 'text-green-800 dark:text-green-200' 
                : 'text-yellow-800 dark:text-yellow-200'
            }`}>
              {canImport ? 'ORCID configuré' : 'Configuration ORCID requise'}
            </h3>
            <p className={`mt-1 text-sm ${
              canImport 
                ? 'text-green-600 dark:text-green-400' 
                : 'text-yellow-600 dark:text-yellow-400'
            }`}>
              {canImport 
                ? `Prêt à importer vos publications (ID: ${orcidId})`
                : 'Configurez votre ORCID ID pour importer automatiquement vos publications'
              }
            </p>
            {!canImport && (
              <button
                onClick={() => navigate('/profile')}
                className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white text-sm font-medium rounded-md hover:bg-yellow-700 transition-colors"
              >
                <Settings className="w-4 h-4" />
                Configurer ORCID
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Composant de résultat d'import
  const ImportResultCard = () => {
    if (!importResult) return null;

    return (
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-medium text-blue-800 dark:text-blue-200">
              Import terminé avec succès
            </h3>
            {importResult.totalFound && (
              <div className="mt-2 grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                    {importResult.totalFound}
                  </div>
                  <div className="text-blue-600 dark:text-blue-400">Trouvées</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600 dark:text-green-400">
                    {importResult.totalImported}
                  </div>
                  <div className="text-green-600 dark:text-green-400">Importées</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-yellow-600 dark:text-yellow-400">
                    {importResult.totalSkipped}
                  </div>
                  <div className="text-yellow-600 dark:text-yellow-400">Ignorées</div>
                </div>
              </div>
            )}
            <p className="mt-2 text-sm text-blue-600 dark:text-blue-400">
              {importResult.message}
            </p>
          </div>
        </div>
      </div>
    );
  };

  if (loadingStatus) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="w-8 h-8 animate-spin text-gray-400" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Header amélioré */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/publications')}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <Upload className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              Importer des publications
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Importez vos publications depuis différentes sources académiques
            </p>
          </div>
        </div>
      </div>

      {/* Messages d'état */}
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <div className="flex items-start gap-3">
            <XCircle className="w-5 h-5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        </div>
      )}
      
      {successMessage && (
        <div className="mb-6 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-green-600 dark:text-green-400">{successMessage}</p>
          </div>
        </div>
      )}

      {/* Résultat d'import */}
      <ImportResultCard />

      {/* Navigation améliorée */}
      <div className="mb-8 bg-white dark:bg-zinc-800 rounded-lg shadow-sm border border-gray-200 dark:border-zinc-700">
        <div className="border-b border-gray-200 dark:border-zinc-700">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'orcid-profile'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
              onClick={() => setActiveTab('orcid-profile')}
            >
              <Shield className="w-4 h-4" />
              Import ORCID Sécurisé
              {importStatus?.orcid?.canImport && (
                <span className="ml-1 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                  Prêt
                </span>
              )}
            </button>
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'manual-import'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
              onClick={() => setActiveTab('manual-import')}
            >
              <Search className="w-4 h-4" />
              Import Ponctuel
            </button>
          </nav>
        </div>

        {/* Contenu des onglets */}
        <div className="p-6">
          {/* Import ORCID Sécurisé */}
          {activeTab === 'orcid-profile' && (
            <div className="space-y-6">
              <div className="text-center">
                <Zap className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Import ORCID Automatique
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Importez toutes vos publications ORCID en un clic de manière sécurisée
                </p>
              </div>

              <ORCIDStatusCard />

              {importStatus?.orcid?.canImport && (
                <div className="text-center">
                  <button
                    onClick={handleORCIDProfileImport}
                    disabled={loading}
                    className={`inline-flex items-center gap-3 px-8 py-4 text-lg font-medium rounded-lg transition-all ${
                      loading
                        ? 'bg-gray-200 text-gray-500 dark:bg-zinc-700 dark:text-zinc-400 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 shadow-lg hover:shadow-xl dark:bg-blue-700 dark:hover:bg-blue-800'
                    }`}
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        Import en cours...
                      </>
                    ) : (
                      <>
                        <Shield className="w-5 h-5" />
                        Importer mes publications ORCID
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    Importation sécurisée depuis votre profil ORCID configuré
                  </p>
                </div>
              )}

              {/* Avantages de l'import ORCID */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                <h3 className="font-medium text-blue-900 dark:text-blue-200 mb-3 flex items-center gap-2">
                  <Info className="w-5 h-5" />
                  Pourquoi choisir l'import ORCID sécurisé ?
                </h3>
                <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    Import de toutes vos publications en une seule fois
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    Données authentifiées et fiables
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    Détection automatique des doublons
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    Enrichissement automatique avec IA
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Import Ponctuel */}
          {activeTab === 'manual-import' && (
            <div className="space-y-8">
              <div className="text-center">
                <Search className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Import par Identifiant
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Importez une publication spécifique en utilisant son identifiant
                </p>
              </div>

              {/* Sources d'import disponibles */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* DOI */}
                <div className="bg-gray-50 dark:bg-zinc-800 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Database className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">DOI</h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Identifiant numérique d'objet (Digital Object Identifier)
                  </p>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={doi}
                      onChange={(e) => setDoi(e.target.value)}
                      placeholder="10.1000/xyz123"
                      className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={() => handleManualImport('DOI', doi)}
                      disabled={!doi || loading}
                      className={`w-full px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                        !doi || loading
                          ? 'bg-gray-200 text-gray-500 dark:bg-zinc-700 dark:text-zinc-400 cursor-not-allowed'
                          : 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800'
                      }`}
                    >
                      {loading ? 'Import...' : 'Importer'}
                    </button>
                  </div>
                </div>

                {/* HAL */}
                <div className="bg-gray-50 dark:bg-zinc-800 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <BookOpen className="w-6 h-6 text-green-600 dark:text-green-400" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">HAL</h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Archive ouverte HAL (Hyper Articles en Ligne)
                  </p>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={halId}
                      onChange={(e) => setHalId(e.target.value)}
                      placeholder="hal-01234567"
                      className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={() => handleManualImport('HAL', halId)}
                      disabled={!halId || loading}
                      className={`w-full px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                        !halId || loading
                          ? 'bg-gray-200 text-gray-500 dark:bg-zinc-700 dark:text-zinc-400 cursor-not-allowed'
                          : 'bg-green-600 text-white hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800'
                      }`}
                    >
                      {loading ? 'Import...' : 'Importer'}
                    </button>
                  </div>
                </div>

                {/* ArXiv */}
                <div className="bg-gray-50 dark:bg-zinc-800 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">ArXiv</h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Archive de prépublications scientifiques
                  </p>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={arxivId}
                      onChange={(e) => setArxivId(e.target.value)}
                      placeholder="2301.12345"
                      className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={() => handleManualImport('ARXIV', arxivId)}
                      disabled={!arxivId || loading}
                      className={`w-full px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                        !arxivId || loading
                          ? 'bg-gray-200 text-gray-500 dark:bg-zinc-700 dark:text-zinc-400 cursor-not-allowed'
                          : 'bg-purple-600 text-white hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-800'
                      }`}
                    >
                      {loading ? 'Import...' : 'Importer'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Note ORCID */}
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <strong>Note ORCID :</strong> Pour importer depuis ORCID, utilisez l'import sécurisé 
                      depuis votre profil configuré pour plus de sécurité et de fonctionnalités.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Actions footer */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => navigate('/publications')}
          className="px-6 py-2 border border-gray-300 dark:border-zinc-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
        >
          Retour aux publications
        </button>
        
        <button
          onClick={() => navigate('/profile')}
          className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors flex items-center gap-2"
        >
          <Settings className="w-4 h-4" />
          Configurer mes profils
        </button>
      </div>
    </div>
  );
};

export default ImportPublication;