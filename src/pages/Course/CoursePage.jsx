

  

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import courseApi from '@/services/api/course.service';
import { PlusCircle, BookOpen, Filter, Search, GraduationCap, Calendar, ArrowRight, Loader2 } from 'lucide-react';

const CoursePage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [error, setError] = useState(null);
// Récupération de l'utilisateur depuis localStorage (une seule fois)
    const [currentUser] = useState(() => {
      try {
        return JSON.parse(localStorage.getItem('user'));
      } catch {
        return null;
      }
    });
  // Fetch courses on component mount
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await courseApi.getAllCourses();
        if (response.success && Array.isArray(response.data)) {
          setCourses(response.data);
        } else {
          setError("Format de données incorrect");
        }
      } catch (err) {
        setError("Impossible de charger vos cours");
        console.error("Échec de la récupération des cours", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // Filter courses based on search query and filters
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         (course.description && course.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLevel = selectedLevel ? course.level === selectedLevel : true;
    const matchesYear = selectedYear ? course.academicYear === selectedYear : true;
    
    return matchesSearch && matchesLevel && matchesYear;
  });

  // Extract unique levels and years for filters
  const levels = [...new Set(courses.map(course => course.level))];
  const years = [...new Set(courses.map(course => course.academicYear))];

  // Get course level badge color
  const getLevelColor = (level) => {
    switch(level) {
      case 'BEGINNER': return 'bg-emerald-100 text-emerald-800';
      case 'INTERMEDIATE': return 'bg-blue-100 text-blue-800';
      case 'ADVANCED': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Render loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <Loader2 className="h-12 w-12 text-blue-500 animate-spin mb-4" />
        <p className="text-lg text-gray-600">Chargement de vos cours...</p>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] p-6">
        <div className="bg-red-50 text-red-800 rounded-lg p-6 max-w-md text-center">
          <h2 className="text-xl font-semibold mb-2">Une erreur est survenue</h2>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-red-100 text-red-800 rounded-md hover:bg-red-200 transition-colors"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Mes Cours</h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            Gérez et organisez vos cours pour l'année académique
          </p>
        </div>
        <Link 
          to="/courses/new" 
          className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          Nouveau cours
        </Link>
      </div>

      {/* Search and filters */}
      <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm p-4 mb-8 border border-gray-200 dark:border-zinc-700">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Rechercher un cours..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-zinc-600 rounded-md bg-white dark:bg-zinc-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <GraduationCap className="h-5 w-5 text-gray-400" />
              </div>
              <select
                className="pl-10 pr-10 py-2 border border-gray-300 dark:border-zinc-600 rounded-md bg-white dark:bg-zinc-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
              >
                <option value="">Tous les niveaux</option>
                {levels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <select
                className="pl-10 pr-10 py-2 border border-gray-300 dark:border-zinc-600 rounded-md bg-white dark:bg-zinc-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
              >
                <option value="">Toutes les années</option>
                {years.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {courses.length === 0 ? (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 p-8 text-center">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Aucun cours trouvé</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Vous n'avez pas encore créé de cours. Commencez par en créer un nouveau.
          </p>
          <Link
            to="/courses/new"
            className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <PlusCircle className="w-5 h-5 mr-2" />
            Créer mon premier cours
          </Link>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 p-8 text-center">
          <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Aucun résultat trouvé</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Aucun cours ne correspond à votre recherche ou aux filtres sélectionnés.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedLevel('');
              setSelectedYear('');
            }}
            className="mt-4 inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-200 rounded-md hover:bg-gray-200 dark:hover:bg-zinc-600 transition-colors"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        /* Course grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div 
              key={course.id} 
              className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm overflow-hidden border border-gray-200 dark:border-zinc-700 flex flex-col hover:shadow-md transition-shadow"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getLevelColor(course.level)}`}>
                    {course.level}
                  </span>
                  {course.published && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Publié
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{course.title}</h2>
                <p className="text-gray-600 dark:text-gray-300 line-clamp-3 mb-4">
                  {course.description || course.aiGeneratedDescription || "Aucune description disponible."}
                </p>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{course.academicYear || "Non spécifié"}</span>
                </div>
              </div>
              <div className="px-6 py-4 bg-gray-50 dark:bg-zinc-750 border-t border-gray-200 dark:border-zinc-700">
                <Link
                  to={`/courses/${course.id}`}
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium flex items-center justify-between"
                >
                  Voir les détails
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CoursePage;