import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import cvApi from '../../services/api/cv.service';// Import du service CV
import { 
  User, BookOpen, Briefcase, GraduationCap, 
  Globe, FileText, Eye, Save, 
  ArrowLeft, X, Sparkles, Download, Share,
  Plus, Pencil, Trash2, ArrowUp, ArrowDown,
  Lightbulb, Languages, Copy, CheckCircle
} from 'lucide-react';

// Import des composants de section du CV
import InfoSection from './InfoSection';
import EducationSection from './EducationSection';
import ExperienceSection from './ExperienceSection';
import SkillsSection from './SkillsSection';
import LanguagesSection from './LanguageSection';
import PublicationsSection from './PublicationsSection';
import CvPreview from './CvReview';

const ProfileCv = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('info');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [notification, setNotification] = useState(null);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [validationResult, setValidationResult] = useState(null);
  
  // État pour stocker les données du CV
  const [cv, setCv] = useState({
    id: null,
    title: '',
    summary: '',
    educations: [],
    experiences: [],
    skills: [],
    languages: [],
    publicationIds: [],
    websiteUrl: '',
    linkedinUrl: '',
    researchGateUrl: '',
    orcidId: '',
    completenessScore: 0,
    aiSuggestions: [],
    validationErrors: [],
    validationWarnings: []
  });

  // Spinner de chargement personnalisé
  const LoadingSpinner = ({ size = 'w-5 h-5', color = 'text-white' }) => (
    <div className={`animate-spin ${size} border-2 border-current border-t-transparent rounded-full ${color}`}></div>
  );

  // Chargement des données du CV
  useEffect(() => {
    const fetchCv = async () => {
      try {
        setIsLoading(true);
        const response = await cvApi.getUserCV(); // ou l'ID utilisateur
        
        if (response.success) {
          setCv(response.data);
          setValidationResult({
            isValid: response.data.isValid,
            errors: response.data.validationErrors || [],
            warnings: response.data.validationWarnings || [],
            completenessScore: response.data.completenessScore || 0
          });
        } else {
          throw new Error(response.error);
        }
        setNotification(null);
      } catch (error) {
        console.error('Erreur lors du chargement du CV:', error);
        setNotification({
          type: 'error',
          message: 'Impossible de charger les informations du CV. Veuillez réessayer.'
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchCv();
  }, []);

  // Sauvegarde du CV
  const handleSave = async () => {
    try {
      setIsSaving(true);
      let response;
      
      if (cv.id) {
        // Mise à jour
        response = await cvApi.updateCV(cv.id, cv);
      } else {
        // Création
        response = await cvApi.createCV(cv);
      }
      
      if (response.success) {
        setCv(response.data);
        setNotification({
          type: 'success',
          message: 'CV sauvegardé avec succès'
        });
        
        // Valider le CV après sauvegarde
        await validateCv(response.data.id);
      } else {
        throw new Error(response.error);
      }
      
      setTimeout(() => setNotification(null), 3000);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du CV:', error);
      setNotification({
        type: 'error',
        message: 'Impossible de sauvegarder le CV. Veuillez réessayer.'
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Validation du CV
  const validateCv = async (cvId = cv.id) => {
    if (!cvId) return;
    
    try {
      const response = await cvApi.validateCV(cvId);
      if (response.success) {
        setValidationResult(response.data);
      }
    } catch (error) {
      console.error('Erreur lors de la validation:', error);
    }
  };

  // Génération de résumé avec IA
  const handleGenerateSummary = async () => {
    try {
      if (!cv.id) {
        setNotification({
          type: 'warning',
          message: "Veuillez d'abord sauvegarder votre CV avant de générer un résumé."
        });
        return;
      }
      
      setIsGenerating(true);
      const response = await cvApi.generateSummary(cv.id);
      
      if (response.success) {
        setCv({ ...cv, summary: response.data });
        setNotification({
          type: 'success',
          message: 'Résumé généré avec succès par l\'IA'
        });
      } else {
        throw new Error(response.error);
      }
      
      setTimeout(() => setNotification(null), 3000);
    } catch (error) {
      console.error('Erreur lors de la génération du résumé:', error);
      setNotification({
        type: 'error',
        message: 'Impossible de générer le résumé. Veuillez réessayer.'
      });
    } finally {
      setIsGenerating(false);
    }
  };

  // Obtenir des suggestions IA
  const handleGetSuggestions = async () => {
    if (!cv.id) {
      setNotification({
        type: 'warning',
        message: "Veuillez d'abord sauvegarder votre CV."
      });
      return;
    }

    try {
      setIsGenerating(true);
      const response = await cvApi.getSuggestions(cv.id);
      
      if (response.success) {
        setAiSuggestions(response.data);
        setShowAiPanel(true);
        setNotification({
          type: 'success',
          message: 'Suggestions générées par l\'IA'
        });
      } else {
        throw new Error(response.error);
      }
    } catch (error) {
      console.error('Erreur lors de la génération des suggestions:', error);
      setNotification({
        type: 'error',
        message: 'Impossible de générer les suggestions.'
      });
    } finally {
      setIsGenerating(false);
    }
  };

  // Améliorer le contenu avec IA
  const handleEnhanceContent = async (section, content) => {
    if (!cv.id) return content;

    try {
      const response = await cvApi.enhanceContent(cv.id, { section, content });
      if (response.success) {
        return response.data;
      }
    } catch (error) {
      console.error('Erreur lors de l\'amélioration:', error);
    }
    return content;
  };

  // Export PDF
  const handleExportPDF = async () => {
    if (!cv.id) {
      setNotification({
        type: 'warning',
        message: "Veuillez d'abord sauvegarder votre CV."
      });
      return;
    }

    try {
      const response = await cvApi.exportCV(cv.id, 'pdf');
      if (response.success) {
        setNotification({
          type: 'success',
          message: 'CV exporté en PDF avec succès'
        });
      }
    } catch (error) {
      console.error('Erreur lors de l\'export:', error);
      setNotification({
        type: 'error',
        message: 'Impossible d\'exporter le CV en PDF.'
      });
    }
  };

  // Mise à jour des informations personnelles
  const updatePersonalInfo = (data) => {
    setCv({ ...cv, ...data });
  };

  // Gestion des éducations avec API
  const addEducation = async (education) => {
    if (cv.id) {
      try {
        const response = await cvApi.addEducation(cv.id, education);
        if (response.success) {
          setCv({
            ...cv,
            educations: [...cv.educations, response.data]
          });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de l\'ajout de formation:', error);
      }
    }
    
    // Fallback pour mode hors ligne
    const displayOrder = cv.educations.length > 0 
      ? Math.max(...cv.educations.map(e => e.displayOrder || 0)) + 1 
      : 1;
    
    setCv({
      ...cv,
      educations: [...cv.educations, { ...education, displayOrder }]
    });
  };

  const updateEducation = async (index, education) => {
    if (cv.id && cv.educations[index]?.id) {
      try {
        const response = await cvApi.updateEducation(cv.id, cv.educations[index].id, education);
        if (response.success) {
          const newEducations = [...cv.educations];
          newEducations[index] = response.data;
          setCv({ ...cv, educations: newEducations });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de la mise à jour de formation:', error);
      }
    }
    
    // Fallback
    const newEducations = [...cv.educations];
    newEducations[index] = education;
    setCv({ ...cv, educations: newEducations });
  };

  const removeEducation = async (index) => {
    if (cv.id && cv.educations[index]?.id) {
      try {
        const response = await cvApi.deleteEducation(cv.id, cv.educations[index].id);
        if (response.success) {
          const newEducations = [...cv.educations];
          newEducations.splice(index, 1);
          setCv({ ...cv, educations: newEducations });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de la suppression de formation:', error);
      }
    }
    
    // Fallback
    const newEducations = [...cv.educations];
    newEducations.splice(index, 1);
    setCv({ ...cv, educations: newEducations });
  };

  // Gestion des expériences avec API (similaire aux éducations)
  const addExperience = async (experience) => {
    if (cv.id) {
      try {
        const response = await cvApi.addExperience(cv.id, experience);
        if (response.success) {
          setCv({
            ...cv,
            experiences: [...cv.experiences, response.data]
          });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de l\'ajout d\'expérience:', error);
      }
    }
    
    const displayOrder = cv.experiences.length > 0 
      ? Math.max(...cv.experiences.map(e => e.displayOrder || 0)) + 1 
      : 1;
    
    setCv({
      ...cv,
      experiences: [...cv.experiences, { ...experience, displayOrder }]
    });
  };

  const updateExperience = async (index, experience) => {
    if (cv.id && cv.experiences[index]?.id) {
      try {
        const response = await cvApi.updateExperience(cv.id, cv.experiences[index].id, experience);
        if (response.success) {
          const newExperiences = [...cv.experiences];
          newExperiences[index] = response.data;
          setCv({ ...cv, experiences: newExperiences });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de la mise à jour d\'expérience:', error);
      }
    }
    
    const newExperiences = [...cv.experiences];
    newExperiences[index] = experience;
    setCv({ ...cv, experiences: newExperiences });
  };

  const removeExperience = async (index) => {
    if (cv.id && cv.experiences[index]?.id) {
      try {
        const response = await cvApi.deleteExperience(cv.id, cv.experiences[index].id);
        if (response.success) {
          const newExperiences = [...cv.experiences];
          newExperiences.splice(index, 1);
          setCv({ ...cv, experiences: newExperiences });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de la suppression d\'expérience:', error);
      }
    }
    
    const newExperiences = [...cv.experiences];
    newExperiences.splice(index, 1);
    setCv({ ...cv, experiences: newExperiences });
  };

  // Gestion des compétences avec API
  const addSkill = async (skill) => {
    if (cv.id) {
      try {
        const response = await cvApi.addSkill(cv.id, skill);
        if (response.success) {
          setCv({
            ...cv,
            skills: [...cv.skills, response.data]
          });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de l\'ajout de compétence:', error);
      }
    }
    
    const displayOrder = cv.skills.length > 0 
      ? Math.max(...cv.skills.map(s => s.displayOrder || 0)) + 1 
      : 1;
    
    setCv({
      ...cv,
      skills: [...cv.skills, { ...skill, displayOrder }]
    });
  };

  const updateSkill = async (index, skill) => {
    if (cv.id && cv.skills[index]?.id) {
      try {
        const response = await cvApi.updateSkill(cv.id, cv.skills[index].id, skill);
        if (response.success) {
          const newSkills = [...cv.skills];
          newSkills[index] = response.data;
          setCv({ ...cv, skills: newSkills });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de la mise à jour de compétence:', error);
      }
    }
    
    const newSkills = [...cv.skills];
    newSkills[index] = skill;
    setCv({ ...cv, skills: newSkills });
  };

  const removeSkill = async (index) => {
    if (cv.id && cv.skills[index]?.id) {
      try {
        const response = await cvApi.deleteSkill(cv.id, cv.skills[index].id);
        if (response.success) {
          const newSkills = [...cv.skills];
          newSkills.splice(index, 1);
          setCv({ ...cv, skills: newSkills });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de la suppression de compétence:', error);
      }
    }
    
    const newSkills = [...cv.skills];
    newSkills.splice(index, 1);
    setCv({ ...cv, skills: newSkills });
  };

  // Gestion des langues avec API
  const addLanguage = async (language) => {
    if (cv.id) {
      try {
        const response = await cvApi.addLanguage(cv.id, language);
        if (response.success) {
          setCv({
            ...cv,
            languages: [...cv.languages, response.data]
          });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de l\'ajout de langue:', error);
      }
    }
    
    const displayOrder = cv.languages.length > 0 
      ? Math.max(...cv.languages.map(l => l.displayOrder || 0)) + 1 
      : 1;
    
    setCv({
      ...cv,
      languages: [...cv.languages, { ...language, displayOrder }]
    });
  };

  const updateLanguage = async (index, language) => {
    if (cv.id && cv.languages[index]?.id) {
      try {
        const response = await cvApi.updateLanguage(cv.id, cv.languages[index].id, language);
        if (response.success) {
          const newLanguages = [...cv.languages];
          newLanguages[index] = response.data;
          setCv({ ...cv, languages: newLanguages });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de la mise à jour de langue:', error);
      }
    }
    
    const newLanguages = [...cv.languages];
    newLanguages[index] = language;
    setCv({ ...cv, languages: newLanguages });
  };

  const removeLanguage = async (index) => {
    if (cv.id && cv.languages[index]?.id) {
      try {
        const response = await cvApi.deleteLanguage(cv.id, cv.languages[index].id);
        if (response.success) {
          const newLanguages = [...cv.languages];
          newLanguages.splice(index, 1);
          setCv({ ...cv, languages: newLanguages });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de la suppression de langue:', error);
      }
    }
    
    const newLanguages = [...cv.languages];
    newLanguages.splice(index, 1);
    setCv({ ...cv, languages: newLanguages });
  };

  // Gestion des publications
  const updatePublicationIds = (publicationIds) => {
    setCv({ ...cv, publicationIds });
  };

  // Affichage pendant le chargement
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-lg text-gray-600">Chargement de votre CV...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* En-tête avec actions et score de complétude */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div className="flex items-center">
          <button 
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center mr-4 px-3 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-1" />
            Retour
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Gestion du CV</h1>
            {validationResult && (
              <div className="flex items-center mt-2">
                <div className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                  <span className="text-sm font-medium text-gray-700 mr-2">
                    Complétude: {validationResult.completenessScore}%
                  </span>
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        validationResult.completenessScore >= 80 ? 'bg-green-500' :
                        validationResult.completenessScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${validationResult.completenessScore}%` }}
                    ></div>
                  </div>
                </div>
                {validationResult.isValid && (
                  <CheckCircle className="h-5 w-5 text-green-500 ml-2" />
                )}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <button 
            onClick={handleGetSuggestions}
            disabled={isGenerating}
            className="inline-flex items-center px-4 py-2 border border-purple-300 shadow-sm text-sm font-medium rounded-md text-purple-700 bg-purple-50 hover:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            Suggestions IA
          </button>
          <button 
            onClick={() => setShowPreview(true)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Eye className="h-5 w-5 mr-2" />
            Aperçu
          </button>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed flex-grow md:flex-grow-0"
          >
            {isSaving ? (
              <>
                <LoadingSpinner size="w-5 h-5" color="text-white" />
                <span className="ml-2">Sauvegarde...</span>
              </>
            ) : (
              <>
                <Save className="h-5 w-5 mr-2" />
                Sauvegarder
              </>
            )}
          </button>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className={`mb-6 p-4 rounded-md ${
          notification.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 
          notification.type === 'warning' ? 'bg-yellow-50 text-yellow-800 border border-yellow-200' : 
          'bg-red-50 text-red-800 border border-red-200'
        }`}>
          <div className="flex justify-between items-center">
            <p>{notification.message}</p>
            <button 
              onClick={() => setNotification(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Erreurs de validation */}
      {validationResult && validationResult.errors.length > 0 && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <h3 className="text-sm font-medium text-red-800 mb-2">Erreurs à corriger :</h3>
          <ul className="list-disc list-inside text-sm text-red-700">
            {validationResult.errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Avertissements de validation */}
      {validationResult && validationResult.warnings.length > 0 && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
          <h3 className="text-sm font-medium text-yellow-800 mb-2">Suggestions d'amélioration :</h3>
          <ul className="list-disc list-inside text-sm text-yellow-700">
            {validationResult.warnings.map((warning, index) => (
              <li key={index}>{warning}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Navigation par onglets */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex -mb-px overflow-x-auto">
          <button
            onClick={() => setActiveTab('info')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm mr-8 ${
              activeTab === 'info'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <User className="h-5 w-5 mr-2" />
              Informations
            </div>
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm mr-8 ${
              activeTab === 'education'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <BookOpen className="h-5 w-5 mr-2" />
              Formation
              {cv.educations.length > 0 && (
                <span className="ml-2 bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full text-xs">
                  {cv.educations.length}
                </span>
              )}
            </div>
          </button>
          <button
            onClick={() => setActiveTab('experience')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm mr-8 ${
              activeTab === 'experience'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <Briefcase className="h-5 w-5 mr-2" />
              Expérience
              {cv.experiences.length > 0 && (
                <span className="ml-2 bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full text-xs">
                  {cv.experiences.length}
                </span>
              )}
            </div>
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm mr-8 ${
              activeTab === 'skills'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <GraduationCap className="h-5 w-5 mr-2" />
              Compétences
              {cv.skills.length > 0 && (
                <span className="ml-2 bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full text-xs">
                  {cv.skills.length}
                </span>
              )}
            </div>
          </button>
          <button
            onClick={() => setActiveTab('languages')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm mr-8 ${
              activeTab === 'languages'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <Languages className="h-5 w-5 mr-2" />
              Langues
              {cv.languages.length > 0 && (
                <span className="ml-2 bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full text-xs">
                  {cv.languages.length}
                </span>
              )}
            </div>
          </button>
          {/* <button
            onClick={() => setActiveTab('publications')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'publications'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Publications
              {cv.publicationIds.length > 0 && (
                <span className="ml-2 bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full text-xs">
                  {cv.publicationIds.length}
                </span>
              )}
            </div>
          </button> */}
        </nav>
      </div>

      {/* Contenu des onglets */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        {/* Onglet Informations */}
        {activeTab === 'info' && (
          <InfoSection 
            data={cv}
            onChange={updatePersonalInfo}
            onGenerateSummary={handleGenerateSummary}
            onEnhanceContent={handleEnhanceContent}
            isGenerating={isGenerating}
            onNext={() => setActiveTab('education')}
          />
        )}

        {/* Onglet Formation */}
        {activeTab === 'education' && (
          <EducationSection 
            educations={cv.educations}
            onAdd={addEducation}
            onUpdate={updateEducation}
            onRemove={removeEducation}
            onEnhanceContent={handleEnhanceContent}
            onNext={() => setActiveTab('experience')}
            onPrevious={() => setActiveTab('info')}
          />
        )}

        {/* Onglet Expérience */}
        {activeTab === 'experience' && (
          <ExperienceSection 
            experiences={cv.experiences}
            onAdd={addExperience}
            onUpdate={updateExperience}
            onRemove={removeExperience}
            onEnhanceContent={handleEnhanceContent}
            onNext={() => setActiveTab('skills')}
            onPrevious={() => setActiveTab('education')}
          />


          
        )}

        {/* Onglet Compétences */}
        {activeTab === 'skills' && (
          <SkillsSection 
            skills={cv.skills}
            onAdd={addSkill}
            onUpdate={updateSkill}
            onRemove={removeSkill}
            onNext={() => setActiveTab('languages')}
            onPrevious={() => setActiveTab('experience')}
          />
        )}

        {/* Onglet Langues */}
        {activeTab === 'languages' && (
          <LanguagesSection 
            languages={cv.languages}
            onAdd={addLanguage}
            onUpdate={updateLanguage}
            onRemove={removeLanguage}
            onNext={() => setActiveTab('publications')}
            onPrevious={() => setActiveTab('skills')}
          />
        )}

        {/* Onglet Publications */}
        {activeTab === 'publications' && (
          <PublicationsSection 
            selectedPublicationIds={cv.publicationIds}
            onChange={updatePublicationIds}
            onPrevious={() => setActiveTab('languages')}
          />
        )}

       
      </div>

      {/* Panel des suggestions IA */}
      {showAiPanel && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                <Sparkles className="h-6 w-6 mr-2 text-purple-500" />
                Suggestions IA
              </h2>
              <button
                onClick={() => setShowAiPanel(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="overflow-y-auto flex-grow p-6">
              {aiSuggestions.length > 0 ? (
                <div className="space-y-4">
                  {aiSuggestions.map((suggestion, index) => (
                    <div key={index} className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <div className="flex items-start">
                        <Lightbulb className="h-5 w-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                        <p className="text-gray-800">{suggestion}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <Sparkles className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                  <p>Aucune suggestion disponible pour le moment.</p>
                </div>
              )}
            </div>
            <div className="flex justify-end p-6 border-t border-gray-200">
              <button
                onClick={() => setShowAiPanel(false)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'aperçu du CV */}
      {showPreview && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">Aperçu du CV</h2>
              <div className="flex items-center space-x-2">
                {validationResult && (
                  <div className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                    <span className="text-sm font-medium text-gray-700 mr-2">
                      {validationResult.completenessScore}%
                    </span>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          validationResult.completenessScore >= 80 ? 'bg-green-500' :
                          validationResult.completenessScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${validationResult.completenessScore}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                <button
                  onClick={() => setShowPreview(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto flex-grow p-6">
              <CvPreview cv={cv} />
            </div>
            <div className="flex justify-between items-center p-6 border-t border-gray-200">
              <button
                onClick={() => setShowPreview(false)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Fermer
              </button>
              <div className="flex gap-3">
                <button 
                  onClick={handleExportPDF}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <Download className="h-5 w-5 mr-2" />
                  Télécharger PDF
                </button>
                <button className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  <Share className="h-5 w-5 mr-2" />
                  Partager
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast pour les actions rapides */}
      {isGenerating && (
        <div className="fixed bottom-4 right-4 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-40">
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-500 mr-3"></div>
            <span className="text-gray-700">L'IA travaille sur votre demande...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileCv;