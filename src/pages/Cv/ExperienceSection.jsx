import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  Briefcase, Plus, Pencil, Trash2, ChevronUp, 
  ChevronDown, ChevronLeft, ChevronRight, Sparkles,
  Lightbulb, FileText, Star, X, Calendar, MapPin, Building
} from 'lucide-react';

const ExperienceSection = ({ experiences = [], onAdd, onUpdate, onRemove, onNext, onPrevious, onEnhanceContent }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({
    position: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
    responsibilities: [],
    displayOrder: 0
  });
  const [newResponsibility, setNewResponsibility] = useState('');

  // Empêcher le scroll du body quand le modal est ouvert
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
    } else {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('modal-open');
    }
    
    // Cleanup
    return () => {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('modal-open');
    };
  }, [isModalOpen]);

  const openAddModal = () => {
    setFormData({
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      responsibilities: [],
      displayOrder: experiences.length
    });
    setNewResponsibility('');
    setEditIndex(null);
    setIsModalOpen(true);
  };

  const openEditModal = (index) => {
    setFormData({ ...experiences[index] });
    setNewResponsibility('');
    setEditIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditIndex(null);
  };
const handleChange = (e) => {
  const { name, value, type, checked } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value
  }));
};

const handleAddResponsibility = () => {
  if (newResponsibility.trim()) {
    setFormData(prev => ({
      ...prev,
      responsibilities: [...(prev.responsibilities || []), newResponsibility.trim()]
    }));
    setNewResponsibility('');
  }
};

