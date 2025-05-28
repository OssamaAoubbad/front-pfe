import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  Plus,
  Pencil,
  Trash2 as Trash,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Lightbulb,
  Calendar,
  MapPin,
  Building,
  FileText,
  X
} from 'lucide-react';

const EducationsSection = ({ educations = [], onAdd, onUpdate, onRemove, onNext, onPrevious, onEnhanceContent }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [formData, setFormData] = useState({
    degree: '',
    institution: '',
    department: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
    displayOrder: 0
  });

  // Niveaux de formation communs
  const educationLevels = [
    "Licence",
    "Master",
    "Doctorat",
    "DEUST",
    "BTS",
    "DUT",
    "Classe préparatoire",
    "École d'ingénieur"
  ];

  // Modal avec createPortal
  const Modal = () => {
    if (!isModalOpen) return null;

    return createPortal(
      <div className="modal-overlay-root">
        {/* Overlay */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-50 backdrop-blur-sm transition-all duration-300"
          onClick={closeModal}
          style={{ zIndex: 999999 }}
        ></div>

        {/* Contenu du modal */}
        <div className="fixed inset-0 flex items-center justify-center p-4" style={{ zIndex: 1000000 }}>
          <div
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center">
                <div className="flex items-center justify-center w-10 h-10 bg-indigo-100 rounded-lg mr-3">
                  <BookOpen className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {editIndex !== null ? "Modifier la formation" : "Ajouter une formation"}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Complétez les informations de votre formation académique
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

            {/* Body */}
            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
              {/* Informations de base */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-900 flex items-center">
                  <Building className="h-4 w-4 mr-2 text-gray-500" />
                  Informations de base
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="degree" className="block text-sm font-medium text-gray-700 mb-1">
                      Diplôme *
                    </label>
                    <input
                      type="text"
                      name="degree"
                      id="degree"
                      value={formData.degree}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Ex: Master en Informatique"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="institution" className="block text-sm font-medium text-gray-700 mb-1">
                      Établissement *
                    </label>
                    <input
                      type="text"
                      name="institution"
                      id="institution"
                      value={formData.institution}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Ex: Université Cadi Ayyad"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">
                    <Building className="h-4 w-4 inline mr-1" />
                    Département / Spécialité
                  </label>
                  <input
                    type="text"
                    name="department"
                    id="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="Ex: Informatique"
                  />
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
                    Formation en cours
                  </label>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-900 flex items-center">
                  <FileText className="h-4 w-4 mr-2 text-gray-500" />
                  Description
                </h4>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Décrivez votre formation, vos projets et réalisations..."
                />
              </div>
            </div>

            {/* Footer */}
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
                disabled={!formData.degree || !formData.institution}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {editIndex !== null ? "Mettre à jour" : "Ajouter la formation"}
              </button>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  };

  const openAddModal = () => {
    setFormData({
      degree: '',
      institution: '',
      department: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      displayOrder: educations.length
    });
    setEditIndex(null);
    setIsModalOpen(true);
  };

  const openEditModal = (index) => {
    setFormData({ ...educations[index] });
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

  const handleSubmit = () => {
    if (!formData.degree?.trim() || !formData.institution?.trim()) {
      alert("Veuillez remplir les champs obligatoires.");
      return;
    }

    if (editIndex !== null) {
      onUpdate(editIndex, formData);
    } else {
      onAdd(formData);
    }
    closeModal();
  };

  const handleMoveUp = (index) => {
    if (index > 0 && onUpdate) {
      const newEdu = [...educations];
      [newEdu[index - 1], newEdu[index]] = [newEdu[index], newEdu[index - 1]];
      onUpdate(index - 1, newEdu[index - 1]);
      onUpdate(index, newEdu[index]);
    }
  };

  const handleMoveDown = (index) => {
    if (index < educations.length - 1 && onUpdate) {
      const newEdu = [...educations];
      [newEdu[index], newEdu[index + 1]] = [newEdu[index + 1], newEdu[index]];
      onUpdate(index, newEdu[index]);
      onUpdate(index + 1, newEdu[index + 1]);
    }
  };

  const handleQuickEnhance = async (index) => {
    if (!onEnhanceContent) return;

    const edu = educations[index];

    if (!edu.description) {
      const prompt = `Écris une description professionnelle pour ${edu.degree} à ${edu.institution}.
      Critères:
      - Mettre en valeur les compétences acquises
      - Mentionner les projets significatifs
      - Résultats pertinents`;
      const enhancedDescription = await onEnhanceContent('education', prompt);
      if (enhancedDescription && !enhancedDescription.includes('écris')) {
        onUpdate(index, { ...edu, description: enhancedDescription });
      }
    } else {
      const prompt = `Améliore cette description : "${edu.description}".
      Rends-la plus percutante avec des verbes d'action.`;
      const enhancedDescription = await onEnhanceContent('education', prompt);
      if (
        enhancedDescription &&
        !enhancedDescription.toLowerCase().includes('améliore')
      ) {
        onUpdate(index, { ...edu, description: enhancedDescription });
      }
    }
  };

  const sortedEducations = [...educations].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div className="p-6">
      {/* En-tête */}
      <div className="pb-5 border-b border-gray-200 flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
            <BookOpen className="h-5 w-5 mr-2 text-indigo-500" />
            Formations Académiques
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Ajoutez vos diplômes et formations universitaires
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Ajouter une formation
        </button>
      </div>

      {/* Liste des formations */}
      {sortedEducations.length === 0 ? (
        <div className="py-12 bg-gray-50 text-center rounded-lg">
          <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune formation</h3>
          <p className="mt-1 text-sm text-gray-500">
            Ajoutez vos formations académiques pour compléter votre CV.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <Plus className="h-4 w-4 mr-2" />
              Ajouter une formation
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedEducations.map((edu, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="px-4 py-5 sm:px-6 flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{edu.degree}</h3>
                  <p className="mt-1 max-w-2xl text-sm text-gray-500 font-medium">{edu.institution}</p>
                  <div className="mt-1 flex items-center text-sm text-gray-500">
                    {edu.department && <span className="mr-2">{edu.department}</span>}
                    <span>{edu.startDate} - {edu.endDate || "Présent"}</span>
                    {edu.current && (
                      <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <Star className="h-3 w-3 mr-1" />
                        En cours
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-1 ml-4">
                  {onEnhanceContent && (
                    <button
                      onClick={() => handleQuickEnhance(index)}
                      className="p-1 text-purple-400 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors"
                      title={edu.description ? "Améliorer la description" : "Générer une description"}
                    >
                      <Sparkles className="h-5 w-5" />
                    </button>
                  )}
                  <button
                    onClick={() => handleMoveUp(index)}
                    disabled={index === 0}
                    className={`p-1 text-gray-400 hover:text-gray-500 hover:bg-gray-50 rounded transition-colors ${index === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    title="Déplacer vers le haut"
                  >
                    <ChevronUp className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => handleMoveDown(index)}
                    disabled={index === educations.length - 1}
                    className={`p-1 text-gray-400 hover:text-gray-500 hover:bg-gray-50 rounded transition-colors ${index === educations.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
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
                    onClick={() => onRemove(index)}
                    className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Supprimer"
                  >
                    <Trash className="h-5 w-5" />
                  </button>
                </div>
              </div>
              {edu.description && (
                <div className="border-t border-gray-200 px-4 py-4 sm:px-6 bg-gray-50">
                  <p className="text-sm text-gray-700 mb-3 leading-relaxed">{edu.description}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Navigation */}
      <div className="mt-8 pt-5 border-t border-gray-200 flex justify-between">
        <button
          type="button"
          onClick={onPrevious}
          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Précédent
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          Suivant: Expérience
          <ChevronRight className="ml-2 h-4 w-4" />
        </button>
      </div>

      {/* Modal */}
      <Modal />
    </div>
  );
};

export default EducationsSection;