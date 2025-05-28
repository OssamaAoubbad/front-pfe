// components/publications/PublicationCreate.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Save, X, Upload, FileText, Globe } from 'lucide-react';
import publicationApi from '@/services/api/publications.service';

const PublicationCreate = () => {
  const navigate = useNavigate();
  
  const initialFormState = {
    title: '',
    authors: [''],
    journal: '',
    conference: '',
    abstract_: '',
    doi: '',
    publicationDate: '',
    keywords: [''],
    pdfUrl: ''
  };
  
  const [formData, setFormData] = useState(initialFormState);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('manual');
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [doiLookupStatus, setDoiLookupStatus] = useState('idle'); // idle | loading | success | error
  
  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle author changes
  const handleAuthorChange = (index, value) => {
    const updatedAuthors = [...formData.authors];
    updatedAuthors[index] = value;
    setFormData({ ...formData, authors: updatedAuthors });
  };

  // Add new author field
  const addAuthor = () => {
    setFormData({ 
      ...formData, 
      authors: [...formData.authors, ''] 
    });
  };

  // Remove author field
  const removeAuthor = (index) => {
    if (formData.authors.length > 1) {
      const updatedAuthors = formData.authors.filter((_, i) => i !== index);
      setFormData({ ...formData, authors: updatedAuthors });
    }
  };

  // Handle keyword changes
  const handleKeywordChange = (index, value) => {
    const updatedKeywords = [...formData.keywords];
    updatedKeywords[index] = value;
    setFormData({ ...formData, keywords: updatedKeywords });
  };

  // Add new keyword field
  const addKeyword = () => {
    setFormData({ 
      ...formData, 
      keywords: [...formData.keywords, ''] 
    });
  };

  // Remove keyword field
  const removeKeyword = (index) => {
    if (formData.keywords.length > 1) {
      const updatedKeywords = formData.keywords.filter((_, i) => i !== index);
      setFormData({ ...formData, keywords: updatedKeywords });
    }
  };

  // Lookup publication by DOI
  const lookupByDOI = async () => {
    if (!formData.doi) return;
    
    setDoiLookupStatus('loading');
    
    try {
      // Simulating API call - replace with actual implementation
      const doiData = await publicationApi.lookupDOI(formData.doi);
      
      if (doiData) {
        setFormData({
          ...formData,
          title: doiData.title || formData.title,
          authors: doiData.authors?.length ? doiData.authors : formData.authors,
          journal: doiData.journal || formData.journal,
          abstract_: doiData.abstract || formData.abstract_,
          publicationDate: doiData.publicationDate || formData.publicationDate,
          keywords: doiData.keywords?.length ? doiData.keywords : formData.keywords,
        });
        setDoiLookupStatus('success');
      } else {
        setDoiLookupStatus('error');
      }
    } catch (err) {
      setDoiLookupStatus('error');
    }
  };

  // Handle file upload for PDF
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // In a real implementation, upload the file to your server
      // For now we'll just simulate it
      const fakeUrl = URL.createObjectURL(file);
      setFormData({ ...formData, pdfUrl: fakeUrl });
      
      // Optionally, you could extract text from PDF and populate fields
      // This would require a backend service with a PDF parser
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.title || formData.authors.some(a => !a.trim())) {
      setError("Veuillez remplir tous les champs obligatoires");
      return;
    }
    
    setSaving(true);
    setError(null);
    
    try {
      const response = await publicationApi.createPublication(formData);
      if (response.success) {
        setSuccessMessage('Publication créée avec succès!');
        setTimeout(() => navigate(`/publications/${response.data.id}`), 1500);
      } else {
        setError(response.error || 'Erreur lors de la création');
      }
    } catch (err) {
      setError('Erreur serveur: ' + (err.message || err));
        // Return structured error info for UI
  return {
    success: false,
    message: error.response?.data?.message || "Une erreur est survenue",
    error: error.message,
  };
    } finally {
      setSaving(false);
    }
  };

  // Import from external source (placeholder)
  const importPublication = (source) => {
    // Implement import from HAL, ResearchGate, etc.
    console.log(`Importing from ${source}...`);
  };
  
  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Header */}
      {/* <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/publications')}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label="Retour"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Nouvelle Publication
          </h1>
        </div>
      </div>
 */}
      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200 dark:border-zinc-700">
        <ul className="flex flex-wrap -mb-px text-sm font-medium text-center">
          <li className="mr-2">
            <button
              className={`inline-flex items-center gap-2 p-4 border-b-2 rounded-t-lg ${
                activeTab === 'manual'
                  ? 'text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400'
                  : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'
              }`}
              onClick={() => setActiveTab('manual')}
            >
              <FileText className="w-4 h-4" />
              Saisie Manuelle
            </button>
          </li>
          <li className="mr-2">
            <button
              className={`inline-flex items-center gap-2 p-4 border-b-2 rounded-t-lg ${
                activeTab === 'import'
                  ? 'text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400'
                  : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'
              }`}
              onClick={() => setActiveTab('import')}
            >
              <Upload className="w-4 h-4" />
              Importer
            </button>
          </li>
          <li>
            <button
              className={`inline-flex items-center gap-2 p-4 border-b-2 rounded-t-lg ${
                activeTab === 'doi'
                  ? 'text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400'
                  : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'
              }`}
              onClick={() => setActiveTab('doi')}
            >
              <Globe className="w-4 h-4" />
              Recherche DOI
            </button>
          </li>
        </ul>
      </div>

      {/* Error/Success Messages */}
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}
      
      {successMessage && (
        <div className="mb-6 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
          <p className="text-sm text-green-600 dark:text-green-400">{successMessage}</p>
        </div>
      )}

      <div className="bg-white dark:bg-zinc-800 shadow-sm rounded-lg border border-gray-200 dark:border-zinc-700">
        {activeTab === 'doi' && (
          <div className="p-6 border-b border-gray-200 dark:border-zinc-700">
            <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Rechercher par DOI</h2>
            <div className="flex gap-2">
              <div className="flex-1">
                <input
                  type="text"
                  name="doi"
                  value={formData.doi}
                  onChange={handleInputChange}
                  placeholder="Entrez le DOI (ex: 10.1000/xyz123)"
                  className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent"
                />
              </div>
              <button
                type="button"
                onClick={lookupByDOI}
                disabled={!formData.doi || doiLookupStatus === 'loading'}
                className={`px-4 py-2 rounded-md font-medium ${
                  !formData.doi || doiLookupStatus === 'loading'
                    ? 'bg-gray-200 text-gray-500 dark:bg-zinc-700 dark:text-zinc-400 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800'
                }`}
              >
                {doiLookupStatus === 'loading' ? 'Recherche...' : 'Rechercher'}
              </button>
            </div>
            
            {doiLookupStatus === 'error' && (
              <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                Impossible de trouver les informations pour ce DOI.
              </p>
            )}
            
            {doiLookupStatus === 'success' && (
              <p className="mt-2 text-sm text-green-600 dark:text-green-400">
                Informations récupérées avec succès! Vous pouvez maintenant modifier les détails.
              </p>
            )}
          </div>
        )}

        {activeTab === 'import' && (
          <div className="p-6 border-b border-gray-200 dark:border-zinc-700">
            <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Importer depuis</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => importPublication('HAL')}
                className="flex items-center justify-center gap-2 p-4 border border-gray-300 dark:border-zinc-600 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
              >
                <img src="/images/hal-logo.svg" alt="HAL" className="w-6 h-6" />
                <span>HAL</span>
              </button>
              <button
                onClick={() => importPublication('ResearchGate')}
                className="flex items-center justify-center gap-2 p-4 border border-gray-300 dark:border-zinc-600 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
              >
                <img src="/images/researchgate-logo.svg" alt="ResearchGate" className="w-6 h-6" />
                <span>ResearchGate</span>
              </button>
              <button
                onClick={() => importPublication('ORCID')}
                className="flex items-center justify-center gap-2 p-4 border border-gray-300 dark:border-zinc-600 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
              >
                <img src="/images/orcid-logo.svg" alt="ORCID" className="w-6 h-6" />
                <span>ORCID</span>
              </button>
            </div>
            
            <div className="mt-6">
              <label className="block text-lg font-medium mb-4 text-gray-900 dark:text-white">
                Importer un fichier PDF
              </label>
              <div className="border-2 border-dashed border-gray-300 dark:border-zinc-600 rounded-lg p-8 text-center">
                <input
                  type="file"
                  id="pdfUpload"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label
                  htmlFor="pdfUpload"
                  className="flex flex-col items-center justify-center cursor-pointer"
                >
                  <Upload className="w-10 h-10 text-gray-400 dark:text-gray-500 mb-4" />
                  <p className="mb-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-semibold">Cliquez pour importer</span> ou glissez-déposez
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    PDF (MAX. 20Mo)
                  </p>
                </label>
              </div>
              {formData.pdfUrl && (
                <p className="mt-2 text-sm text-green-600 dark:text-green-400">
                  PDF chargé avec succès!
                </p>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Titre */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Titre *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                placeholder="Titre de la publication"
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent"
              />
            </div>

            {/* Auteurs */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Auteurs *
              </label>
              <div className="space-y-2">
                {formData.authors.map((author, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={author}
                      onChange={(e) => handleAuthorChange(index, e.target.value)}
                      required
                      placeholder="Nom de l'auteur"
                      className="flex-1 px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent"
                    />
                    {formData.authors.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeAuthor(index)}
                        className="p-2 text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addAuthor}
                  className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                >
                  + Ajouter un auteur
                </button>
              </div>
            </div>

            {/* Journal */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Journal
              </label>
              <input
                type="text"
                name="journal"
                value={formData.journal}
                onChange={handleInputChange}
                placeholder="Nom du journal"
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent"
              />
            </div>

            {/* Conférence */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Conférence
              </label>
              <input
                type="text"
                name="conference"
                value={formData.conference}
                onChange={handleInputChange}
                placeholder="Nom de la conférence"
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent"
              />
            </div>

            {/* DOI */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                DOI
              </label>
              <input
                type="text"
                name="doi"
                value={formData.doi}
                onChange={handleInputChange}
                placeholder="ex: 10.1000/xyz123"
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent"
              />
            </div>

            {/* Date de publication */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Date de publication
              </label>
              <input
                type="date"
                name="publicationDate"
                value={formData.publicationDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent"
              />
            </div>

            {/* Mots-clés */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Mots-clés
              </label>
              <div className="space-y-2">
                {formData.keywords.map((keyword, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={keyword}
                      onChange={(e) => handleKeywordChange(index, e.target.value)}
                      placeholder="Ajouter un mot-clé"
                      className="flex-1 px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent"
                    />
                    {formData.keywords.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeKeyword(index)}
                        className="p-2 text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addKeyword}
                  className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                >
                  + Ajouter un mot-clé
                </button>
              </div>
            </div>

            {/* Résumé */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Résumé
              </label>
              <textarea
                name="abstract_"
                value={formData.abstract_}
                onChange={handleInputChange}
                placeholder="Résumé de la publication"
                rows={6}
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent"
              />
            </div>

            {/* URL du PDF */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                URL du PDF
              </label>
              <input
                type="url"
                name="pdfUrl"
                value={formData.pdfUrl}
                onChange={handleInputChange}
                placeholder="https://example.com/document.pdf"
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:border-transparent"
              />
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="mt-8 flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => navigate('/publications')}
              className="px-6 py-2 border border-gray-300 dark:border-zinc-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 focus:ring-opacity-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PublicationCreate;