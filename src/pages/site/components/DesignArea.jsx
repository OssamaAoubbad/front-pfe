// src/components/site-builder/DesignArea.jsx
import React, { useState } from 'react';
import { HiOutlineDesktopComputer, HiOutlineDeviceMobile, HiOutlineRefresh, HiOutlineEye } from 'react-icons/hi';

const DesignArea = ({ siteSettings }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [previewDevice, setPreviewDevice] = useState('desktop');

  const sections = [
    { id: 'hero', name: 'Accueil', icon: '🏠' },
    { id: 'about', name: 'À propos', icon: '👤' },
    { id: 'publications', name: 'Publications', icon: '📄' },
    { id: 'courses', name: 'Cours', icon: '📚' },
    { id: 'research', name: 'Recherche', icon: '🔬' },
    { id: 'contact', name: 'Contact', icon: '📧' }
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h3 className="font-semibold text-gray-800">Prévisualisation du Design</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Section active :</span>
            <select 
              value={activeSection}
              onChange={(e) => setActiveSection(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm"
            >
              {sections.map(section => (
                <option key={section.id} value={section.id}>
                  {section.icon} {section.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Sélecteur d'appareil */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          {[
            { id: 'desktop', icon: <HiOutlineDesktopComputer />, label: 'Desktop' },
            { id: 'mobile', icon: <HiOutlineDeviceMobile />, label: 'Mobile' }
          ].map(device => (
            <button
              key={device.id}
              onClick={() => setPreviewDevice(device.id)}
              className={`flex items-center px-3 py-2 rounded-md text-sm transition-colors ${
                previewDevice === device.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {device.icon}
              <span className="ml-2 hidden sm:inline">{device.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Zone de prévisualisation */}
      <div className="flex-1 p-6 bg-gray-100 overflow-auto">
        <div className={`mx-auto bg-white shadow-xl rounded-lg overflow-hidden transition-all duration-300 ${
          previewDevice === 'mobile' ? 'max-w-sm' : 'max-w-6xl'
        }`}>
          <WebsitePreview 
            siteSettings={siteSettings} 
            activeSection={activeSection}
            device={previewDevice}
          />
        </div>
      </div>

      {/* Barre d'édition rapide */}
      <div className="bg-white border-t px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>Dernière modification: il y a 2 minutes</span>
            <span>•</span>
            <span>{sections.length} sections configurées</span>
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
              <HiOutlineRefresh className="w-4 h-4 inline mr-1" />
              Actualiser
            </button>
            <button className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200">
              <HiOutlineEye className="w-4 h-4 inline mr-1" />
              Plein écran
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignArea;