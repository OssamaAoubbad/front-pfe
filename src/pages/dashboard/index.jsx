// src/components/DashboardContent.jsx - PARTIE 1
import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { secureStorage } from '../../utils/secureStorage';
import { useTranslation } from 'react-i18next';
import {
  BookOpen, FileText, Users, Award, Edit, RefreshCw,
  ChevronDown, ChevronUp, Search, Filter, Plus,
  ExternalLink, Download, Calendar, Clock
} from 'lucide-react';

// Import corrigé du service
import profileApi from '../../services/api/profile.service';

// Import du ProfileEditModal moderne
import ProfileEditModal from '../profile/ProfileEditModal';

const DashboardContent = () => {
  const { user, setUser, isLoading } = useAuth();
  const { t } = useTranslation();
  const [expandedSection, setExpandedSection] = useState('personal');
  const [searchTerm, setSearchTerm] = useState('');
  const [isStatsLoaded, setIsStatsLoaded] = useState(false);
  const fileInputRef = useRef(null);

  // États pour l'upload de photo
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [photoPreview, setPhotoPreview] = useState(null);

  // État pour le modal d'édition de profil
  const [isProfileEditModalOpen, setIsProfileEditModalOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsStatsLoaded(true), 100);
  }, []);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };



  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file || !user) return;

    // Validation avec profileApi
    const validation = profileApi.validateImageFile(file);
    if (!validation.isValid) {
      alert(validation.errors.file);
      return;
    }

    // Prévisualisation
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoPreview(reader.result);
    };
    reader.readAsDataURL(file);

    const token = secureStorage.getAccessToken();
    if (!token) {
      alert(t('session.expired') || 'Session expirée. Veuillez vous reconnecter.');
      setPhotoPreview(null);
      return;
    }

    setIsUploadingPhoto(true);

    try {
      // Utiliser profileApi qui est déjà configuré
      const imageUrl = await profileApi.uploadProfilePicture(user.id, file);

      setUser({ ...user, imageUrl });
      setPhotoPreview(null);
      alert(t('profile.photoUploaded') || 'Photo de profil mise à jour avec succès !');
    } catch (error) {
      console.error('Erreur upload photo:', error);
      setPhotoPreview(null);
      
      if (error.message.includes('Session expirée')) {
        alert(t('session.expired') || error.message);
        window.dispatchEvent(new CustomEvent('auth:logout', {
          detail: { reason: 'token_expired' }
        }));
      } else {
        alert(t('profile.errors.uploadFailed') || error.message);
      }
    } finally {
      setIsUploadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Fonction pour ouvrir le modal d'édition
  const handleEditProfile = () => {
    setIsProfileEditModalOpen(true);
  // Réduire le z-index du header
  const header = document.querySelector('header');
  if (header) header.style.zIndex = '40';
  };

  // Fonction pour gérer la mise à jour du profil
  const handleProfileUpdate = (updatedUser) => {
    setUser(updatedUser);
    setIsProfileEditModalOpen(false);
    // Optionnel : afficher un message de succès
    console.log('Profil mis à jour avec succès');
      // Restaurer le z-index du header
  const header = document.querySelector('header');
  if (header) header.style.zIndex = '50';
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-t-4 border-b-4 border-blue-500 rounded-full animate-spin"></div>
          <p className="mt-4 text-lg font-medium text-gray-700 dark:text-gray-300">{t('loading')}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="max-w-md p-8 bg-white rounded-xl shadow-lg dark:bg-gray-800">
          <div className="text-center">
            <Users className="mx-auto h-12 w-12 text-red-500" />
            <h2 className="mt-2 text-xl font-bold text-gray-900 dark:text-white">{t('session.expired')}</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">{t('session.notLoggedIn')}</p>
            <button
              onClick={() => window.location.href = '/login'}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              {t('login')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const committees = [
    { id: 1, name: t('committee.scientific', { name: 'ICAI 2024' }), role: t('committee.reviewer'), date: "10 Avr - 15 Juin 2024" },
    { id: 2, name: t('committee.journal', { name: 'Computer Science' }), role: t('committee.editor'), date: "Depuis Jan 2023" }
  ];

  return (
    <>
      <div className="px-4 py-6">
        {/* Header et Actions */}
        <div className="flex justify-between items-center mb-6">
          <button className="flex items-center space-x-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
            <RefreshCw size={16} />
            <span>{t('dashboard.refresh')}</span>
          </button>
          <div className="flex items-center space-x-3">
            <button className="hidden md:flex items-center space-x-1 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 shadow-sm rounded-lg px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
              <Calendar size={16} className="text-gray-500 dark:text-gray-400" />
              <span className="text-gray-700 dark:text-gray-300">{t('dashboard.thisWeek')}</span>
              <ChevronDown size={16} className="text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<FileText className="text-blue-500 dark:text-blue-400" />}
            title={t('stats.publications')}
            value={user.publications?.length || 0}
            trend={t('stats.trend.up', { count: 3, period: t('stats.period.month') })}
            trendUp={true}
            isLoaded={isStatsLoaded}
            delay={0}
          />
          <StatCard
            icon={<BookOpen className="text-emerald-500 dark:text-emerald-400" />}
            title={t('stats.courses')}
            value={user.courses?.length || 0}
            trend={t('stats.trend.unchanged')}
            trendUp={null}
            isLoaded={isStatsLoaded}
            delay={100}
          />
          <StatCard
            icon={<Users className="text-purple-500 dark:text-purple-400" />}
            title={t('stats.committees')}
            value={committees.length}
            trend={t('stats.trend.up', { count: 1, period: t('stats.period.quarter') })}
            trendUp={true}
            isLoaded={isStatsLoaded}
            delay={200}
          />
          <StatCard
            icon={<Award className="text-amber-500 dark:text-amber-400" />}
            title={t('stats.citations')}
            value={user.publications?.reduce((sum, pub) => sum + (pub.citations || 0), 0) || 0}
            trend={t('stats.trend.percentage', { percent: '12%', period: t('stats.period.semester') })}
            trendUp={true}
            isLoaded={isStatsLoaded}
            delay={300}
          />
        </div>

        {/* Sections */}
        <div className="space-y-6">

          {/* Section Profil */}
          <CollapsibleSection
            title={t('profile.information')}
            icon={<Users className="text-blue-600 dark:text-blue-400" />}
            isExpanded={expandedSection === 'personal'}
            onClick={() => toggleSection('personal')}
            actionButton={
              <button 
                onClick={handleEditProfile}
                className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-lg transition-colors"
              >
                <Edit size={16} className="mr-1" />
                {t('actions.edit')}
              </button>
            }
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="flex flex-col items-center">
                <div className="h-24 w-24 rounded-full bg-blue-500 text-white flex items-center justify-center overflow-hidden border-4 border-white dark:border-gray-700 shadow-md relative">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : user.imageUrl ? (
                    <img
                      src={`http://localhost:8080${user.imageUrl}`}
                      alt={user.fullName}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `<span class="text-3xl font-medium">${user.fullName?.charAt(0) || '?'}</span>`;
                      }}
                    />
                  ) : (
                    <span className="text-3xl font-medium">{user.fullName?.charAt(0) || '?'}</span>
                  )}
                  {isUploadingPhoto && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <div className="w-8 h-8 border-t-2 border-b-2 border-white rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  disabled={isUploadingPhoto}
                />
                <button
                  onClick={handleUploadClick}
                  disabled={isUploadingPhoto}
                  className="mt-3 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isUploadingPhoto ? t("profile.uploading") || "Téléchargement..." : t("profile.changePhoto")}
                </button>
              </div>

              {/* Informations du profil */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InfoField label={t('profile.fullName')} value={user.fullName || t('profile.notProvided')} />
                  <InfoField label={t('profile.email')} value={user.email || t('profile.notProvided')} />
                  <InfoField label={t('profile.department')} value={user.department || t('profile.notProvided')} />
                  <InfoField label={t('profile.phone')} value={user.phoneNumber || t('profile.notProvided')} />
                  <InfoField label={t('profile.office')} value={user.officeAddress || t('profile.notProvided')} />
                  <InfoField
                    label={t('profile.role')}
                    value={
  Array.isArray(user.roles)
    ? user.roles
        .map(role => {
          // Si role est un objet avec une propriété "name"
          const roleName = typeof role === 'string' ? role : role.name;
          return roleName.replace('ROLE_', '');
        })
        .join(', ')
    : user.roles || t('profile.notProvided')
}
                  />
                </div>
                {user.bio && (
                  <div className="mt-6">
                    <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">{t('profile.biography')}</h4>
                    <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300">
                      {user.bio}
                    </div>
                  </div>
                )}

                {/* Liens sociaux */}
                <div className="mt-6 flex flex-wrap gap-3">
                  {user.externalProfiles &&
                    Object.entries(user.externalProfiles).map(([name, url]) => (
                      <SocialLink
                        key={name}
                        name={name}
                        href={url}
                        color={
                          {
                            "Google Scholar": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
                            "ResearchGate": "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
                            "ORCID": "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
                            "LinkedIn": "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
                          }[name] || "bg-gray-100 text-gray-700 dark:bg-gray-800/40 dark:text-gray-300"
                        }
                      />
                    ))}
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* Section Publications */}
          <CollapsibleSection
            title={t('publications.recent')}
            icon={<FileText className="text-emerald-600 dark:text-emerald-400" />}
            isExpanded={expandedSection === 'publications'}
            onClick={() => toggleSection('publications')}
            actionButton={
              <button className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-lg transition-colors">
                <RefreshCw size={16} className="mr-1" />
                {t('actions.sync')}
              </button>
            }
          >
            <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center">
                <div className="relative">
                  <input
                    type="text"
                    placeholder={t('publications.search')}
                    className="pl-9 pr-4 py-2 w-full md:w-64 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Search className="absolute left-3 top-2.5 text-gray-400 dark:text-gray-500" size={16} />
                </div>
                <div className="ml-2">
                  <button className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <Filter size={18} />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 py-1.5 rounded-lg shadow-sm transition-colors">
                  <Download size={16} className="mr-1.5" />
                  {t('actions.export')}
                </button>
                <button className="flex items-center text-sm text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg shadow-sm transition-colors">
                  <Plus size={16} className="mr-1.5" />
                  {t('actions.add')}
                </button>
              </div>
            </div>
            <div className="space-y-4">
              {user.publications && user.publications.length > 0 ? (
                user.publications
                  .filter(pub =>
                    searchTerm === '' ||
                    pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    pub.journal?.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((pub) => (
                    <div key={pub.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center mb-1">
                            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 mr-2">
                              {pub.type || t('publications.type.article')}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                              <Calendar size={14} className="mr-1" />
                              {pub.year}
                            </span>
                          </div>
                          <h4 className="font-medium text-gray-900 dark:text-white">{pub.title}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {pub.journal}
                            {pub.doi && <>, DOI: {pub.doi}</>}
                          </p>
                        </div>
                        <div className="flex flex-row md:flex-col items-center md:items-end gap-3 md:gap-1">
                          <div className="flex items-center bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 px-2 py-1 rounded-lg">
                            <Award size={14} className="mr-1" />
                            <span className="text-sm font-medium">{pub.citations || 0} {t('publications.citations')}</span>
                          </div>
                          <div className="flex gap-1">
                            <button className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                              <Edit size={16} />
                            </button>
                            <button className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                              <ExternalLink size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  {t('publications.none')}
                </div>
              )}
            </div>
          </CollapsibleSection>

          {/* Section Cours */}
          <CollapsibleSection
            title={t('courses.taught')}
            icon={<BookOpen className="text-purple-600 dark:text-purple-400" />}
            isExpanded={expandedSection === 'courses'}
            onClick={() => toggleSection('courses')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {user.courses && user.courses.length > 0 ? (
                user.courses.map(course => (
                  <div key={course.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                        course.level?.includes('Master') ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300' :
                        course.level?.includes('Licence') ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' :
                        'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                      }`}>
                        {course.level || t('courses.level.default')}
                      </span>
                      <button className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300">
                        <Edit size={14} />
                      </button>
                    </div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{course.name}</h4>
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Users size={14} className="mr-1.5" />
                        <span>{course.students || 0} {t('courses.students')}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Calendar size={14} className="mr-1.5" />
                        <span>{course.semester}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-3 text-center py-8 text-gray-500 dark:text-gray-400">
                  {t('courses.none')}
                </div>
              )}
            </div>
          </CollapsibleSection>

          {/* Section Comités */}
          <CollapsibleSection
            title={t('committees.scientific')}
            icon={<Award className="text-amber-600 dark:text-amber-400" />}
            isExpanded={expandedSection === 'committees'}
            onClick={() => toggleSection('committees')}
          >
            <div className="space-y-4">
              {committees.map(committee => (
                <div key={committee.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center mb-1.5">
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 mr-2">
                          {committee.role}
                        </span>
                      </div>
                      <h4 className="font-medium text-gray-900 dark:text-white">{committee.name}</h4>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mt-1">
                        <Calendar size={14} className="mr-1.5" />
                        <span>{committee.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                        <ExternalLink size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          {/* Section Activités Récentes */}
          <CollapsibleSection
            title={t('activities.recent')}
            icon={<Clock className="text-indigo-600 dark:text-indigo-400" />}
            isExpanded={expandedSection === 'activities'}
            onClick={() => toggleSection('activities')}
          >
            <div className="relative">
              <div className="border-l-2 border-gray-200 dark:border-gray-700 ml-3 pt-2 pb-1">
                <Timeline
                  date={t('activities.today')}
                  title={t('activities.citationTitle', { count: 2 })}
                  description={t('activities.citationDesc', { title: 'Intelligence Artificielle dans l\'Éducation', count: 2 })}
                  icon={<Award className="text-amber-500" />}
                  iconBg="bg-amber-100 dark:bg-amber-900/30"
                />
                <Timeline
                  date={t('activities.yesterday')}
                  title={t('activities.syllabusTitle')}
                  description={t('activities.syllabusDesc', { course: 'Architecture des ordinateurs' })}
                  icon={<BookOpen className="text-purple-500" />}
                  iconBg="bg-purple-100 dark:bg-purple-900/30"
                />
                <Timeline
                  date={t('activities.daysAgo', { count: 3 })}
                  title={t('activities.committeeTitle')}
                  description={t('activities.committeeDesc', { name: 'Journal of Computer Science' })}
                  icon={<Users className="text-blue-500" />}
                  iconBg="bg-blue-100 dark:bg-blue-900/30"
                  isLast={true}
                />
              </div>
            </div>
          </CollapsibleSection>

        </div>
      </div>

      {/* ProfileEditModal */}
      <ProfileEditModal
        isOpen={isProfileEditModalOpen}
        onClose={() => setIsProfileEditModalOpen(false)}
        user={user}
        onUserUpdate={handleProfileUpdate}
      />
    </>
  );
};

// Composants utilitaires

const StatCard = ({ icon, title, value, trend, trendUp, isLoaded, delay }) => {
  const animationClass = isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0';
  return (
    <div
      className={`bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 ${animationClass}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-700/50">
          {icon}
        </div>
        {trend && (
          <div className={`text-xs font-medium px-2 py-1 rounded-full flex items-center
            ${trendUp === true ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' :
              trendUp === false ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400' :
              'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`
          }>
            {trendUp === true && <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
            </svg>}
            {trendUp === false && <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>}
            {trend}
          </div>
        )}
      </div>
      <div className="mt-3">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
      </div>
    </div>
  );
};

const CollapsibleSection = ({ title, icon, children, isExpanded, onClick, actionButton }) => (
  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
    <div
      className="flex justify-between items-center p-4 cursor-pointer bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
      onClick={onClick}
    >
      <div className="flex items-center">
        <span className="mr-3">{icon}</span>
        <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <div className="flex items-center">
        {actionButton && <div className="mr-3" onClick={(e) => e.stopPropagation()}>{actionButton}</div>}
        <div className={`p-1.5 rounded-md transition-colors ${isExpanded ? 'bg-gray-200 dark:bg-gray-700' : 'bg-transparent'}`}>
          {isExpanded ? <ChevronUp size={18} className="text-gray-600 dark:text-gray-300" /> : <ChevronDown size={18} className="text-gray-600 dark:text-gray-300" />}
        </div>
      </div>
    </div>
    <div
      className={`transition-all duration-300 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}
    >
      <div className="p-5 bg-white dark:bg-gray-800">
        {children}
      </div>
    </div>
  </div>
);

const InfoField = ({ label, value }) => (
  <div className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg border border-gray-100 dark:border-gray-700">
    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{label}</p>
    <p className="font-medium text-gray-800 dark:text-gray-200">{value}</p>
  </div>
);

const SocialLink = ({ name, color, href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`flex items-center space-x-1 text-sm ${color} px-3 py-1.5 rounded-lg transition-colors hover:opacity-90`}
  >
    <ExternalLink size={14} />
    <span>{name}</span>
  </a>
);

const Timeline = ({ date, title, description, icon, iconBg, isLast = false }) => (
  <div className="relative mb-6 last:mb-0">
    <div className="flex items-start mb-1">
      <div className={`absolute -left-3.5 mt-1.5 h-7 w-7 rounded-full ${iconBg} flex items-center justify-center border border-white dark:border-gray-800 z-10`}>
        {React.cloneElement(icon, { size: 14 })}
      </div>
      <div className="ml-6">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{date}</div>
        <h4 className="font-medium text-gray-900 dark:text-white">{title}</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{description}</p>
      </div>
    </div>
    {!isLast && <div className="h-8"></div>}
  </div>
);

export default DashboardContent;