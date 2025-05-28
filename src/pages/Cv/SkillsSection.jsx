import React, { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2 as Trash,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Lightbulb,
  CheckCircle,
  Star,
  X,
} from 'lucide-react';

// ⚠️ N’oublie pas d’importer createPortal ici si tu l’utilises
import { createPortal } from 'react-dom';

const SkillsSection = ({ skills, onAdd, onUpdate, onRemove, onNext, onPrevious, onEnhanceContent }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    level: 3,
    category: '',
    displayOrder: 0
  });

  // Catégories prédéfinies
  const categories = [
    "Langages de programmation",
    "Frameworks & Outils",
    "Bases de données",
    "Intelligence Artificielle",
    "Recherche & Analyse",
    "Enseignement",
    "Gestion de projet",
    "Soft Skills",
    "Autre"
  ];

  // Suggestions par catégorie
  const skillSuggestions = {
    "Langages de programmation": ["Python", "Java", "JavaScript", "C++"],
    "Frameworks & Outils": ["React", "Django", "Spring Boot", "TensorFlow"],
    "Bases de données": ["MySQL", "MongoDB", "PostgreSQL"],
    "Intelligence Artificielle": ["Machine Learning", "Deep Learning", "NLP", "Computer Vision"],
    "Recherche & Analyse": ["Analyse statistique", "Visualisation de données"],
    "Enseignement": ["Pédagogie", "Conception pédagogique"],
    "Gestion de projet": ["Scrum", "Agile", "Jira"],
    "Soft Skills": ["Communication", "Leadership", "Travail d'équipe"]
  };

  const openAddModal = () => {
    setFormData({
      name: '',
      level: 3,
      category: '',
      displayOrder: skills?.length || 0 // ✅ Correction pour éviter undefined
    });
    setEditIndex(null);
    setIsModalOpen(true);
  };

  const openEditModal = (index) => {
    const skillToEdit = skills[index];
    setFormData({ ...skillToEdit });
    setEditIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditIndex(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'level' ? parseInt(value, 10) : value
    }));
  };

  const handleSubmit = () => {
    if (!formData.name?.trim() || !formData.category?.trim()) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    if (editIndex !== null) {
      onUpdate(editIndex, formData);
    } else {
      onAdd(formData);
    }
    closeModal();
  };

  const detectCategory = (skillName) => {
    const skillLower = skillName.toLowerCase();
    if (['python', 'java', 'javascript', 'c++', 'sql'].some(term =>
        skillLower.includes(term) ||
        term.includes(skillLower)
    )) return 'Langages de programmation';
    if (['react', 'angular', 'django', 'spring boot', 'docker'].some(term =>
        skillLower.includes(term) ||
        term.includes(skillLower)
    )) return 'Frameworks & Outils';
    if (['machine learning', 'ai', 'deep learning', 'nlp', 'data mining'].some(term =>
        skillLower.includes(term) ||
        term.includes(skillLower)
    )) return 'Intelligence Artificielle';
    if (['analyse', 'statistique', 'méthodologie', 'données'].some(term =>
        skillLower.includes(term)
    )) return 'Recherche & Analyse';
    if (['pédagogie', 'enseignement', 'formation', 'cours'].some(term =>
        skillLower.includes(term)
    )) return 'Enseignement';
    if (['gestion', 'projet', 'jira', 'trello', 'kanban'].some(term =>
        skillLower.includes(term)
    )) return 'Gestion de projet';
    if (['communication', 'équipe', 'leadership', 'pratique', 'collaboration'].some(term =>
        skillLower.includes(term)
    )) return 'Soft Skills';
    return 'Autre';
  };

  const handleQuickAdd = (skillName, category) => {
    const newSkill = {
      name: skillName,
      level: 3,
      category: category || detectCategory(skillName),
      displayOrder: skills?.length + index || 0
    };
    onAdd(newSkill);
  };

  const handleMoveUp = (index) => {
    if (index > 0 && onUpdate) {
      const newSkills = [...skills];
      [newSkills[index - 1], newSkills[index]] = [newSkills[index], newSkills[index - 1]];
      onUpdate(index - 1, newSkills[index - 1]);
      onUpdate(index, newSkills[index]);
    }
  };

  const handleMoveDown = (index) => {
    if (index < skills.length - 1 && onUpdate) {
      const newSkills = [...skills];
      [newSkills[index], newSkills[index + 1]] = [newSkills[index + 1], newSkills[index]];
      onUpdate(index, newSkills[index]);
      onUpdate(index + 1, newSkills[index + 1]);
    }
  };

  const getTypeColor = (category) => {
    switch (category) {
      case 'Langages de programmation': return 'bg-blue-100 text-blue-800';
      case 'Frameworks & Outils': return 'bg-green-100 text-green-800';
      case 'Intelligence Artificielle': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAvailableSuggestions = () => {
    return Object.entries(skillSuggestions).map(([cat, suggestions]) => ({
      category: cat,
      suggestions: suggestions.filter(s => !skills.some(existing => existing.name === s))
    }));
  };

  const handleGenerateFromExperience = async () => {
    if (!onEnhanceContent) {
      alert('Fonctionnalité IA non disponible.');
      return;
    }

    setIsEnhancing(true);
    try {
      const prompt = `Suggère 8 compétences techniques basées sur mes expériences professionnelles.
      Format: Une compétence par ligne, avec niveau de maîtrise (1 à 5), exemple:
      Python - 5
      Deep Learning - 4`;
      const response = await onEnhanceContent('skills', prompt);
      const lines = response.split('\n').map(l => l.trim()).filter(Boolean);

      lines.forEach((line, index) => {
        const parts = line.split(' - ');
        if (parts.length === 2) {
          const name = parts[0].replace(/^\d+\.\s*/, '');
          const level = Math.min(parseInt(parts[1], 10) || 3, 5);
          const category = detectCategory(name);
          setTimeout(() => {
            onAdd({
              name,
              level,
              category,
              displayOrder: (skills?.length || 0) + index
            });
          }, index * 200);
        }
      });
    } catch (error) {
      console.error('Erreur lors de la génération:', error);
      alert('Erreur IA. Réessayez.');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerateSkillsByField = async (field) => {
    if (!onEnhanceContent) return;

    setIsEnhancing(true);
    try {
      const prompt = `Génère 8 compétences techniques essentielles pour un enseignant-chercheur en ${field}.
      Format: Une compétence par ligne.`;

      const response = await onEnhanceContent('skills', prompt);
      const lines = response.split('\n').map(line => line.trim()).filter(Boolean);

      lines.forEach((line, index) => {
        setTimeout(() => {
          const category = detectCategory(line);
          onAdd({
            name: line.replace(/^\d+\.\s*/, ''),
            level: 3,
            category,
            displayOrder: (skills?.length || 0) + index
          });
        }, index * 200);
      });
    } catch (error) {
      console.error('Erreur lors de la génération:', error);
      alert("Erreur IA. Veuillez réessayer.");
    } finally {
      setIsEnhancing(false);
    }
  };

  const sortedSkills = [...skills].sort((a, b) => a.displayOrder - b.displayOrder);

  // Composant Modal avec createPortal
  const Modal = () => {
    if (!isModalOpen) return null;

    return createPortal(
      <div className="modal-overlay-root">
        {/* Overlay */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-50 backdrop-blur-sm"
          onClick={closeModal}
          style={{ zIndex: 999999 }}
        ></div>
        {/* Contenu du modal */}
        <div className="fixed inset-0 flex items-center justify-center p-4" style={{ zIndex: 1000000 }}>
          <div
            className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  {editIndex !== null ? "Modifier la compétence" : "Ajouter une compétence"}
                </h3>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom de la compétence *</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Ex: Python, Leadership..."
                />
                <div className="mt-2">
                  <p className="text-xs text-gray-500 mb-1">Suggestions rapides :</p>
                  <div className="flex flex-wrap gap-1">
                    {['Python', 'Machine Learning', 'Enseignement', 'Communication'].map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, name: suggestion }))}
                        className="text-xs px-2 py-1 bg-indigo-50 border border-indigo-200 rounded text-indigo-700 hover:bg-indigo-100 transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="level" className="block text-sm font-medium text-gray-700">Niveau de maîtrise *</label>
                <select
                  id="level"
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  {[1, 2, 3, 4, 5].map((level) => (
                    <option key={level} value={level}>{level}/5</option>
                  ))}
                </select>
                <div className="mt-2 p-2 bg-gray-50 rounded">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Débutant</span><span>Moyen</span><span>Expert</span>
                  </div>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        className={`h-2 flex-1 rounded ${
                          level <= formData.level
                            ? 'bg-gradient-to-r from-indigo-400 to-purple-500'
                            : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">Catégorie *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!formData.name || !formData.category}
                className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded hover:bg-indigo-700 disabled:opacity-50"
              >
                {editIndex !== null ? "Mettre à jour" : "Ajouter"}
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
            <Star className="h-5 w-5 mr-2 text-indigo-500" />
            Compétences
          </h3>
          <p className="mt-1 text-sm text-gray-500">Ajoutez vos compétences techniques et humaines</p>
        </div>
        <div className="flex gap-2">
          {onEnhanceContent && (
            <>
              <button
                onClick={handleGenerateFromExperience}
                disabled={isEnhancing}
                className="inline-flex items-center px-3 py-2 border border-purple-300 text-purple-700 bg-purple-50 hover:bg-purple-100 focus:outline-none rounded-md disabled:opacity-50"
              >
                <Sparkles className="-ml-0.5 mr-2 h-4 w-4" />
                Générer IA
              </button>
              <div className="relative group">
                <button
                  disabled={isEnhancing}
                  className="inline-flex items-center px-3 py-2 border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:outline-none rounded-md disabled:opacity-50"
                >
                  <Lightbulb className="-ml-0.5 mr-2 h-4 w-4" />
                  Suggérées
                </button>
                <div className="absolute right-0 mt-1 w-64 bg-white border border-gray-200 rounded shadow hidden group-hover:block">
                  <div className="py-1">
                    {Object.keys(skillSuggestions).map(cat => (
                      <button
                        key={cat}
                        onClick={() => handleGenerateSkillsByField(cat)}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center px-3 py-2 border border-transparent text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none rounded-md"
          >
            <Plus className="-ml-0.5 mr-2 h-4 w-4" />
            Ajouter une compétence
          </button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="mb-6 flex justify-between items-center p-3 bg-gray-50 rounded">
        <div className="flex items-center text-sm text-gray-600">
          <CheckCircle className="h-4 w-4 mr-2 text-indigo-500" />
          <span>{sortedSkills.length} compétence{sortedSkills.length !== 1 ? 's' : ''}</span>
        </div>
        {onEnhanceContent && (
          <button
            onClick={handleGenerateFromExperience}
            disabled={isEnhancing}
            className="inline-flex items-center px-3 py-1.5 border border-purple-300 text-purple-700 bg-purple-50 hover:bg-purple-100 text-xs font-medium rounded disabled:opacity-50"
          >
            <Sparkles className="h-3 w-3 mr-1" />
            {isEnhancing ? 'Génération...' : 'Compétences suggérées'}
          </button>
        )}
      </div>

      {/* Liste des compétences */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedSkills.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-gray-50 rounded-lg">
            <Star className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune compétence ajoutée</h3>
            <p className="mt-1 text-sm text-gray-500">Commencez par ajouter quelques compétences.</p>
          </div>
        ) : (
          sortedSkills.map((skill, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 flex justify-between items-start bg-white hover:bg-gray-50"
            >
              <div>
                <h4 className="font-medium text-gray-900">{skill.name}</h4>
                <p className="text-xs text-gray-500">{skill.category}</p>
                <div className="mt-2 flex space-x-1">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`h-2 flex-1 rounded ${
                        level <= skill.level ? 'bg-indigo-500' : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex gap-1 ml-2">
                <button
                  onClick={() => handleMoveUp(index)}
                  disabled={index === 0}
                  className={`p-1 text-gray-400 hover:text-gray-500 ${index === 0 ? 'opacity-50' : ''}`}
                >
                  <ChevronUp className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleMoveDown(index)}
                  disabled={index === skills.length - 1}
                  className={`p-1 text-gray-400 hover:text-gray-500 ${index === skills.length - 1 ? 'opacity-50' : ''}`}
                >
                  <ChevronDown className="h-5 w-5" />
                </button>
                <button
                  onClick={() => openEditModal(index)}
                  className="p-1 text-gray-400 hover:text-gray-500"
                >
                  <Pencil className="h-5 w-5" />
                </button>
                <button
                  onClick={() => onRemove(index)}
                  className="p-1 text-red-400 hover:text-red-600"
                >
                  <Trash className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Suggestions initiales */}
      {sortedSkills.length === 0 && onEnhanceContent && (
        <div className="my-6 bg-purple-50 border border-purple-200 rounded p-4">
          <h4 className="text-sm font-medium text-purple-800 mb-3 flex items-center">
            <Lightbulb className="h-4 w-4 mr-2" />
            Suggestions rapides
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {['Python', 'Machine Learning', 'Recherche', 'Enseignement'].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleQuickAdd(suggestion)}
                className="text-xs px-2 py-1 bg-white border border-purple-200 rounded text-purple-700 hover:bg-purple-100"
              >
                + {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-8 pt-5 border-t border-gray-200 flex justify-between">
        <button onClick={onPrevious} className="flex items-center text-gray-700 hover:text-gray-900">
          <ChevronLeft className="mr-2 h-4 w-4" /> Précédent
        </button>
        <button
          onClick={onNext}
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700"
        >
          Suivant: Langues <ChevronRight className="ml-2 h-4 w-4" />
        </button>
      </div>

      {/* Modal */}
      <Modal />
    </div>
  );
};

export default SkillsSection;