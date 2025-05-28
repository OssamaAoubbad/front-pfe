import React from 'react';
import { User, Globe, Link, Sparkles, ChevronRight, Linkedin } from 'lucide-react';

const InfoSection = ({ data = {}, onChange, onGenerateSummary, isGenerating, onNext }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (onChange) {
      onChange({ [name]: value });
    }
  };

  // Valeurs par défaut pour éviter les erreurs
  const safeData = {
    title: '',
    summary: '',
    websiteUrl: '',
    linkedinUrl: '',
    researchGateUrl: '',
    orcidId: '',
    ...data
  };

  // Spinner de chargement custom
  const LoadingSpinner = () => (
    <div className="animate-spin -ml-1 mr-2 h-4 w-4 border-2 border-gray-600 border-t-transparent rounded-full"></div>
  );

  // Icône LinkedIn custom
  const LinkedInIcon = () => (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  );

  // Icône ORCID custom
  const ORCIDIcon = () => (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm.5 4.5c.828 0 1.5.672 1.5 1.5s-.672 1.5-1.5 1.5-1.5-.672-1.5-1.5.672-1.5 1.5-1.5zm-2.5 4.5h5v10h-1.5v-9h-3.5v-1z"/>
    </svg>
  );

  return (
    <div className="p-6">
      <div className="pb-5 border-b border-gray-200 mb-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
          <User className="h-5 w-5 mr-2 text-indigo-500" />
          Informations personnelles
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Saisissez vos informations de base et vos liens professionnels
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Titre du CV
          </label>
          <input
            type="text"
            name="title"
            id="title"
            value={safeData.title}
            onChange={handleChange}
            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            placeholder="Ex: Professeur en Informatique | Chercheur en IA"
          />
        </div>

        <div>
          <label htmlFor="summary" className="block text-sm font-medium text-gray-700">
            Résumé professionnel
          </label>
          <textarea
            id="summary"
            name="summary"
            rows={5}
            value={safeData.summary}
            onChange={handleChange}
            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            placeholder="Présentez votre parcours, vos compétences et vos objectifs en quelques phrases..."
          />
          <p className="mt-2 text-sm text-gray-500">
            Un bon résumé permet de capturer l'attention et de mettre en valeur vos forces principales.
          </p>
          {onGenerateSummary && (
            <div className="mt-3">
              <button
                type="button"
                onClick={onGenerateSummary}
                disabled={isGenerating}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <LoadingSpinner />
                    Génération...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2 text-yellow-500" />
                    Générer un résumé avec IA
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-gray-200">
          <h4 className="text-base font-medium text-gray-900 mb-4">Liens professionnels</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="websiteUrl" className="block text-sm font-medium text-gray-700">
                Site Web personnel
              </label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                  <Globe className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  name="websiteUrl"
                  id="websiteUrl"
                  value={safeData.websiteUrl}
                  onChange={handleChange}
                  className="flex-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full min-w-0 rounded-none rounded-r-md sm:text-sm border-gray-300"
                  placeholder="https://votre-site.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="linkedinUrl" className="block text-sm font-medium text-gray-700">
                LinkedIn
              </label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                  <LinkedInIcon />
                </span>
                <input
                  type="text"
                  name="linkedinUrl"
                  id="linkedinUrl"
                  value={safeData.linkedinUrl}
                  onChange={handleChange}
                  className="flex-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full min-w-0 rounded-none rounded-r-md sm:text-sm border-gray-300"
                  placeholder="https://linkedin.com/in/votre-profil"
                />
              </div>
            </div>

            <div>
              <label htmlFor="researchGateUrl" className="block text-sm font-medium text-gray-700">
                ResearchGate
              </label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                  <Link className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  name="researchGateUrl"
                  id="researchGateUrl"
                  value={safeData.researchGateUrl}
                  onChange={handleChange}
                  className="flex-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full min-w-0 rounded-none rounded-r-md sm:text-sm border-gray-300"
                  placeholder="https://www.researchgate.net/profile/votre-profil"
                />
              </div>
            </div>

            <div>
              <label htmlFor="orcidId" className="block text-sm font-medium text-gray-700">
                ORCID ID
              </label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                  <ORCIDIcon />
                </span>
                <input
                  type="text"
                  name="orcidId"
                  id="orcidId"
                  value={safeData.orcidId}
                  onChange={handleChange}
                  className="flex-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full min-w-0 rounded-none rounded-r-md sm:text-sm border-gray-300"
                  placeholder="0000-0000-0000-0000"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-5 border-t border-gray-200 flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Suite: Formation
          <ChevronRight className="ml-2 h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default InfoSection;