const handleRemoveResponsibility = (index) => {
  const newResponsibilities = [...(formData.responsibilities || [])];
  newResponsibilities.splice(index, 1);
  setFormData(prev => ({
    ...prev,
    responsibilities: newResponsibilities
  }));
};

  const handleSubmit = () => {
    if (!formData.position || !formData.company) {
      alert('Veuillez remplir au moins le poste et l\'entreprise.');
      return;
    }

    if (editIndex !== null) {
      onUpdate && onUpdate(editIndex, formData);
    } else {
      onAdd && onAdd(formData);
    }
    closeModal();
  };

  const handleGenerateDescription = async () => {
    if (!formData.position || !formData.company) {
      alert('Veuillez remplir au moins le poste et l\'entreprise.');
      return;
    }

    if (!onEnhanceContent) {
      alert('Fonction d\'amélioration non disponible.');
      return;
    }

    setIsEnhancing(true);
    try {
      const prompt = `Écris une description professionnelle en français pour ce poste : ${formData.position} chez ${formData.company}. 
      
      Créé un paragraphe de 3-4 phrases qui met en valeur :
      - Les responsabilités principales
      - Les réalisations et impacts
      - Les compétences développées
      
      Utilise un ton professionnel et des verbes d'action. NE répète PAS cette instruction, écris directement la description.`;

      const enhancedDescription = await onEnhanceContent('experience', prompt);

if (
  enhancedDescription &&
  !enhancedDescription.toLowerCase().includes('génère') &&
  !enhancedDescription.toLowerCase().includes('écris') &&
  !enhancedDescription.toLowerCase().includes('format') &&
  enhancedDescription.split('\n').length > 1
) {
  setFormData(prev => ({ ...prev, description: enhancedDescription }));
} else {
  alert("L'IA n'a pas pu générer une description valide.");
}
    } catch (error) {
      console.error('Erreur lors de la génération:', error);
      alert('Erreur lors de la génération de la description.');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerateResponsibilities = async () => {
    if (!formData.position || !formData.company) {
      alert('Veuillez remplir au moins le poste et l\'entreprise.');
      return;
    }

    if (!onEnhanceContent) {
      alert('Fonction d\'amélioration non disponible.');
      return;
    }

    setIsEnhancing(true);
    try {
      const prompt = `Liste 5 responsabilités clés pour un ${formData.position} chez ${formData.company}.
      
      Format : une responsabilité par ligne, commençant par un verbe d'action.
      Exemple :
      - Développer et maintenir les applications
      - Gérer une équipe de 5 personnes
      
      NE répète PAS cette instruction, écris directement la liste :`;

    const responsibilitiesText = await onEnhanceContent('experience', prompt);

if (responsibilitiesText) {
  let lines = responsibilitiesText
    .split('\n')
    .map(line => line.trim().replace(/^[-•*]\s*/, ''));

  lines = lines.filter(
    line =>
      line.length > 10 &&
      !line.toLowerCase().includes('responsabilité') &&
      !line.toLowerCase().includes('liste') &&
      !line.toLowerCase().includes('génère')
  );

  if (lines.length > 0) {
    setFormData(prev => ({
      ...prev,
      responsibilities: [...(prev.responsibilities || []), ...lines]
    }));
  } else {
    alert("Aucune responsabilité valide générée.");
  }
}
      
    } catch (error) {
      console.error('Erreur lors de la génération:', error);
      alert('Erreur lors de la génération des responsabilités.');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleEnhanceDescription = async () => {
    if (!formData.description || formData.description.trim().length === 0) {
      alert('Veuillez saisir une description avant de l\'améliorer.');
      return;
    }

    if (!onEnhanceContent) {
      alert('Fonction d\'amélioration non disponible.');
      return;
    }

    setIsEnhancing(true);
    try {
      const prompt = `Améliore cette description professionnelle en français : "${formData.description}"
      
      Rends-la plus percutante avec des verbes d'action et des résultats quantifiés si possible. Garde le même sens mais améliore le style. Écris directement la description améliorée :`;
      
      const enhancedDescription = await onEnhanceContent('experience', prompt);
      if (
  enhancedDescription &&
  !enhancedDescription.toLowerCase().includes('améliore') &&
  !enhancedDescription.toLowerCase().includes('format') &&
  enhancedDescription !== formData.description
) {
  setFormData(prev => ({ ...prev, description: enhancedDescription }));
}
    } catch (error) {
      console.error('Erreur lors de l\'amélioration:', error);
      alert('Erreur lors de l\'amélioration de la description.');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleQuickEnhance = async (index) => {
    if (!onEnhanceContent) return;

    const experience = experiences[index];
    if (!experience.description) {
      const prompt = `Écris une description professionnelle pour un ${experience.position} chez ${experience.company}. Une description de 3-4 phrases directement sans instruction :`;

      try {
        const enhancedDescription = await onEnhanceContent('experience', prompt);
        if (enhancedDescription && !enhancedDescription.toLowerCase().includes('écris')) {
          onUpdate && onUpdate(index, { ...experience, description: enhancedDescription });
        }
      } catch (error) {
        console.error('Erreur lors de la génération:', error);
      }
    } else {
      try {
        const prompt = `Améliore cette description : "${experience.description}". Écris directement la version améliorée :`;
        const enhancedDescription = await onEnhanceContent('experience', prompt);
        if (enhancedDescription && !enhancedDescription.toLowerCase().includes('améliore')) {
          onUpdate && onUpdate(index, { ...experience, description: enhancedDescription });
        }
      } catch (error) {
        console.error('Erreur lors de l\'amélioration:', error);
      }
    }
  };

  const handleMoveUp = (index) => {
    if (index > 0 && onUpdate) {
      const newExperiences = [...experiences];
      [newExperiences[index - 1], newExperiences[index]] = [newExperiences[index], newExperiences[index - 1]];
      
      onUpdate(index - 1, newExperiences[index - 1]);
      onUpdate(index, newExperiences[index]);
    }
  };

  const handleMoveDown = (index) => {
    if (index < experiences.length - 1 && onUpdate) {
      const newExperiences = [...experiences];
      [newExperiences[index], newExperiences[index + 1]] = [newExperiences[index + 1], newExperiences[index]];
      
      onUpdate(index, newExperiences[index]);
      onUpdate(index + 1, newExperiences[index + 1]);
    }
  };

  const LoadingSpinner = () => (
    <div className="animate-spin -ml-1 mr-1 h-3 w-3 border-2 border-purple-500 border-t-transparent rounded-full"></div>
  );

  const sortedExperiences = [...experiences].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  // Composant Modal avec Portal
  const Modal = () => {
    if (!isModalOpen) return null;

    return createPortal(
      <div className="modal-overlay-root">
        {/* Overlay avec fond gris subtil */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-50 backdrop-blur-sm transition-all duration-300"
          onClick={closeModal}
          style={{ 
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999999,
            backgroundColor: 'rgba(107, 114, 128, 0.5)' // Gris subtil
          }}
        />
        
        {/* Modal content */}
        <div 
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ zIndex: 1000000 }}
        >
          <div 
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* En-tête du modal */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center">
                <div className="flex items-center justify-center w-10 h-10 bg-indigo-100 rounded-lg mr-3">
                  <Briefcase className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {editIndex !== null ? "Modifier l'expérience" : "Ajouter une expérience"}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Complétez les informations de votre expérience professionnelle
                  </p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Contenu du modal */}
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              <div className="space-y-6">
                
                {/* Informations de base */}
                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-gray-900 flex items-center">
                    <Building className="h-4 w-4 mr-2 text-gray-500" />
                    Informations de base
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-1">
                        Poste / Fonction *
                      </label>
                      <input
                        type="text"
                        name="position"
                        id="position"
                        value={formData.position}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        placeholder="Ex: Professeur Assistant"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                        Entreprise / Organisation *
                      </label>
                      <input
                        type="text"
                        name="company"
                        id="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        placeholder="Ex: Université Cadi Ayyad"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                      <MapPin className="h-4 w-4 inline mr-1" />
                      Lieu
                    </label>
                    <input
                      type="text"
                      name="location"
                      id="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Ex: Marrakech, Maroc"
                    />
                  </div>
                </div>

                {/* Période */}
                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-gray-900 flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                    Période
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Date de début
                      </label>
                      <input
                        type="text"
                        name="startDate"
                        id="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        placeholder="Ex: 09/2020"
                      />
                    </div>

                    <div>
                      <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Date de fin
                      </label>
                      <input
                        type="text"
                        name="endDate"
                        id="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        disabled={formData.current}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm disabled:bg-gray-100 disabled:text-gray-500"
                        placeholder="Ex: 06/2023"
                      />
                    </div>
                  </div>

                  <div className="flex items-center">
                    <input
                      id="current"
                      name="current"
                      type="checkbox"
                      checked={formData.current}
                      onChange={handleChange}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    />
                    <label htmlFor="current" className="ml-2 block text-sm text-gray-700">
                      Poste actuel
                    </label>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-medium text-gray-900 flex items-center">
                      <FileText className="h-4 w-4 mr-2 text-gray-500" />
                      Description
                    </h4>
                    {onEnhanceContent && (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={handleGenerateDescription}
                          disabled={isEnhancing || !formData.position || !formData.company}
                          className="inline-flex items-center px-3 py-1.5 border border-purple-300 shadow-sm text-xs font-medium rounded-lg text-purple-700 bg-purple-50 hover:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          {isEnhancing ? (
                            <>
                              <LoadingSpinner />
                              Génération...
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-3 w-3 mr-1" />
                              Générer IA
                            </>
                          )}
                        </button>
                        {formData.description && (
                          <button
                            type="button"
                            onClick={handleEnhanceDescription}
                            disabled={isEnhancing}
                            className="inline-flex items-center px-3 py-1.5 border border-purple-300 shadow-sm text-xs font-medium rounded-lg text-purple-700 bg-purple-50 hover:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            {isEnhancing ? (
                              <>
                                <LoadingSpinner />
                                Amélioration...
                              </>
                            ) : (
                              <>
                                <Lightbulb className="h-3 w-3 mr-1" />
                                Améliorer
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    )}  
                  </div>
                  
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="Décrivez vos responsabilités principales, réalisations et impacts..."
                  />
                  
                  {onEnhanceContent && !formData.description && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-xs text-blue-700 flex items-center">
                        <Lightbulb className="h-3 w-3 mr-1" />
                        Remplissez le poste et l'entreprise, puis cliquez sur "Générer IA"
                      </p>
                    </div>
                  )}
                </div>

                {/* Responsabilités */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-medium text-gray-900">
                      Responsabilités clés
                    </h4>
                    {onEnhanceContent && (
                      <button
                        type="button"
                        onClick={handleGenerateResponsibilities}
                        disabled={isEnhancing || !formData.position || !formData.company}
                        className="inline-flex items-center px-3 py-1.5 border border-purple-300 shadow-sm text-xs font-medium rounded-lg text-purple-700 bg-purple-50 hover:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        {isEnhancing ? (
                          <>
                            <LoadingSpinner />
                            Génération...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3 w-3 mr-1" />
                            Générer IA
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  
                  <div className="flex rounded-lg shadow-sm">
                    <input
                      type="text"
                      value={newResponsibility}
                      onChange={(e) => setNewResponsibility(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddResponsibility()}
                      className="flex-1 block w-full px-3 py-2 border border-gray-300 rounded-l-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Ajouter une responsabilité ou réalisation"
                    />
                    <button
                      type="button"
                      onClick={handleAddResponsibility}
                      disabled={!newResponsibility.trim()}
                      className="inline-flex items-center px-3 py-2 border border-l-0 border-gray-300 bg-gray-50 text-gray-500 rounded-r-lg hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  
                  {formData.responsibilities && formData.responsibilities.length > 0 && (
                    <div className="space-y-2">
                      {formData.responsibilities.map((resp, idx) => (
                        <div key={idx} className="flex items-start justify-between bg-gray-50 rounded-lg p-3 border border-gray-200">
                          <span className="text-sm text-gray-700 flex-grow leading-relaxed pr-2">{resp}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveResponsibility(idx)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded p-1 transition-colors flex-shrink-0"
                            title="Supprimer cette responsabilité"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      <p className="text-xs text-gray-500">
                        {formData.responsibilities.length} responsabilité{formData.responsibilities.length > 1 ? 's' : ''} ajoutée{formData.responsibilities.length > 1 ? 's' : ''}
                      </p>
                    </div>
                  )}
                  
                  {onEnhanceContent && (!formData.responsibilities || formData.responsibilities.length === 0) && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-xs text-blue-700 flex items-center">
                        <Lightbulb className="h-3 w-3 mr-1" />
                        Remplissez le poste et l'entreprise, puis cliquez sur "Générer IA"
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Pied du modal */}
            <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!formData.position || !formData.company}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {editIndex !== null ? "Mettre à jour" : "Ajouter l'expérience"}
              </button>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  };

  return (
    <div className="p-6">
      {/* En-tête */}
      <div className="pb-5 border-b border-gray-200 flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
            <Briefcase className="h-5 w-5 mr-2 text-indigo-500" />
            Expérience Professionnelle
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Renseignez vos expériences professionnelles et académiques
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Ajouter une expérience
        </button>
      </div>

      {/* Liste des expériences */}
      {sortedExperiences.length === 0 ? (
        <div className="py-12 bg-gray-50 text-center rounded-lg">
          <Briefcase className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune expérience</h3>
          <p className="mt-1 text-sm text-gray-500">
            Renseignez vos expériences professionnelles pour compléter votre CV.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <Plus className="h-4 w-4 mr-2" />
              Ajouter une expérience
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedExperiences.map((experience, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="px-4 py-5 sm:px-6 flex justify-between items-start">
                <div className="flex-grow">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">{experience.position}</h3>
                  <p className="mt-1 max-w-2xl text-sm text-gray-500 font-medium">{experience.company}</p>
                  <div className="mt-1 flex items-center text-sm text-gray-500">
                    {experience.location && <span className="mr-2">{experience.location}</span>}
                    <span>
                      {experience.startDate} - {experience.endDate || "Présent"}
                    </span>
                    {experience.current && (
                      <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <Star className="h-3 w-3 mr-1" />
                        Actuel
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-1 ml-4">
                  {onEnhanceContent && (
                    <button 
                      onClick={() => handleQuickEnhance(index)}
                      className="p-1 text-purple-400 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors"
                      title={experience.description ? "Améliorer la description" : "Générer une description"}
                    >
                      <Sparkles className="h-5 w-5" />
                    </button>
                  )}
                  <button 
                    onClick={() => handleMoveUp(index)}
                    className={`p-1 text-gray-400 hover:text-gray-500 hover:bg-gray-50 rounded transition-colors ${index === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={index === 0}
                    title="Déplacer vers le haut"
                  >
                    <ChevronUp className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={() => handleMoveDown(index)}
                    className={`p-1 text-gray-400 hover:text-gray-500 hover:bg-gray-50 rounded transition-colors ${index === experiences.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={index === experiences.length - 1}
                    title="Déplacer vers le bas"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={() => openEditModal(index)}
                    className="p-1 text-gray-400 hover:text-gray-500 hover:bg-gray-50 rounded transition-colors"
                    title="Modifier"
                  >
                    <Pencil className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={() => onRemove && onRemove(index)}
                    className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="border-t border-gray-200 px-4 py-4 sm:px-6 bg-gray-50">
                {experience.description && (
                  <p className="text-sm text-gray-700 mb-3 leading-relaxed">{experience.description}</p>
                )}
                {experience.responsibilities && experience.responsibilities.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                      <FileText className="h-4 w-4 mr-1" />
                      Responsabilités clés:
                    </h4>
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                      {experience.responsibilities.map((resp, idx) => (
                        <li key={idx} className="leading-relaxed">{resp}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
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
          Suite: Compétences
          <ChevronRight className="ml-2 h-4 w-4" />
        </button>
      </div>

      {/* Modal rendu avec Portal */}
      <Modal />
    </div>
  );
};

export default ExperienceSection;