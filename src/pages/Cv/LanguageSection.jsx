import React, { useState } from 'react';
import {
  Globe,
  Plus,
  Pencil,
  Trash2 as Trash,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Lightbulb
} from 'lucide-react';

const LanguagesSection = ({ languages, onAdd, onUpdate, onRemove, onNext, onPrevious, onEnhanceContent }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    level: 'B2',
    displayOrder: 0
  });

  // Niveaux de langue communs (CECRL)
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  // Descriptions détaillées de chaque niveau
  const levelDescriptions = {
    'A1': 'Débutant (notions basiques)',
    'A2': 'Élémentaire (connaissances pratiques limitées)',
    'B1': 'Intermédiaire (peut communiquer dans la plupart des situations)',
    'B2': 'Intermédiaire supérieur (peut communiquer avec aisance)',
    'C1': 'Avancé (maîtrise de la langue dans des situations complexes)',
    'C2': 'Maîtrise (équivalent à un locuteur natif)'
  };

  // Langues communes pour suggestions rapides
  const commonLanguages = [
    { name: 'Anglais', level: 'B2' },
    { name: 'Français', level: 'C2' },
    { name: 'Arabe', level: 'C2' },
    { name: 'Espagnol', level: 'B1' },
    { name: 'Allemand', level: 'A2' },
    { name: 'Italien', level: 'A2' },
    { name: 'Chinois', level: 'A1' },
    { name: 'Japonais', level: 'A1' }
  ];

  const openAddModal = () => {
    setFormData({
      name: '',
      level: 'B2',
      displayOrder: 0
    });
    setEditIndex(null);
    setIsModalOpen(true);
  };

  const openEditModal = (index) => {
    setFormData({ ...languages[index] });
    setEditIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = () => {
    if (editIndex !== null) {
      onUpdate(editIndex, formData);
    } else {
      onAdd(formData);
    }
    closeModal();
  };

  // Génération de langues recommandées pour un académique
  const handleGenerateAcademicLanguages = async () => {
    if (!onEnhanceContent) {
      alert('Fonctionnalité IA non disponible.');
      return;
    }

    setIsEnhancing(true);
    try {
      const prompt = `Génère 5-6 langues essentielles pour un enseignant-chercheur avec leurs niveaux appropriés:
      Critères:
      - Langues importantes pour la recherche académique internationale
      - Niveaux réalistes pour un professionnel académique
      - Focus sur les langues de publication scientifique
      - Inclure les langues locales si pertinentes
      Format: Une langue par ligne avec niveau CECRL (ex: "Anglais - B2")
      Langues suggérées: Anglais (obligatoire), Français, Arabe, Espagnol, Allemand`;

      const languagesText = await onEnhanceContent('languages', prompt);
      if (languagesText) {
        const suggestedLanguages = languagesText
          .split('\n')
          .map(line => line.trim())
          .filter(line => line.length > 0)
          .map(line => {
            const parts = line.split(' - ');
            if (parts.length === 2) {
              const name = parts[0].replace(/^\d+\.\s*/, '');
              const level = parts[1].toUpperCase();
              return { name, level: levels.includes(level) ? level : 'B2' };
            }
            return null;
          })
          .filter(lang => lang !== null)
          .slice(0, 6);

        // Ajouter les langues une par une avec délai pour l'effet visuel
        suggestedLanguages.forEach((language, index) => {
          setTimeout(() => {
            const newLanguage = {
              ...language,
              displayOrder: languages.length + index
            };
            onAdd(newLanguage);
          }, index * 200);
        });
      }
    } catch (error) {
      console.error('Erreur lors de la génération:', error);
      alert('Erreur lors de la génération des langues. Veuillez réessayer.');
    } finally {
      setIsEnhancing(false);
    }
  };

  // Évaluation automatique du niveau basée sur le profil
  const handleEvaluateLanguageLevel = async (languageName) => {
    if (!onEnhanceContent) return 'B2';
    try {
      const prompt = `Évalue le niveau probable en ${languageName} pour un enseignant-chercheur:
      Contexte: Professionnel académique, publications, enseignement
      Langue: ${languageName}
      Retourne uniquement le niveau CECRL approprié (A1, A2, B1, B2, C1, C2)
      Critères: niveau réaliste pour un académique selon la langue`;

      const levelText = await onEnhanceContent('languages', prompt);
      const suggestedLevel = levelText.trim().toUpperCase();
      return levels.includes(suggestedLevel) ? suggestedLevel : 'B2';
    } catch (error) {
      console.error('Erreur lors de l\'évaluation:', error);
      return 'B2';
    }
  };

  // Ajout rapide d'une langue commune
  const handleQuickAdd = async (language) => {
    const evaluatedLevel = await handleEvaluateLanguageLevel(language.name);
    const newLanguage = {
      name: language.name,
      level: evaluatedLevel,
      displayOrder: languages.length
    };
    onAdd(newLanguage);
  };

  // Optimisation des niveaux existants
  const handleOptimizeLevels = async () => {
    if (!onEnhanceContent || languages.length === 0) return;

    setIsEnhancing(true);
    try {
      const languageList = languages.map(lang => `${lang.name}: ${lang.level}`).join(', ');

      const prompt = `Optimise ces niveaux de langues pour un CV académique professionnel:
      Langues actuelles: ${languageList}
      Ajuste les niveaux pour être:
      - Réalistes et crédibles
      - Appropriés pour un enseignant-chercheur
      - Cohérents entre eux
      Format: "NomLangue: Niveau" une par ligne`;

      const optimizedText = await onEnhanceContent('languages', prompt);
      if (optimizedText) {
        const optimizedLanguages = optimizedText
          .split('\n')
          .map(line => {
            const parts = line.split(': ');
            if (parts.length === 2) {
              const name = parts[0].trim();
              const level = parts[1].trim().toUpperCase();
              return { name, level: levels.includes(level) ? level : 'B2' };
            }
            return null;
          })
          .filter(lang => lang !== null);

        optimizedLanguages.forEach(optimized => {
          const existingIndex = languages.findIndex(lang =>
            lang.name.toLowerCase() === optimized.name.toLowerCase()
          );
          if (existingIndex !== -1) {
            onUpdate(existingIndex, {
              ...languages[existingIndex],
              level: optimized.level
            });
          }
        });
      }
    } catch (error) {
      console.error('Erreur lors de l\'optimisation:', error);
      alert('Erreur lors de l\'optimisation des niveaux.');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleMoveUp = (index) => {
    if (index > 0 && onUpdate) {
      const prevItem = { ...languages[index - 1] };
      const currentItem = { ...languages[index] };
      [prevItem.displayOrder, currentItem.displayOrder] = [currentItem.displayOrder, prevItem.displayOrder];
      onUpdate(index - 1, prevItem);
      onUpdate(index, currentItem);
    }
  };

  const handleMoveDown = (index) => {
    if (index < languages.length - 1 && onUpdate) {
      const nextItem = { ...languages[index + 1] };
      const currentItem = { ...languages[index] };
      [nextItem.displayOrder, currentItem.displayOrder] = [currentItem.displayOrder, nextItem.displayOrder];
      onUpdate(index, currentItem);
      onUpdate(index + 1, nextItem);
    }
  };

  // Trier les langues par ordre d'affichage
  const sortedLanguages = [...languages].sort((a, b) => a.displayOrder - b.displayOrder);

  // Obtenir les langues suggérées non encore ajoutées
  const getAvailableSuggestions = () => {
    return commonLanguages.filter(common =>
      !languages.some(existing =>
        existing.name.toLowerCase() === common.name.toLowerCase()
      )
    ).slice(0, 4);
  };

  return (
    <div className="p-6">
      {/* En-tête */}
      <div className="pb-5 border-b border-gray-200 flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
            <Globe className="h-5 w-5 mr-2 text-indigo-500" />
            Langues
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Ajoutez les langues que vous maîtrisez
          </p>
        </div>
        <div className="flex gap-2">
          {onEnhanceContent && (
            <>
              <button
                onClick={handleGenerateAcademicLanguages}
                disabled={isEnhancing}
                className="inline-flex items-center px-3 py-2 border border-purple-300 shadow-sm text-sm leading-4 font-medium rounded-md text-purple-700 bg-purple-50 hover:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50"
              >
                <Sparkles className="-ml-0.5 mr-2 h-4 w-4" />
                Générer IA
              </button>
              {languages.length > 0 && (
                <button
                  onClick={handleOptimizeLevels}
                  disabled={isEnhancing}
                  className="inline-flex items-center px-3 py-2 border border-purple-300 shadow-sm text-sm leading-4 font-medium rounded-md text-purple-700 bg-purple-50 hover:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50"
                >
                  <Lightbulb className="-ml-0.5 mr-2 h-4 w-4" />
                  Optimiser
                </button>
              )}
            </>
          )}
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Plus className="-ml-0.5 mr-2 h-4 w-4" />
            Ajouter une langue
          </button>
        </div>
      </div>

      {/* Suggestions initiales */}
      {languages.length === 0 && onEnhanceContent && (
        <div className="mb-6 bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-purple-800 mb-3 flex items-center">
            <Lightbulb className="h-4 w-4 mr-2" />
            Langues courantes pour académiques
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {commonLanguages.slice(0, 4).map((language) => (
              <button
                key={language.name}
                onClick={() => handleQuickAdd(language)}
                className="text-xs px-2 py-1 bg-white border border-purple-200 rounded text-purple-700 hover:bg-purple-100 transition-colors"
              >
                + {language.name} ({language.level})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Liste des langues */}
      {sortedLanguages.length === 0 ? (
        <div className="py-12 bg-gray-50 text-center rounded-lg">
          <Globe className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune langue</h3>
          <p className="mt-1 text-sm text-gray-500">
            Ajoutez les langues que vous maîtrisez pour compléter votre CV.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <Plus className="-ml-1 mr-2 h-5 w-5" />
              Ajouter une langue
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
          <ul className="divide-y divide-gray-200">
            {sortedLanguages.map((language, index) => (
              <li key={index} className="px-4 py-4 sm:px-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{language.name}</h3>
                  <p className="text-sm text-gray-500">{levelDescriptions[language.level]}</p>
                </div>
                <div className="flex items-center">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mr-4 ${
                    ['C2', 'C1'].includes(language.level) 
                      ? 'bg-green-100 text-green-800'
                      : ['B2', 'B1'].includes(language.level)
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {language.level}
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleMoveUp(index)}
                      disabled={index === 0}
                      className={`p-1 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded transition-colors ${index === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <ChevronUp className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleMoveDown(index)}
                      disabled={index === languages.length - 1}
                      className={`p-1 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded transition-colors ${index === languages.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <ChevronDown className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => openEditModal(index)}
                      className="p-1 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded transition-colors"
                    >
                      <Pencil className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => onRemove(index)}
                      className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Notifications IA */}
      {isEnhancing && (
        <div className="fixed bottom-4 right-4 bg-white border border-purple-200 rounded-lg shadow-lg p-4 z-40">
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-500 mr-3"></div>
            <span className="text-gray-700">L'IA optimise vos langues...</span>
          </div>
        </div>
      )}

      {/* Boutons de navigation */}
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
          onClick={onNext}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Suite: Publications
          <ChevronRight className="ml-2 h-4 w-4" />
        </button>
      </div>

      {/* Modal */}
      <dialog className="modal-overlay-root" open={isModalOpen}>
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 backdrop-blur-sm" onClick={closeModal}></div>
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <div
            className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center">
                <div className="flex items-center justify-center w-10 h-10 bg-indigo-100 rounded-lg mr-3">
                  <Globe className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {editIndex !== null ? "Modifier la langue" : "Ajouter une langue"}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Complétez les informations de la langue
                  </p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Langue *
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Ex: Anglais, Français..."
                  required
                />
                <div className="mt-2">
                  <p className="text-xs text-gray-500 mb-1">Suggestions :</p>
                  <div className="flex flex-wrap gap-1">
                    {['Anglais', 'Français', 'Arabe', 'Espagnol', 'Allemand', 'Italien'].map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, name: lang }))}
                        className="text-xs px-2 py-1 bg-indigo-50 border border-indigo-200 rounded text-indigo-700 hover:bg-indigo-100 transition-colors"
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="level" className="block text-sm font-medium text-gray-700">
                  Niveau CECRL *
                </label>
                <select
                  id="level"
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  required
                >
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level} - {levelDescriptions[level]}
                    </option>
                  ))}
                </select>
                <div className="mt-2 p-2 bg-gray-50 rounded">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Débutant</span>
                    <span>Intermédiaire</span>
                    <span>Avancé</span>
                  </div>
                  <div className="flex space-x-1">
                    {levels.map((level, idx) => (
                      <div
                        key={level}
                        className={`h-2 flex-1 rounded ${
                          levels.indexOf(formData.level) >= idx
                            ? 'bg-gradient-to-r from-indigo-400 to-purple-500'
                            : 'bg-gray-200'
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                type="button"
                className="inline-flex justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                onClick={closeModal}
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!formData.name}
                className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editIndex !== null ? "Mettre à jour" : "Ajouter"}
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default LanguagesSection;