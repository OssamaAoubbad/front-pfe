import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import courseApi from '../../services/api/course.service';
import { 
  Book, 
  BookOpen, 
  CheckCircle, 
  Clock, 
  GraduationCap, 
  HelpCircle, 
  ArrowLeft, 
  Save,
  Plus,
  Tag,
  Target,
  FileText,
  Trash2,
  X,
  Calendar,
  Building,
  Eye
} from 'lucide-react';

const CreateCourse = () => {
  const navigate = useNavigate();
  
  // État initial complet aligné avec le modèle backend
  const [formState, setFormState] = useState({
    title: '',
    description: '',
    level: '',
    department: '',
    academicYear: '',
    estimatedHours: '',
    learningObjectives: [''],
    keywords: [''],
    resources: [],
    published: false
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preview, setPreview] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  // Liste des niveaux basée sur le backend
  const courseLevels = [
    { value: 'UNDERGRADUATE', label: 'Licence' },
    { value: 'GRADUATE', label: 'Master' },
    { value: 'DOCTORAL', label: 'Doctorat' },
    { value: 'PROFESSIONAL', label: 'Formation Continue' }
  ];

  // Types de ressources depuis le backend
  const resourceTypes = [
    { value: 'DOCUMENT', label: 'Document' },
    { value: 'VIDEO', label: 'Vidéo' },
    { value: 'PRESENTATION', label: 'Présentation' },
    { value: 'EXTERNAL_LINK', label: 'Lien externe' },
    { value: 'EXERCISE', label: 'Exercice' }
  ];

  // Générer automatiquement les années académiques
  const generateAcademicYears = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let i = 0; i < 5; i++) {
      years.push(`${currentYear + i}-${currentYear + i + 1}`);
    }
    return years;
  };

  const academicYears = generateAcademicYears();

  // Gérer les changements de formulaire
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Réinitialiser l'erreur pour ce champ s'il y en avait une
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  // Gestion des objectifs d'apprentissage
  const handleObjectiveChange = (index, value) => {
    const updatedObjectives = [...formState.learningObjectives];
    updatedObjectives[index] = value;
    setFormState(prev => ({
      ...prev,
      learningObjectives: updatedObjectives
    }));
  };

  const addObjective = () => {
    setFormState(prev => ({
      ...prev,
      learningObjectives: [...prev.learningObjectives, '']
    }));
  };

  const removeObjective = (index) => {
    const updatedObjectives = [...formState.learningObjectives];
    updatedObjectives.splice(index, 1);
    setFormState(prev => ({
      ...prev,
      learningObjectives: updatedObjectives.length ? updatedObjectives : ['']
    }));
  };

  // Gestion des mots-clés
  const handleKeywordChange = (index, value) => {
    const updatedKeywords = [...formState.keywords];
    updatedKeywords[index] = value;
    setFormState(prev => ({
      ...prev,
      keywords: updatedKeywords
    }));
  };

  const addKeyword = () => {
    setFormState(prev => ({
      ...prev,
      keywords: [...prev.keywords, '']
    }));
  };

  const removeKeyword = (index) => {
    const updatedKeywords = [...formState.keywords];
    updatedKeywords.splice(index, 1);
    setFormState(prev => ({
      ...prev,
      keywords: updatedKeywords.length ? updatedKeywords : ['']
    }));
  };

  // Gestion des ressources
  const [newResource, setNewResource] = useState({
    name: '',
    url: '',
    type: 'DOCUMENT'
  });

  const handleResourceChange = (e) => {
    const { name, value } = e.target;
    setNewResource(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addResource = () => {
    if (newResource.name && newResource.url) {
      setFormState(prev => ({
        ...prev,
        resources: [...prev.resources, { ...newResource, id: Date.now() }]
      }));
      setNewResource({
        name: '',
        url: '',
        type: 'DOCUMENT'
      });
    }
  };

  const removeResource = (id) => {
    setFormState(prev => ({
      ...prev,
      resources: prev.resources.filter(resource => resource.id !== id)
    }));
  };

  // Fonction de validation du formulaire
  const validateForm = () => {
    const errors = {};
    
    // Validation des champs obligatoires
    if (!formState.title.trim()) {
      errors.title = "Le titre du cours est obligatoire.";
    }
    
    if (!formState.level) {
      errors.level = "Le niveau académique est obligatoire.";
    }
    
    if (!formState.academicYear) {
      errors.academicYear = "L'année académique est obligatoire.";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Navigation entre les étapes
  const nextStep = () => {
    // Validation basique pour les champs obligatoires selon l'étape
    if (currentStep === 1) {
      if (!formState.title) {
        setFormErrors({ title: "Le titre du cours est obligatoire." });
        return;
      }
    }
    
    if (currentStep === 2) {
      if (!formState.level) {
        setFormErrors({ level: "Le niveau académique est obligatoire." });
        return;
      }
      
      if (!formState.academicYear) {
        setFormErrors({ academicYear: "L'année académique est obligatoire." });
        return;
      }
    }

    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  // Construire l'objet à envoyer au backend
  const buildCourseObject = () => {
    // Filtrer les objectifs et mots-clés vides
    const filteredObjectives = formState.learningObjectives.filter(obj => obj.trim() !== '');
    const filteredKeywords = formState.keywords.filter(kw => kw.trim() !== '');
    
    return {
      title: formState.title,
      description: formState.description,
      level: formState.level,
      department: formState.department,
      academicYear: formState.academicYear,
      estimatedHours: formState.estimatedHours,
      learningObjectives: filteredObjectives,
      keywords: filteredKeywords,
      resources: formState.resources.map(({ id, ...rest }) => rest), // Supprimer l'id temporaire
      published: formState.published
    };
  };

  // Fonction pour soumettre le formulaire
const submitForm = async () => {
  if (!validateForm()) {
    // Si le formulaire a des erreurs, ne pas continuer
    return;
  }

  setIsSubmitting(true);

  try {
    const courseData = buildCourseObject();
    console.log("Données du cours à envoyer:", courseData);

    // Appel au service API pour créer le cours
    const result = await courseApi.createCourse(courseData);

    if (result.success) {
      console.log("Cours créé avec succès :", result.data);
      // Redirection vers la liste des cours après création réussie
      navigate('/courses');
    } else {
      console.error("Échec de la création du cours :", result.error);
      // Afficher l'erreur à l'utilisateur si nécessaire
      alert(`Erreur lors de la création du cours : ${result.error.message}`);
    }
  } catch (error) {
    console.error("Une erreur inattendue est survenue :", error);
    alert("Une erreur est survenue lors de la création du cours.");
  } finally {
    setIsSubmitting(false);
  }
};

  // Gestionnaire de soumission du formulaire - empêche la soumission automatique
  const handleSubmit = (e) => {
    e.preventDefault();
    

    if (currentStep === 4 && !preview) {
      submitForm();
    }
  };

  // Toggle preview mode
  const togglePreview = () => {
    setPreview(!preview);
  };

  // Calculer la progression du formulaire
  const progress = (currentStep / 4) * 100;

  // Rendu conditionnel des étapes du formulaire
  const renderStep = () => {
    if (preview) {
      return renderPreview();
    }

    switch (currentStep) {
      case 1: // Informations de base
        return (
          <div className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Titre du cours <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formState.title}
                onChange={handleChange}
                className={`w-full px-4 py-2 border ${formErrors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-white`}
                placeholder="ex: Introduction à la programmation web"
                required
              />
              {formErrors.title && (
                <p className="mt-1 text-sm text-red-500">{formErrors.title}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description du cours
              </label>
              <textarea
                id="description"
                name="description"
                value={formState.description}
                onChange={handleChange}
                rows="5"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-white"
                placeholder="Décrivez le contenu et les objectifs de votre cours..."
              />
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Une description claire aidera vos étudiants à comprendre ce qu'ils vont apprendre.
              </p>
            </div>
            
            <div>
              <label htmlFor="department" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Département
              </label>
              <div className="flex items-center">
                <Building className="w-5 h-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  id="department"
                  name="department"
                  value={formState.department}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-white"
                  placeholder="ex: Informatique et Sciences de l'Information"
                />
              </div>
            </div>
          </div>
        );
      
      case 2: // Paramètres académiques
        return (
          <div className="space-y-6">
            <div>
              <label htmlFor="level" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Niveau <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <GraduationCap className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  id="level"
                  name="level"
                  value={formState.level}
                  onChange={handleChange}
                  className={`w-full pl-10 px-4 py-2 border ${formErrors.level ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-white`}
                  required
                >
                  <option value="">Sélectionner un niveau</option>
                  {courseLevels.map(level => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
                {formErrors.level && (
                  <p className="mt-1 text-sm text-red-500">{formErrors.level}</p>
                )}
              </div>
            </div>
            
            <div>
              <label htmlFor="academicYear" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Année académique <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  id="academicYear"
                  name="academicYear"
                  value={formState.academicYear}
                  onChange={handleChange}
                  className={`w-full pl-10 px-4 py-2 border ${formErrors.academicYear ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-white`}
                  required
                >
                  <option value="">Sélectionner une année</option>
                  {academicYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                {formErrors.academicYear && (
                  <p className="mt-1 text-sm text-red-500">{formErrors.academicYear}</p>
                )}
              </div>
            </div>
            
            <div>
              <label htmlFor="estimatedHours" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Durée estimée (heures)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Clock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="number"
                  id="estimatedHours"
                  name="estimatedHours"
                  value={formState.estimatedHours}
                  onChange={handleChange}
                  min="1"
                  className="w-full pl-10 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-white"
                  placeholder="ex: 30"
                />
              </div>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Estimez le nombre total d'heures que les étudiants passeront sur ce cours.
              </p>
            </div>
          </div>
        );
      
      case 3: // Objectifs et Mots-clés
        return (
          <div className="space-y-8">
            {/* Objectifs d'apprentissage */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-lg font-medium text-gray-800 dark:text-gray-200">
                  Objectifs d'apprentissage
                </label>
                <button
                  type="button"
                  onClick={addObjective}
                  className="flex items-center text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  <Plus className="w-4 h-4 mr-1" /> Ajouter un objectif
                </button>
              </div>
              <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
                Définissez ce que les étudiants apprendront dans ce cours.
              </p>
              
              <div className="space-y-3">
                {formState.learningObjectives.map((objective, index) => (
                  <div key={index} className="flex items-center">
                    <div className="flex-shrink-0 mr-2">
                      <Target className="w-5 h-5 text-blue-500" />
                    </div>
                    <input
                      type="text"
                      value={objective}
                      onChange={(e) => handleObjectiveChange(index, e.target.value)}
                      className="flex-grow px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-white"
                      placeholder="ex: Comprendre les principes fondamentaux de..."
                    />
                    <button
                      type="button"
                      onClick={() => removeObjective(index)}
                      className="ml-2 p-1 text-gray-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                      disabled={formState.learningObjectives.length === 1}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Mots-clés */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-lg font-medium text-gray-800 dark:text-gray-200">
                  Mots-clés
                </label>
                <button
                  type="button"
                  onClick={addKeyword}
                  className="flex items-center text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  <Plus className="w-4 h-4 mr-1" /> Ajouter un mot-clé
                </button>
              </div>
              <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
                Ajoutez des mots-clés pour améliorer la découvrabilité de votre cours.
              </p>
              
              <div className="flex flex-wrap gap-2">
                {formState.keywords.map((keyword, index) => (
                  <div key={index} className="flex items-center bg-gray-100 dark:bg-gray-700 px-3 py-1.5 rounded-full">
                    <Tag className="w-4 h-4 text-gray-500 dark:text-gray-400 mr-2" />
                    <input
                      type="text"
                      value={keyword}
                      onChange={(e) => handleKeywordChange(index, e.target.value)}
                      className="bg-transparent border-none focus:ring-0 p-0 w-auto text-gray-700 dark:text-gray-300"
                      placeholder="Nouveau mot-clé"
                    />
                    <button
                      type="button"
                      onClick={() => removeKeyword(index)}
                      className="ml-1 text-gray-400 hover:text-red-500 dark:hover:text-red-400"
                      disabled={formState.keywords.length === 1}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 4: // Ressources et Options de publication
        return (
          <div className="space-y-8">
            {/* Ressources du cours */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-lg font-medium text-gray-800 dark:text-gray-200">
                  Ressources du cours
                </label>
              </div>
              <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
                Ajoutez des documents, vidéos et autres ressources pour enrichir votre cours.
              </p>
              
              {/* Formulaire d'ajout de ressource */}
              <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700 mb-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="resourceName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Nom
                    </label>
                    <input
                      type="text"
                      id="resourceName"
                      name="name"
                      value={newResource.name}
                      onChange={handleResourceChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-white"
                      placeholder="ex: Supports de cours (PDF)"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="resourceType" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Type
                    </label>
                    <select
                      id="resourceType"
                      name="type"
                      value={newResource.type}
                      onChange={handleResourceChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-white"
                    >
                      {resourceTypes.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="resourceUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      URL / Lien
                    </label>
                    <input
                      type="text"
                      id="resourceUrl"
                      name="url"
                      value={newResource.url}
                      onChange={handleResourceChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-white"
                      placeholder="https://..."
                    />
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={addResource}
                  disabled={!newResource.name || !newResource.url}
                  className={`mt-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                    (!newResource.name || !newResource.url) ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <Plus className="w-4 h-4 mr-2" /> Ajouter cette ressource
                </button>
              </div>
              
              {/* Liste des ressources */}
              {formState.resources.length > 0 ? (
                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                    {formState.resources.map((resource) => (
                      <li key={resource.id} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            {resource.type === 'DOCUMENT' && <FileText className="w-6 h-6 text-blue-500" />}
                            {resource.type === 'VIDEO' && <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
                            {resource.type === 'PRESENTATION' && <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>}
                            {resource.type === 'EXTERNAL_LINK' && <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>}
                            {resource.type === 'EXERCISE' && <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>}
                          </div>
                          <div className="ml-4">
                            <h4 className="text-sm font-medium text-gray-900 dark:text-white">{resource.name}</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{resourceTypes.find(t => t.value === resource.type)?.label}</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <a 
                            href={resource.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 mr-3"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                          </a>
                          <button
                            type="button"
                            onClick={() => removeResource(resource.id)}
                            className="text-gray-400 hover:text-red-500 dark:hover:text-red-400"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="bg-gray-50 dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">Aucune ressource ajoutée</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Ajoutez des ressources pour enrichir votre cours
                  </p>
                </div>
              )}
            </div>
            
            {/* Options de publication */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-100 dark:border-blue-800">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="published"
                    name="published"
                    type="checkbox"
                    checked={formState.published}
                    onChange={(e) => setFormState(prev => ({ ...prev, published: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="published" className="font-medium text-blue-800 dark:text-blue-300">
                    Publier immédiatement
                  </label>
                  <p className="text-blue-700 dark:text-blue-400">
                    Si non coché, le cours sera enregistré en tant que brouillon et ne sera pas visible par les étudiants.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  // Rendu du mode prévisualisation
  const renderPreview = () => {
    const getLevelDisplayName = (levelValue) => {
      const level = courseLevels.find(l => l.value === levelValue);
      return level ? level.label : '';
    };
    
    return (
      <div className="space-y-8">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
          <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 flex items-center">
            <Eye className="w-5 h-5 mr-2" />
            Prévisualisation du cours
          </h3>
          <p className="text-blue-700 dark:text-blue-400 mt-1">
            Voici comment votre cours apparaîtra aux étudiants.
          </p>
        </div>
        
        {/* En-tête du cours */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                {formState.level && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                    {getLevelDisplayName(formState.level)}
                  </span>
                )}
                {formState.department && (
                  <span className="ml-2 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                    {formState.department}
                  </span>
                )}
              </div>
              {formState.academicYear && (
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Année: {formState.academicYear}
                </span>
              )}
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              {formState.title || "Titre du cours"}
            </h2>
            
            <div className="prose dark:prose-invert prose-sm max-w-none">
              <p>{formState.description || "Aucune description fournie."}</p>
            </div>
            
            {formState.estimatedHours && (
              <div className="mt-4 flex items-center text-sm text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4 mr-1" />
                <span>
                  Durée estimée: {formState.estimatedHours} heures
                </span>
              </div>
            )}
          </div>
          
          {/* Objectifs d'apprentissage */}
          {formState.learningObjectives.some(obj => obj.trim() !== '') && (
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                Objectifs d'apprentissage
              </h3>
              <ul className="space-y-2">
                {formState.learningObjectives.map((objective, index) => (
                  objective.trim() !== '' && (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">{objective}</span>
                    </li>
                  )
                ))}
              </ul>
            </div>
          )}
          
          {/* Mots-clés */}
          {formState.keywords.some(kw => kw.trim() !== '') && (
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                Mots-clés
              </h3>
              <div className="flex flex-wrap gap-2">
                {formState.keywords.map((keyword, index) => (
                  keyword.trim() !== '' && (
                    <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                      <Tag className="w-3 h-3 mr-1" />
                      {keyword}
                    </span>
                  )
                ))}
              </div>
            </div>
          )}
          
          {/* Ressources */}
          {formState.resources.length > 0 && (
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                Ressources du cours
              </h3>
              <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                {formState.resources.map((resource) => (
                  <li key={resource.id} className="py-3 flex items-center">
                    <div className="flex-shrink-0 mr-3">
                      {resource.type === 'DOCUMENT' && <FileText className="w-5 h-5 text-blue-500" />}
                      {resource.type === 'VIDEO' && <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
                      {resource.type === 'PRESENTATION' && <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>}
                      {resource.type === 'EXTERNAL_LINK' && <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>}
                      {resource.type === 'EXERCISE' && <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white">{resource.name}</h4>
                    </div>
                    <div className="ml-auto">
                      <a 
                        href={resource.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
                      >
                        Accéder <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <button 
              onClick={() => navigate('/courses')}
              className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Retour aux cours
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Créer un nouveau cours</h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl">
                Complétez les informations pour créer un nouveau cours dans votre portefeuille d'enseignement.
              </p>
            </div>
            
            {/* Bouton de prévisualisation */}
            <button
              type="button"
              onClick={togglePreview}
              className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Eye className="w-5 h-5 mr-2" />
              {preview ? "Retour à l'édition" : "Prévisualiser"}
            </button>
          </div>
        </div>
        
        {/* Barre de progression (seulement en mode édition) */}
        {!preview && (
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Étape {currentStep} sur 4
              </span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <div 
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-in-out" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            <div className="flex justify-between mt-3 text-xs">
              <div className={`flex flex-col items-center ${currentStep >= 1 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
                <div className={`w-8 h-8 flex items-center justify-center rounded-full mb-1 ${currentStep >= 1 ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}>
                  1
                </div>
                <span>Informations</span>
              </div>
              <div className={`flex flex-col items-center ${currentStep >= 2 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
                <div className={`w-8 h-8 flex items-center justify-center rounded-full mb-1 ${currentStep >= 2 ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}>
                  2
                </div>
                <span>Paramètres</span>
              </div>
              <div className={`flex flex-col items-center ${currentStep >= 3 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
                <div className={`w-8 h-8 flex items-center justify-center rounded-full mb-1 ${currentStep >= 3 ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}>
                  3
                </div>
                <span>Objectifs</span>
              </div>
              <div className={`flex flex-col items-center ${currentStep >= 4 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
                <div className={`w-8 h-8 flex items-center justify-center rounded-full mb-1 ${currentStep >= 4 ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}>
                  4
                </div>
                <span>Ressources</span>
              </div>
            </div>
          </div>
        )}
        
        {/* Formulaire principal */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <form onSubmit={handleSubmit}>
            {renderStep()}
            
            {/* Boutons de navigation */}
            <div className="mt-8 flex justify-between">
              {currentStep > 1 && !preview ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <span className="flex items-center">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Précédent
                  </span>
                </button>
              ) : (
                <div></div>
              )}
              
              {currentStep < 4 && !preview ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
                >
                  Continuer
                </button>
              ) : preview ? (
                <button
                  type="button"
                  onClick={togglePreview}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
                >
                  Retour à l'édition
                </button>
              ) : (
                <button
                  type="button" // Changé de "submit" à "button" pour éviter la soumission automatique du formulaire
                  onClick={submitForm} // Appel direct de la fonction submitForm
                  disabled={isSubmitting}
                  className={`px-6 py-2 bg-green-600 text-white rounded-lg shadow-sm hover:bg-green-700 transition-colors flex items-center ${
                    isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Création en cours...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      Créer le cours
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
        
        {/* Aide contextuelle */}
        <div className="mt-8 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-start">
            <HelpCircle className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">Besoin d'aide ?</h4>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {currentStep === 1 && "Donnez un titre clair et une description détaillée pour aider vos étudiants à comprendre votre cours."}
                {currentStep === 2 && "Le niveau et l'année académique aideront à catégoriser votre cours dans votre portfolio."}
                {currentStep === 3 && "Définissez clairement les objectifs pédagogiques pour guider les attentes de vos étudiants."}
                {currentStep === 4 && "Ajoutez des ressources pour enrichir l'expérience d'apprentissage de vos étudiants."}
                {preview && "Ce mode vous permet de prévisualiser votre cours tel qu'il apparaîtra aux étudiants."}
              </p>
              <a href="#" className="mt-2 inline-block text-sm text-blue-600 dark:text-blue-400 hover:underline">
                Consulter le guide complet
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCourse;