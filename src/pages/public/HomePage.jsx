import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BookOpen, FileText, Brain, ArrowRight, ExternalLink } from 'lucide-react';

const HomePage = () => {
  const { t } = useTranslation();
  
  // Données pour les exemples de profils
  const exampleProfiles = [
    {
      id: 1,
      name: 'Dr. Maria Sanchez',
      role: 'Professeur de Sciences Informatiques',
      image: '/api/placeholder/600/400',
      description: 'Site académique avec publications, cours et CV'
    },
    {
      id: 2,
      name: 'Prof. Ahmed Hassan',
      role: 'Chercheur en Intelligence Artificielle',
      image: '/api/placeholder/600/400',
      description: 'Portfolio de recherche avec présentation des travaux'
    }
  ];

  return (
    <div className="flex flex-col items-center">
      <section className="w-full py-8 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white dark:bg-zinc-800 shadow-lg rounded-xl overflow-hidden">
            <div className="relative">
              
                                <img src="/src/assets/images/logo_platforme.jpg"                 className="w-full h-64 md:h-80 object-cover"
 alt="" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 md:p-8 text-white">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-2">
                    {t('home.title')}
                  </h1>
                  <p className="text-xl md:text-2xl text-white/80 max-w-2xl">
                    {t('home.subtitle')}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex flex-wrap gap-4 items-center">
                <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 text-sm font-medium px-3 py-1 rounded-full">
                  IA-Powered
                </span>
                <span className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 text-sm font-medium px-3 py-1 rounded-full">
                  Multilingue
                </span>
                <span className="bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 text-sm font-medium px-3 py-1 rounded-full">
                  Responsive
                </span>
              </div>
              
              <div className="flex gap-3">
                <Link
                  to="/register"
                  className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-lg flex items-center transition-colors"
                >
                  {t('auth.register')}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="border border-green-600 text-green-600 dark:border-green-400 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/20 font-medium px-6 py-3 rounded-lg flex items-center transition-colors"
                >
                  {t('auth.login')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Cards style */}
      <section className="w-full py-12 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-4">
              {t('home.features.title')}
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400">
              {t('home.features.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 - Card with shadow */}
            <div className="bg-white dark:bg-zinc-800 shadow-lg rounded-xl overflow-hidden transition-transform hover:scale-105">
              <div className="h-48 bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <FileText className="h-16 w-16 text-green-600 dark:text-green-400" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {t('home.features.cv.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t('home.features.cv.description')}
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <Link to="/demo-cv" className="text-green-600 dark:text-green-400 font-medium flex items-center hover:underline">
                    Voir un exemple
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white dark:bg-zinc-800 shadow-lg rounded-xl overflow-hidden transition-transform hover:scale-105">
              <div className="h-48 bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <BookOpen className="h-16 w-16 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {t('home.features.publications.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t('home.features.publications.description')}
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <Link to="/demo-publications" className="text-blue-600 dark:text-blue-400 font-medium flex items-center hover:underline">
                    Explorer les options
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white dark:bg-zinc-800 shadow-lg rounded-xl overflow-hidden transition-transform hover:scale-105">
              <div className="h-48 bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Brain className="h-16 w-16 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {t('home.features.ai.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t('home.features.ai.description')}
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <Link to="/ai-features" className="text-purple-600 dark:text-purple-400 font-medium flex items-center hover:underline">
                    Découvrir l'IA
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Example Profiles Section */}
      <section className="w-full py-12 md:py-24 bg-gray-50 dark:bg-zinc-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-4">
              Exemples de profils
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400">
              Découvrez comment d'autres enseignants-chercheurs utilisent notre plateforme
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {exampleProfiles.map(profile => (
              <div key={profile.id} className="bg-white dark:bg-zinc-800 shadow-lg rounded-xl overflow-hidden">
                <img 
                  src={profile.image} 
                  alt={profile.name} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{profile.name}</h3>
                  <p className="text-green-600 dark:text-green-400 mb-3">{profile.role}</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {profile.description}
                  </p>
                  <div className="mt-4">
                    <Link 
                      to={`/demo/${profile.id}`} 
                      className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-4 py-2 rounded-lg inline-block transition-colors"
                    >
                      Voir ce profil
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-gradient-to-r from-green-600 to-blue-600 shadow-lg rounded-xl overflow-hidden">
            <div className="p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
                {t('home.cta.title')}
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-white/90 mb-8">
                {t('home.cta.subtitle')}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/register"
                  className="bg-white text-green-600 hover:bg-gray-100 font-medium px-8 py-3 rounded-lg flex items-center transition-colors"
                >
                  {t('auth.register')}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/demo"
                  className="bg-green-700 text-white hover:bg-green-800 font-medium px-8 py-3 rounded-lg flex items-center transition-colors"
                >
                  {t('home.cta.demo')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;