import React, { useEffect, useState } from 'react';
import { Book, Calendar, GraduationCap, FileText, Edit, Trash2, Share, Eye, Download, ArrowLeft, Clock, Users, EyeOff, Pencil, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import courseApi from '../../services/api/course.service';
const CourseDetailPage = () => {
  // Utilisation des hooks de React Router pour la navigation et l'accès aux paramètres
  const { id } = useParams();
  const navigate = useNavigate();
  
  // États pour gérer les données et les états UI
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [tab, setTab] = useState('overview');


  
  useEffect(() => {
    const fetchCourse = async () => {
      setLoading(true);
      const result = await courseApi.getCourseById(id);
console.log(result.data);
      if (result.success) {
        setCourse(result.data);
        setError(null);
      } else {
        // Gestion des erreurs selon le type d'erreur retourné (backend)
        if (result.error && result.error.status === 404) {
          setError({ type: 'not_found', message: 'Cours non trouvé' });
        } else if (result.error && result.error.status === 403) {
          setError({ type: 'forbidden', message: 'Vous n\'avez pas accès à ce cours' });
        } else {
          setError({ type: 'error', message: 'Une erreur est survenue lors du chargement du cours' });
        }
        setCourse(null);
      }
      setLoading(false);
    };

    if (id) {
      fetchCourse();
    }
  }, [id]);

  // Fonction pour modifier le statut de publication
  const handlePublishToggle = async () => {
    try {
      await axios.patch(`/api/courses/${course.id}/toggle-publish`);
      setCourse({ ...course, published: !course.published });
    } catch (err) {
      console.error("Erreur lors de la modification du statut de publication:", err);
      // Afficher un message d'erreur à l'utilisateur
    }
  };

  // Fonction pour générer un résumé IA (à implémenter côté backend)
  const handleGenerateAiSummary = async () => {
    try {
      setGenerating(true);
      const response = await courseApi.generateSummary(course.id);
      setCourse({ ...course, aiGeneratedDescription: response.data.summary });
    } catch (err) {
      console.error("Erreur lors de la génération du résumé:", err);
      // Afficher un message d'erreur à l'utilisateur
    } finally {
      setGenerating(false);
    }
  };

  // Fonction pour supprimer le cours
  const handleDelete = async () => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce cours? Cette action est irréversible.")) {
      try {
        await axios.delete(`/api/courses/${course.id}`);
        navigate('/dashboard'); // Redirection vers le tableau de bord après suppression
      } catch (err) {
        console.error("Erreur lors de la suppression du cours:", err);
        // Afficher un message d'erreur à l'utilisateur
      }
    }
  };

  // Affichage durant le chargement
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Chargement du cours...</p>
      </div>
    );
  }

  // Affichage en cas d'erreur
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6">
        <div className="text-red-500 text-6xl mb-4">
          {error.type === 'not_found' ? '404' : error.type === 'forbidden' ? '403' : 'Error'}
        </div>
        <h1 className="text-2xl font-bold mb-4">{error.message}</h1>
        <button 
          onClick={() => navigate('/dashboard')}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          Retour au tableau de bord
        </button>
      </div>
    );
  }

  // Affichage si aucun cours n'est trouvé
  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6">
        <div className="text-red-500 text-6xl mb-4">404</div>
        <h1 className="text-2xl font-bold mb-4">Cours non trouvé</h1>
        <button 
          onClick={() => navigate('/dashboard')}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          Retour au tableau de bord
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
      {/* En-tête avec bouton de retour et bandeau de statut */}
      <div className="relative">
        <div className="absolute top-0 left-0 p-4 z-10">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="flex items-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft size={20} className="mr-1" />
            <span>Retour</span>
          </button>
        </div>
        
        <div className={`h-16 ${course.published ? 'bg-green-600' : 'bg-yellow-600'} flex items-center justify-center`}>
          <span className="text-white font-medium">
            {course.published ? 'Cours Publié' : 'Cours Non Publié'}
          </span>
        </div>
      </div>

      {/* Informations principales du cours */}
      <div className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">{course.title}</h1>
            <div className="flex flex-wrap gap-3 mt-4">
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <GraduationCap size={18} className="mr-2" />
                <span>{course.level}</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <Calendar size={18} className="mr-2" />
                <span>{course.academicYear}</span>
              </div>
              {course.department && (
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <Book size={18} className="mr-2" />
                  <span>{course.department}</span>
                </div>
              )}
              {course.estimatedHours && (
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <Clock size={18} className="mr-2" />
                  <span>{course.estimatedHours} heures</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
            <button 
              onClick={handlePublishToggle} 
              className={`px-4 py-2 rounded-md flex items-center transition-colors ${
                course.published 
                  ? 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600' 
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {course.published ? (
                <>
                  <Eye size={18} className="mr-2" />
                  <span>Dépublier</span>
                </>
              ) : (
                <>
                  <Share size={18} className="mr-2" />
                  <span>Publier</span>
                </>
              )}
            </button>
            
            <button 
              onClick={() => navigate(`/courses/edit/${course.id}`)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md flex items-center hover:bg-blue-700 transition-colors"
            >
              <Edit size={18} className="mr-2" />
              <span>Modifier</span>
            </button>
            
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-100 text-red-600 rounded-md flex items-center hover:bg-red-200 transition-colors"
            >
              <Trash2 size={18} className="mr-2" />
              <span>Supprimer</span>
            </button>
          </div>
        </div>
      </div>
      {/* Navigation par onglets */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8 px-6">
          <button
            onClick={() => setTab('overview')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              tab === 'overview'
                ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Aperçu
          </button>
          <button
            onClick={() => setTab('resources')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              tab === 'resources'
                ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Ressources
          </button>
          <button
            onClick={() => setTab('ai')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              tab === 'ai'
                ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            IA
          </button>
          <button
            onClick={() => setTab('settings')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              tab === 'settings'
                ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Paramètres
          </button>
        </nav>
      </div>
      
      {/* Contenu des onglets */}
      <div className="p-6 md:p-8">
        {/* Onglet Aperçu */}
        {tab === 'overview' && (
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center text-gray-800 dark:text-white">
              <Book size={20} className="mr-2" />
              Description du cours
            </h2>
            <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                {course.description}
              </p>
            </div>

            {course.learningObjectives && course.learningObjectives.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">Objectifs d'apprentissage</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
                  {course.learningObjectives.map((objective, index) => (
                    <li key={index}>{objective}</li>
                  ))}
                </ul>
              </div>
            )}

            {course.keywords && course.keywords.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">Mots-clés</h3>
                <div className="flex flex-wrap gap-2">
                  {course.keywords.map((keyword, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm dark:bg-blue-900 dark:text-blue-200">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Onglet Ressources */}
        {tab === 'resources' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold flex items-center text-gray-800 dark:text-white">
                <FileText size={20} className="mr-2" />
                Ressources du cours
              </h2>
              
              <button 
                onClick={() => navigate(`/courses/${course.id}/add-resource`)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md flex items-center hover:bg-blue-700 transition-colors"
              >
                <span>+ Ajouter une ressource</span>
              </button>
            </div>

            {course.resources && course.resources.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.resources.map((resource) => (
                  <div key={resource.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">{resource.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{resource.type}</p>
                    </div>
                    <div className="flex space-x-2">
                      <a 
                        href={resource.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                      >
                        <Download size={20} />
                      </a>
                      <button 
                        onClick={() => {
                          // Fonction pour supprimer une ressource (à implémenter)
                          if (window.confirm(`Voulez-vous vraiment supprimer la ressource "${resource.name}" ?`)) {
                            // deleteResource(resource.id);
                          }
                        }}
                        className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <AlertCircle size={40} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Aucune ressource disponible pour ce cours</p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                  Ajoutez des documents, des liens ou des vidéos pour enrichir votre cours
                </p>
              </div>
            )}
          </div>
        )}
        
        {/* Onglet IA */}
        {tab === 'ai' && (
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center text-gray-800 dark:text-white">
              <span className="mr-2 text-xl">🤖</span>
              Assistant IA
            </h2>
            
            <div className="bg-blue-50 dark:bg-gray-700 p-6 rounded-lg mb-6">
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Utilisez notre service IA pour générer automatiquement des résumés et des descriptions pour votre cours. Notre technologie LLM analysera votre contenu et créera un résumé optimisé.
              </p>
              <button
                onClick={handleGenerateAiSummary}
                disabled={generating}
                className={`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed flex items-center`}
              >
                {generating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Génération en cours...
                  </>
                ) : (
                  <>
                    <span className="mr-2">🧠</span>
                    Générer un résumé IA
                  </>
                )}
              </button>
            </div>
            
            {course.aiGeneratedDescription ? (
              <div className="border border-blue-100 dark:border-blue-900 rounded-lg p-6 bg-white dark:bg-gray-800">
                <h3 className="font-medium text-lg mb-3 flex items-center text-gray-800 dark:text-white">
                  <span className="mr-2">✨</span>
                  Résumé généré par IA
                </h3>
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                  {course.aiGeneratedDescription}
                </p>
                <div className="mt-4 flex justify-end">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium mr-4">
                    Modifier
                  </button>
                  <button 
                    onClick={handleGenerateAiSummary} 
                    className="text-gray-500 hover:text-gray-700 text-sm"
                  >
                    Regénérer
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-gray-500 dark:text-gray-400">Aucun résumé IA n'a encore été généré</p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                  Cliquez sur le bouton "Générer un résumé IA" pour créer automatiquement un résumé de votre cours
                </p>
              </div>
            )}
          </div>
        )}
        
        {/* Onglet Paramètres */}
        {tab === 'settings' && (
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center text-gray-800 dark:text-white">
              Paramètres du cours
            </h2>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-800 dark:text-white">Visibilité du cours</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Contrôlez qui peut voir ce cours</p>
                </div>
                <select 
                  className="form-select border-gray-300 rounded-md shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50 dark:bg-gray-800 dark:border-gray-600"
                  defaultValue={course.published ? "public" : "private"}
                >
                  <option value="public">Public</option>
                  <option value="students">Étudiants seulement</option>
                  <option value="private">Privé</option>
                </select>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-800 dark:text-white">Notifications</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Recevoir des notifications sur ce cours</p>
                </div>
                <div className="relative inline-block w-12 h-6">
                  <input type="checkbox" id="toggle" className="sr-only" defaultChecked />
                  <span className="block w-12 h-6 bg-blue-600 rounded-full"></span>
                  <span className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 ease-in-out transform translate-x-6"></span>
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-800 dark:text-white">Supprimer ce cours</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Supprimer définitivement ce cours et toutes ses données</p>
                </div>
                <button
                  onClick={() => {
                    if (window.confirm("Attention: Cette action est irréversible. Voulez-vous vraiment supprimer ce cours et toutes ses données associées ?")) {
                      handleDelete();
                    }
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetailPage;