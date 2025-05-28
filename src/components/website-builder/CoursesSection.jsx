// src/components/website-builder/preview-sections/CoursesSection.jsx - Optimisé pour CourseDTO
import React, { useState, useEffect } from 'react';
import { 
  HiOutlineCalendar, 
  HiOutlineDownload,
  HiOutlineExternalLink,
  HiOutlineAcademicCap,
  HiOutlineDocumentText,
  HiOutlineBookOpen,
  HiOutlineLink,
  HiOutlineChartBar,
  HiOutlineStatusOnline,
  HiOutlineLightBulb,
  HiOutlineTag,
  HiOutlineClock
} from 'react-icons/hi';
import courseApi from '../../services/api/course.service';
import { useAuth } from '../../hooks/useAuth';
export default function CoursesSection({ section, colors, typography }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [expandedObjectives, setExpandedObjectives] = useState(false);
  const { user } = useAuth();
  
  // Vérification des props pour éviter les erreurs
  const content = section?.content || {};
  const sectionTitle = section?.title || 'Cours';
  
  /* useEffect(() => {
    // Fonction pour charger les cours de l'enseignant
    const fetchCourses = async () => {
      if (!user || !user.id) {
        setLoading(false);
        setError("Aucun utilisateur connecté");
        return;
      }
      
      try {
        setLoading(true);
        
        // Utiliser le service API existant pour récupérer tous les cours
        const result = await courseApi.getAllCourses();
        
        //if (result.success && Array.isArray(result.data)) {
          // Note: Ajustez ici si l'API a un champ spécifique pour identifier l'enseignant
          //const userCourses = result.data.filter(course => course.published);
          setCourses(userCourses);
        } else {
          setError(result.error || "Impossible de charger les cours");
          setCourses(getDummyCourses());
        }
      } catch (err) {
        console.error("Erreur lors du chargement des cours:", err);
        setError("Une erreur est survenue lors du chargement des cours");
        
        // Cours de démo en cas d'erreur (pour la prévisualisation)
        setCourses(getDummyCourses());
      } finally {
        setLoading(false);
      }
    };
    
    fetchCourses();
  }, [user]); */

  useEffect(() => {
  const fetchCourses = async () => {
    if (!user || !user.id) {
      setLoading(false);
      setError("Aucun utilisateur connecté");
      return;
    }
    
    try {
      setLoading(true);
      const result = await courseApi.getAllCourses(user.id);
      console.log(user.id);
      console.log(result);
      
      // Si data est un objet unique, on le transforme en tableau
      const userCourses = result.data
        ? (Array.isArray(result.data) ? result.data : [result.data])
        : [];
      
      setCourses(userCourses);
      console.log(userCourses);
    } catch (err) {
      console.error("Erreur lors du chargement des cours:", err);
      setError("Une erreur est survenue lors du chargement des cours");
      
      // En cas d'erreur, on charge des cours de démo
      setCourses(getDummyCourses());
    } finally {
      setLoading(false);
    }
  };
  
  fetchCourses();
}, [user]);

  
  // Cours fictifs pour la prévisualisation, adaptés au DTO
  const getDummyCourses = () => {
    return [
      {
        id: 1,
        title: "Introduction à l'Intelligence Artificielle",
        description: "Ce cours couvre les fondamentaux de l'IA et ses applications dans différents domaines académiques et industriels. Les étudiants apprendront les concepts de base des algorithmes d'apprentissage automatique et de l'intelligence artificielle.",
        level: "MASTER_1", // CourseLevel enum
        department: "Informatique",
        academicYear: "2024-2025",
        estimatedHours: 36,
        learningObjectives: [
          "Comprendre les fondamentaux des algorithmes d'IA",
          "Implémenter des modèles de base d'apprentissage automatique",
          "Évaluer les performances des systèmes d'IA",
          "Appliquer les techniques d'IA à des problèmes réels"
        ],
        keywords: ["Intelligence Artificielle", "Machine Learning", "Algorithmes", "Deep Learning"],
        published: true,
        resources: [
          {
            id: 101,
            name: "Syllabus du cours",
            url: "#",
            type: "SYLLABUS" // ResourceType enum
          },
          {
            id: 102,
            name: "Introduction aux réseaux de neurones",
            url: "#",
            type: "LECTURE"
          }
        ]
      },
      {
        id: 2,
        title: "Programmation Web Avancée",
        description: "Développement d'applications web modernes avec React, Node.js et les bases de données NoSQL. Les étudiants apprendront à concevoir et développer des applications web complètes et responsive.",
        level: "LICENCE_3",
        department: "Informatique",
        academicYear: "2024-2025",
        estimatedHours: 48,
        learningObjectives: [
          "Maîtriser les frameworks web modernes",
          "Développer des applications frontend dynamiques avec React",
          "Construire des APIs RESTful avec Node.js",
          "Intégrer des bases de données NoSQL dans des applications web"
        ],
        keywords: ["Web", "React", "Node.js", "NoSQL", "JavaScript"],
        published: true,
        resources: [
          {
            id: 201,
            name: "Syllabus du cours",
            url: "#",
            type: "SYLLABUS"
          },
          {
            id: 202,
            name: "Tutoriel React",
            url: "#",
            type: "TUTORIAL"
          }
        ]
      },
      {
        id: 3,
        title: "Bases de Données NoSQL",
        description: "Introduction aux bases de données non relationnelles et leurs cas d'usage dans les architectures modernes.",
        level: "MASTER_2",
        department: "Informatique",
        academicYear: "2024-2025",
        estimatedHours: 24,
        learningObjectives: [
          "Comprendre les différences entre bases SQL et NoSQL",
          "Maîtriser MongoDB pour les bases orientées documents",
          "Implémenter des modèles de données efficaces pour NoSQL",
          "Gérer la scalabilité et les performances"
        ],
        keywords: ["NoSQL", "MongoDB", "Redis", "Cassandra", "Big Data"],
        published: true,
        resources: [
          {
            id: 301,
            name: "Syllabus du cours",
            url: "#",
            type: "SYLLABUS"
          },
          {
            id: 302,
            name: "Exercices pratiques MongoDB",
            url: "#",
            type: "EXERCISE"
          }
        ]
      }
    ];
  };

  // Formater l'affichage du niveau du cours
  const formatLevel = (level) => {
    if (!level) return "N/A";
    
    // Convertir MASTER_1 en Master 1, LICENCE_3 en Licence 3, etc.
    const parts = level.split('_');
    if (parts.length === 2) {
      return `${parts[0].charAt(0)}${parts[0].slice(1).toLowerCase()} ${parts[1]}`;
    }
    return level;
  };
  
  // Obtenir l'icône pour le type de ressource
  const getResourceIcon = (type) => {
    switch (type) {
      case 'SYLLABUS':
        return <HiOutlineDocumentText className="w-4 h-4" />;
      case 'LECTURE':
        return <HiOutlineBookOpen className="w-4 h-4" />;
      case 'TUTORIAL':
        return <HiOutlineChartBar className="w-4 h-4" />;
      case 'EXERCISE':
        return <HiOutlineLightBulb className="w-4 h-4" />;
      case 'EXAM':
        return <HiOutlineStatusOnline className="w-4 h-4" />;
      default:
        return <HiOutlineLink className="w-4 h-4" />;
    }
  };
  
  // Filtrer et trier les cours en fonction des paramètres de la section
  const getFilteredCourses = () => {
    let filtered = [...courses];
    
    // Limiter le nombre de cours affichés
    if (content.maxItems && content.maxItems > 0) {
      filtered = filtered.slice(0, content.maxItems);
    }
    
    // Trier par année académique (le plus récent d'abord)
    filtered.sort((a, b) => {
      return (b.academicYear || '') > (a.academicYear || '') ? 1 : -1;
    });
    
    return filtered;
  };
  
  // Style de grille en fonction du mode d'affichage
  const getGridStyle = () => {
    switch (content.displayMode) {
      case 'grid':
        return "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";
      case 'list':
        return "space-y-6";
      case 'compact':
        return "grid grid-cols-1 md:grid-cols-3 gap-4";
      default:
        return "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";
    }
  };
  
  // Rendu d'une carte de cours
  const renderCourseCard = (course) => {
    const isCompact = content.displayMode === 'compact';
    const isSelected = selectedCourse?.id === course.id;
    
    return (
      <div 
        key={course.id} 
        className={`
          border rounded-lg overflow-hidden transition-all
          ${isSelected ? 'ring-2' : ''}
          ${isCompact ? 'text-sm' : ''}
          hover:shadow-md cursor-pointer
        `}
        style={{ 
          borderColor: colors?.secondary,
          boxShadow: isSelected ? `0 0 0 2px ${colors?.primary}` : ''
        }}
        onClick={() => setSelectedCourse(isSelected ? null : course)}
      >
        {/* En-tête du cours */}
        <div className="bg-gray-50 p-4 border-b" style={{ borderColor: colors?.secondary }}>
          <div className="flex justify-between items-start">
            <h3 className={`${isCompact ? 'text-base' : 'text-lg'} font-medium`} style={{ color: colors?.primary }}>
              {course.title}
            </h3>
            <span 
              className="ml-2 px-2 py-1 text-xs rounded-full whitespace-nowrap"
              style={{ 
                backgroundColor: colors?.primary + '20',
                color: colors?.primary 
              }}
            >
              {formatLevel(course.level)}
            </span>
          </div>
          
          <div className="flex items-center text-xs text-gray-500 mt-2">
            <HiOutlineCalendar className="w-4 h-4 mr-1" />
            <span>{course.academicYear || 'N/A'}</span>
            {!isCompact && (
              <>
                <span className="mx-2">•</span>
                <HiOutlineClock className="w-4 h-4 mr-1" />
                <span>{course.estimatedHours || 0}h</span>
              </>
            )}
            {!isCompact && course.department && (
              <>
                <span className="mx-2">•</span>
                <span>{course.department}</span>
              </>
            )}
          </div>
        </div>
        
        {/* Corps de la carte */}
        <div className="p-4">
          {/* Description (tronquée sauf si sélectionnée) */}
          {content.showDescription && course.description && (
            <p className={`
              text-sm text-gray-700 mb-3
              ${!isSelected && !isCompact ? 'line-clamp-2' : ''}
              ${isCompact && !isSelected ? 'line-clamp-1' : ''}
            `}>
              {course.description}
            </p>
          )}
          
          {/* Mots-clés */}
          {!isCompact && course.keywords && course.keywords.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {course.keywords.slice(0, isSelected ? course.keywords.length : 3).map((keyword, index) => (
                <span 
                  key={index}
                  className="inline-block px-2 py-1 bg-gray-100 rounded-full text-xs"
                  style={{ color: colors?.secondary }}
                >
                  {keyword}
                </span>
              ))}
              {!isSelected && course.keywords.length > 3 && (
                <span className="inline-block px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-500">
                  +{course.keywords.length - 3}
                </span>
              )}
            </div>
          )}
          
          {/* Objectifs d'apprentissage (visible uniquement si sélectionné) */}
          {isSelected && course.learningObjectives && course.learningObjectives.length > 0 && (
            <div className="mt-4 mb-3">
              <div 
                className="flex items-center justify-between mb-2 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  setExpandedObjectives(!expandedObjectives);
                }}
              >
                <h4 className="text-sm font-medium" style={{ color: colors?.secondary }}>
                  Objectifs d'apprentissage
                </h4>
                <span className="text-gray-500 text-xs">
                  {expandedObjectives ? 'Réduire' : 'Voir plus'}
                </span>
              </div>
              
              {expandedObjectives && (
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-1 pl-1">
                  {course.learningObjectives.map((objective, index) => (
                    <li key={index}>{objective}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
          
          {/* Ressources du cours */}
          {(isSelected || !isCompact) && course.resources && course.resources.length > 0 && (
            <div className="mt-3">
              <h4 className="text-xs font-medium mb-2" style={{ color: colors?.secondary }}>
                Ressources
              </h4>
              <div className="space-y-1">
                {course.resources.slice(0, isSelected ? course.resources.length : 2).map((resource) => (
                  <a 
                    key={resource.id}
                    href={resource.url} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-xs flex items-center hover:underline"
                    style={{ color: colors?.primary }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {getResourceIcon(resource.type)}
                    <span className="ml-1">{resource.name}</span>
                  </a>
                ))}
                
                {!isSelected && course.resources.length > 2 && (
                  <p className="text-xs text-gray-500">
                    +{course.resources.length - 2} autres ressources
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
        
        {/* Pied de carte avec appel à l'action */}
        {isSelected && (
          <div className="px-4 py-3 bg-gray-50 border-t" style={{ borderColor: colors?.secondary }}>
            <button 
              className="w-full py-1.5 rounded-md text-center text-sm transition-colors"
              style={{ 
                backgroundColor: colors?.secondary,
                color: 'white' 
              }}
              onClick={(e) => {
                e.stopPropagation();
                window.open('#', '_blank');
              }}
            >
              Voir le détail du cours
            </button>
          </div>
        )}
      </div>
    );
  };
  
  // Rendu pour l'état de chargement
  if (loading) {
    return (
      <div className="py-10 px-6 text-center">
        <div className="animate-spin h-8 w-8 mx-auto border-2 border-gray-300 rounded-full border-t-blue-600"></div>
        <p className="mt-2 text-gray-500">Chargement des cours...</p>
      </div>
    );
  }
  
  // Rendu principal
  return (
    <div className="py-10 px-6">
      <h2 className={`text-2xl ${typography?.headingWeight || 'font-bold'} mb-2 text-center`} style={{ color: colors?.primary }}>
        {sectionTitle}
      </h2>
      
      {/* Sous-titre descriptif */}
      <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
        Découvrez nos cours académiques et leurs ressources pédagogiques associées.
      </p>
      
      {/* Message d'erreur */}
      {error && (
        <div className="p-4 mb-4 bg-red-50 text-red-700 rounded-md">
          {error}
        </div>
      )}
      
      {/* Aucun cours disponible */}
      {courses.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-lg border border-gray-200">
          <HiOutlineBookOpen className="w-12 h-12 mx-auto text-gray-400 mb-3" />
          <p className="text-gray-500 mb-2">Aucun cours n'est actuellement disponible.</p>
          <p className="text-sm text-gray-400">Les cours seront affichés ici dès qu'ils seront publiés.</p>
        </div>
      ) : (
        /* Grille de cours */
        <div className={getGridStyle()}>
          {getFilteredCourses().map(course => renderCourseCard(course))}
        </div>
      )}
      
      {/* Bouton "Voir plus" si nécessaire */}
      {courses.length > (content.maxItems || 6) && (
        <div className="mt-8 text-center">
          <button 
            className="px-6 py-2 rounded-md transition-colors"
            style={{ 
              backgroundColor: colors?.primary,
              color: 'white' 
            }}
          >
            Voir tous les cours ({courses.length})
          </button>
        </div>
      )}
    </div>
  );
}