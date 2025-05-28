import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, Briefcase, Globe, 
  FileText, Link, Mail, Phone,
  MapPin, Clock, Building
} from 'lucide-react';
import axios from 'axios';

const CvPreview = ({ cv = {} }) => {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Valeurs par défaut pour éviter les erreurs
  const safeCV = {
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
    ...cv
  };
  
  // Récupérer les publications sélectionnées
  useEffect(() => {
    const fetchPublications = async () => {
      if (!safeCV.publicationIds || safeCV.publicationIds.length === 0) {
        setPublications([]);
        return;
      }
      
      try {
        setLoading(true);
        // Convertir les IDs en chaîne pour l'URL
        const ids = safeCV.publicationIds.join(',');
        const response = await axios.get(`/api/publications/batch?ids=${ids}`);
        setPublications(response.data || []);
      } catch (error) {
        console.error('Erreur lors du chargement des publications:', error);
        setPublications([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchPublications();
  }, [safeCV.publicationIds]);
  
  // Trier les collections par ordre d'affichage avec vérifications de sécurité
  const sortedEducations = [...(safeCV.educations || [])]
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  const sortedExperiences = [...(safeCV.experiences || [])]
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  const sortedSkills = [...(safeCV.skills || [])]
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  const sortedLanguages = [...(safeCV.languages || [])]
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  
  // Grouper les compétences par catégorie
  const skillsByCategory = sortedSkills.reduce((acc, skill) => {
    const category = skill.category || 'Autres';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {});

  // Icônes personnalisées
  const LinkedInIcon = () => (
    <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  );

  const ORCIDIcon = () => (
    <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm.5 4.5c.828 0 1.5.672 1.5 1.5s-.672 1.5-1.5 1.5-1.5-.672-1.5-1.5.672-1.5 1.5-1.5zm-2.5 4.5h5v10h-1.5v-9h-3.5v-1z"/>
    </svg>
  );

  // Spinner de chargement
  const LoadingSpinner = () => (
    <div className="animate-spin h-6 w-6 border-2 border-indigo-500 border-t-transparent rounded-full"></div>
  );
  
  return (
    <div className="max-w-4xl mx-auto bg-white print:shadow-none">
      {/* En-tête du CV */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{safeCV.title || 'Curriculum Vitae'}</h1>
        
        {/* Liens professionnels */}
        <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm text-gray-600">
          {safeCV.websiteUrl && (
            <a href={safeCV.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-indigo-600">
              <Globe className="h-4 w-4 mr-1" />
              <span>Site Web</span>
            </a>
          )}
          {safeCV.linkedinUrl && (
            <a href={safeCV.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-indigo-600">
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
          )}
          {safeCV.researchGateUrl && (
            <a href={safeCV.researchGateUrl} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-indigo-600">
              <Link className="h-4 w-4 mr-1" />
              <span>ResearchGate</span>
            </a>
          )}
          {safeCV.orcidId && (
            <a href={`https://orcid.org/${safeCV.orcidId}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-indigo-600">
              <ORCIDIcon />
              <span>ORCID</span>
            </a>
          )}
        </div>
      </div>

      {/* Résumé */}
      {safeCV.summary && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4">Résumé</h2>
          <p className="text-gray-700 whitespace-pre-line">{safeCV.summary}</p>
        </div>
      )}

      {/* Formation */}
      {sortedEducations.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4 flex items-center">
            <GraduationCap className="h-5 w-5 mr-2 text-indigo-500" />
            Formation
          </h2>
          <div className="space-y-6">
            {sortedEducations.map((education, index) => (
              <div key={index} className="pl-10 relative">
                {/* Point sur la timeline */}
                <div className="absolute left-0 top-0 bg-indigo-500 rounded-full h-6 w-6 flex items-center justify-center text-white">
                  <GraduationCap className="h-3 w-3" />
                </div>
                
                <h3 className="font-semibold text-lg text-gray-900">{education.degree}</h3>
                <p className="text-gray-700">{education.institution}</p>
                
                <div className="mt-1 flex flex-wrap text-sm text-gray-600 gap-x-4 gap-y-1">
                  {education.department && (
                    <span className="flex items-center">
                      <Building className="h-4 w-4 mr-1" />
                      {education.department}
                    </span>
                  )}
                  {education.location && (
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {education.location}
                    </span>
                  )}
                  <span className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {education.startDate} - {education.endDate || "Présent"}
                  </span>
                </div>
                
                {education.description && (
                  <p className="mt-2 text-gray-700">{education.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expérience */}
      {sortedExperiences.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4 flex items-center">
            <Briefcase className="h-5 w-5 mr-2 text-indigo-500" />
            Expérience Professionnelle
          </h2>
          <div className="space-y-6">
            {sortedExperiences.map((experience, index) => (
              <div key={index} className="pl-10 relative">
                {/* Point sur la timeline */}
                <div className="absolute left-0 top-0 bg-indigo-500 rounded-full h-6 w-6 flex items-center justify-center text-white">
                  <Briefcase className="h-3 w-3" />
                </div>
                
                <h3 className="font-semibold text-lg text-gray-900">{experience.position}</h3>
                <p className="text-gray-700">{experience.company}</p>
                
                <div className="mt-1 flex flex-wrap text-sm text-gray-600 gap-x-4 gap-y-1">
                  {experience.location && (
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {experience.location}
                    </span>
                  )}
                  <span className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {experience.startDate} - {experience.endDate || "Présent"}
                  </span>
                </div>
                
                {experience.description && (
                  <p className="mt-2 text-gray-700">{experience.description}</p>
                )}
                
                {experience.responsibilities && experience.responsibilities.length > 0 && (
                  <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
                    {experience.responsibilities.map((responsibility, idx) => (
                      <li key={idx}>{responsibility}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Compétences */}
      {sortedSkills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4 flex items-center">
            <GraduationCap className="h-5 w-5 mr-2 text-indigo-500" />
            Compétences
          </h2>
          <div className="space-y-4">
            {Object.entries(skillsByCategory).map(([category, skills]) => (
              <div key={category}>
                <h3 className="font-medium text-gray-800 mb-2">{category}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {skills.map((skill, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                      <span className="text-gray-800">{skill.name}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`h-2 w-5 mx-px rounded-sm ${
                              i < (skill.level || 0) ? 'bg-indigo-500' : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Langues */}
      {sortedLanguages.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4 flex items-center">
            <Globe className="h-5 w-5 mr-2 text-indigo-500" />
            Langues
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {sortedLanguages.map((language, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                <span className="text-gray-800">{language.name}</span>
                <span className="text-sm font-medium px-2.5 py-0.5 rounded bg-indigo-100 text-indigo-800">
                  {language.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Publications */}
      {loading ? (
        <div className="flex justify-center py-6">
          <LoadingSpinner />
        </div>
      ) : publications.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-indigo-500" />
            Publications
          </h2>
          <div className="space-y-4">
            {publications.map((publication, index) => (
              <div key={index} className="pl-10 relative">
                {/* Point sur la timeline */}
                <div className="absolute left-0 top-0 bg-indigo-500 rounded-full h-6 w-6 flex items-center justify-center text-white">
                  <FileText className="h-3 w-3" />
                </div>
                
                <h3 className="font-semibold text-gray-900">{publication.title}</h3>
                <p className="text-gray-700">{publication.authors}</p>
                
                <div className="mt-1 flex flex-wrap text-sm text-gray-600 gap-x-4 gap-y-1">
                  {publication.journal && (
                    <span className="italic">{publication.journal}</span>
                  )}
                  {publication.conference && (
                    <span>{publication.conference}</span>
                  )}
                  {publication.publicationDate && (
                    <span>
                      {new Date(publication.publicationDate).toLocaleDateString('fr-FR', { 
                        year: 'numeric', 
                        month: 'long' 
                      })}
                    </span>
                  )}
                </div>
                
                {publication.doi && (
                  <div className="mt-1">
                    <a 
                      href={`https://doi.org/${publication.doi}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-indigo-600 hover:text-indigo-800"
                    >
                      DOI: {publication.doi}
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CvPreview;