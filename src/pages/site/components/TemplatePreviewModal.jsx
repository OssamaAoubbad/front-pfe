// src/components/site-builder/TemplatePreviewModal.jsx
import React, { useState } from 'react';
import { HiOutlineDesktopComputer, HiOutlineDeviceMobile, HiOutlineCheck } from 'react-icons/hi';

const TemplatePreviewModal = ({ template, onClose, onSelect }) => {
  const [previewDevice, setPreviewDevice] = useState('desktop');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{template.name}</h3>
            <p className="text-gray-600">{template.description}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Sélecteur d'appareil */}
        <div className="flex items-center justify-center p-4 border-b bg-gray-50">
          <div className="flex bg-white rounded-lg p-1 shadow-sm">
            {[
              { id: 'desktop', icon: <HiOutlineDesktopComputer />, label: 'Desktop' },
              { id: 'mobile', icon: <HiOutlineDeviceMobile />, label: 'Mobile' }
            ].map(device => (
              <button
                key={device.id}
                onClick={() => setPreviewDevice(device.id)}
                className={`flex items-center px-4 py-2 rounded-md text-sm transition-colors ${
                  previewDevice === device.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {device.icon}
                <span className="ml-2">{device.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Aperçu */}
        <div className="p-6 bg-gray-100 flex-1 overflow-auto">
          <div className={`mx-auto bg-white shadow-lg rounded-lg overflow-hidden transition-all ${
            previewDevice === 'mobile' ? 'max-w-sm' : 'max-w-4xl'
          }`}>
            <TemplatePreviewContent template={template} device={previewDevice} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between p-6 border-t bg-gray-50">
          <div className="text-sm text-gray-600">
            Template {template.category || 'Académique'} • Responsive • SEO Optimisé
          </div>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Fermer
            </button>
            <button
              onClick={onSelect}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <HiOutlineCheck className="w-4 h-4 mr-2" />
              Choisir ce Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Contenu de prévisualisation du template
const TemplatePreviewContent = ({ template, device }) => {
  return (
    <div className="min-h-96">
      {/* Header simulé */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <h1 className="text-2xl font-bold mb-2">Dr. Jean Dupont</h1>
        <p className="opacity-90">Enseignant-Chercheur en Informatique</p>
      </div>

      {/* Contenu simulé */}
      <div className="p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-3 text-gray-800">À propos</h2>
          <p className="text-gray-600 leading-relaxed">
            Passionné par l'innovation technologique et l'excellence pédagogique, 
            je me consacre à la recherche en intelligence artificielle et à la formation 
            de la prochaine génération d'ingénieurs.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-3 text-gray-800">Publications Récentes</h2>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium text-gray-800">
                  Publication de recherche {i}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Journal of Computer Science • 2024
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-3 text-gray-800">Cours</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {['Algorithmes Avancés', 'Intelligence Artificielle'].map(course => (
              <div key={course} className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-medium text-gray-800">{course}</h3>
                <p className="text-sm text-gray-600 mt-1">Master 2 • Semestre 1</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatePreviewModal;