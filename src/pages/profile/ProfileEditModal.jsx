import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import {
  X, Save, User, Mail, Phone, MapPin, Building, Briefcase,
  FileText, Plus, Trash2, ExternalLink, AlertCircle, CheckCircle,
  Globe
} from 'lucide-react';
import profileApi from '../../services/api/profile.service';

const AcademicProfileEditModal = ({ isOpen, onClose, user, onUserUpdate }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    institution: '',
    department: '',
    position: '',
    phoneNumber: '',
    officeAddress: '',
    bio: ''
  });
  
  const [externalProfiles, setExternalProfiles] = useState([]);
  const [newExternalProfile, setNewExternalProfile] = useState({
    profileType: '',
    profileId: '',
    profileUrl: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showExternalForm, setShowExternalForm] = useState(false);
  const [supportedTypes, setSupportedTypes] = useState({});
  const [profileStats, setProfileStats] = useState(null);
  const [activeTab, setActiveTab] = useState('basic');

  useEffect(() => {
    if (user && isOpen) {
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        institution: user.institution || '',
        department: user.department || '',
        position: user.position || '',
        phoneNumber: user.phoneNumber || '',
        officeAddress: user.officeAddress || '',
        bio: user.bio || ''
      });
      
      loadExternalProfiles();
      loadSupportedTypes();
      loadProfileStats();
    }
  }, [user, isOpen]);

  // Empêcher le scroll du body quand le modal est ouvert
  useEffect(() => {
    if (isOpen) {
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
  }, [isOpen]);

  const loadExternalProfiles = async () => {
    try {
      const profiles = await profileApi.getExternalProfiles(user.id);
      setExternalProfiles(profiles || []);
    } catch (error) {
      console.error('Error loading external profiles:', error);
    }
  };

  const loadSupportedTypes = async () => {
    try {
      const types = await profileApi.getSupportedProfileTypes();
      setSupportedTypes(types || {});
    } catch (error) {
      console.error('Error loading supported types:', error);
    }
  };

  const loadProfileStats = async () => {
    try {
      const stats = await profileApi.getProfileStats(user.id);
      setProfileStats(profileApi.formatProfileStats(stats));
    } catch (error) {
      console.error('Error loading profile stats:', error);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = async () => {
    const validation = profileApi.validateProfileData(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    try {
      const updatedUser = await profileApi.updateUserProfile(user.id, formData);
      console.log(formData);
      onUserUpdate(updatedUser);
      onClose();
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Erreur lors de la mise à jour du profil');
    } finally {
      setLoading(false);
    }
  };

  const handleAddExternalProfile = async () => {
    const validation = profileApi.validateExternalProfile(newExternalProfile);
    console.log(validation);
    if (!validation.isValid) {
      setErrors(prev => ({
        ...prev,
        externalProfile: validation.errors
      }));
      return;
    }

    try {
      const addedProfile = await profileApi.addExternalProfile(user.id, newExternalProfile);
      setExternalProfiles(prev => [...prev, addedProfile]);
      setNewExternalProfile({ profileType: '', profileId: '', profileUrl: '' });
      setShowExternalForm(false);
      setErrors(prev => ({ ...prev, externalProfile: {} }));
      loadProfileStats();
    } catch (error) {
      console.error('Error adding external profile:', error);
      alert('Erreur lors de l\'ajout du profil externe');
    }
  };

  const handleRemoveExternalProfile = async (profileId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce profil externe ?')) {
      return;
    }

    try {
      await profileApi.removeExternalProfile(user.id, profileId);
      setExternalProfiles(prev => prev.filter(p => p.id !== profileId));
      loadProfileStats();
    } catch (error) {
      console.error('Error removing external profile:', error);
      alert('Erreur lors de la suppression du profil externe');
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="modal-overlay-root">
      {/* Overlay avec fond gris subtil */}
      <div 
        className="fixed inset-0 bg-gray-500 bg-opacity-50 backdrop-blur-sm transition-all duration-300"
        onClick={onClose}
        style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 999999,
          backgroundColor: 'rgba(107, 114, 128, 0.5)'
        }}
      />
      
      {/* Modal content */}
      <div 
        className="fixed inset-0 flex items-center justify-center p-4"
        style={{ zIndex: 1000000 }}
      >
        <div 
          className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-700 transform transition-all duration-300 scale-100"
          onClick={(e) => e.stopPropagation()}
        >
        
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <User className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Modifier le profil
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Progress Bar */}
          {profileStats && (
            <div className="px-6 py-3 bg-blue-50 dark:bg-blue-900/20 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Complétude du profil
                </span>
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {profileStats.completenessPercentage}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${profileStats.completenessPercentage}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="flex border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <button
              onClick={() => setActiveTab('basic')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'basic'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              Informations de base
            </button>
            <button
              onClick={() => setActiveTab('external')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'external'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              Profils académiques
            </button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-200px)]">
            <div className="p-6">
              
              {/* Tab: Informations de base */}
              {activeTab === 'basic' && (
                <div className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Nom complet */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        <User size={16} className="inline mr-2" />
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
                          errors.fullName ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Votre nom complet"
                      />
                      {errors.fullName && (
                        <p className="text-red-500 text-sm mt-1 flex items-center">
                          <AlertCircle size={14} className="mr-1" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        <Mail size={16} className="inline mr-2" />
                        Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
                          errors.email ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="votre.email@institution.edu"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1 flex items-center">
                          <AlertCircle size={14} className="mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Institution */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        <Building size={16} className="inline mr-2" />
                        Institution
                      </label>
                      <input
                        type="text"
                        value={formData.institution}
                        onChange={(e) => handleInputChange('institution', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Université Cadi Ayyad"
                      />
                    </div>

                    {/* Département */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        <Building size={16} className="inline mr-2" />
                        Département
                      </label>
                      <input
                        type="text"
                        value={formData.department}
                        onChange={(e) => handleInputChange('department', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Informatique"
                      />
                    </div>

                    {/* Position */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        <Briefcase size={16} className="inline mr-2" />
                        Position
                      </label>
                      <input
                        type="text"
                        value={formData.position}
                        onChange={(e) => handleInputChange('position', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Professeur Assistant"
                      />
                    </div>

                    {/* Téléphone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        <Phone size={16} className="inline mr-2" />
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
                          errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="+212 6 XX XX XX XX"
                      />
                      {errors.phoneNumber && (
                        <p className="text-red-500 text-sm mt-1 flex items-center">
                          <AlertCircle size={14} className="mr-1" />
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Bureau */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <MapPin size={16} className="inline mr-2" />
                      Adresse du bureau
                    </label>
                    <input
                      type="text"
                      value={formData.officeAddress}
                      onChange={(e) => handleInputChange('officeAddress', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      placeholder="Bureau A-123, Bâtiment Sciences"
                    />
                  </div>

                  {/* Biographie */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <FileText size={16} className="inline mr-2" />
                      Biographie
                    </label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      rows={4}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white resize-none ${
                        errors.bio ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Décrivez vos domaines de recherche, expérience et centres d'intérêt académiques..."
                      maxLength={5000}
                    />
                    <div className="flex justify-between items-center mt-1">
                      {errors.bio && (
                        <p className="text-red-500 text-sm flex items-center">
                          <AlertCircle size={14} className="mr-1" />
                          {errors.bio}
                        </p>
                      )}
                      <p className="text-sm text-gray-500 dark:text-gray-400 ml-auto">
                        {formData.bio.length}/5000
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Profils externes */}
              {activeTab === 'external' && (
                <div className="space-y-6">
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                        Profils académiques externes
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Liez vos profils sur les plateformes académiques
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowExternalForm(!showExternalForm)}
                      className="flex items-center text-sm bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Plus size={16} className="mr-1" />
                      Ajouter
                    </button>
                  </div>

                  {/* Liste des profils existants */}
                  <div className="space-y-3">
                    {externalProfiles.map(profile => (
                      <div key={profile.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                        <div className="flex items-center space-x-3">
                          <Globe size={16} className="text-gray-500" />
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {profile.profileType}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              ID: {profile.profileId}
                            </div>
                            {profile.profileUrl && (
                              <a
                                href={profile.profileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center"
                              >
                                <ExternalLink size={12} className="mr-1" />
                                Voir le profil
                              </a>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveExternalProfile(profile.id)}
                          className="text-red-500 hover:text-red-700 dark:hover:text-red-400 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Formulaire d'ajout */}
                  {showExternalForm && (
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                        Nouveau profil académique
                      </h4>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Plateforme
                          </label>
                          <select
                            value={newExternalProfile.profileType}
                            onChange={(e) => setNewExternalProfile(prev => ({ ...prev, profileType: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                          >
                            <option value="">Sélectionner une plateforme</option>
                            {Object.entries(supportedTypes).map(([type, description]) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Identifiant sur la plateforme
                          </label>
                          <input
                            type="text"
                            placeholder="ex: 0000-0000-0000-0000 pour ORCID"
                            value={newExternalProfile.profileId}
                            onChange={(e) => setNewExternalProfile(prev => ({ ...prev, profileId: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            URL du profil (optionnel)
                          </label>
                          <input
                            type="url"
                            placeholder="https://..."
                            value={newExternalProfile.profileUrl}
                            onChange={(e) => setNewExternalProfile(prev => ({ ...prev, profileUrl: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                          />
                        </div>
                      </div>
                      
                      {errors.externalProfile && (
                        <div className="mt-3 text-red-500 text-sm space-y-1">
                          {Object.values(errors.externalProfile).map((error, index) => (
                            <div key={index} className="flex items-center">
                              <AlertCircle size={14} className="mr-1" />
                              {error}
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex justify-end space-x-2 mt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setShowExternalForm(false);
                            setNewExternalProfile({ profileType: '', profileId: '', profileUrl: '' });
                            setErrors(prev => ({ ...prev, externalProfile: {} }));
                          }}
                          className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                        >
                          Annuler
                        </button>
                        <button
                          type="button"
                          onClick={handleAddExternalProfile}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Ajouter
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200 dark:border-gray-700 mt-8">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-t-2 border-b-2 border-white rounded-full animate-spin mr-2"></div>
                      Sauvegarde...
                    </>
                  ) : (
                    <>
                      <Save size={16} className="mr-2" />
                      Sauvegarder
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AcademicProfileEditModal;