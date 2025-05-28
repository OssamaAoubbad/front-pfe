// src/components/site-builder/TemplateCard.jsx
import React from 'react';
import { 
  HiOutlineTemplate, 
  HiOutlineEye, 
  HiOutlineCheck, 
  HiOutlineStar, 
  HiOutlineHeart 
} from 'react-icons/hi';

const TemplateCard = ({ template, isSelected, onSelect, onPreview }) => {
  return (
    <div className={`relative border-2 rounded-xl p-4 transition-all cursor-pointer group hover:shadow-lg ${
      isSelected 
        ? 'border-blue-500 bg-blue-50 shadow-md' 
        : 'border-gray-200 hover:border-gray-300'
    }`}>
      {/* Badge sélectionné */}
      {isSelected && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
          <HiOutlineCheck className="w-4 h-4 text-white" />
        </div>
      )}

      <div className="flex items-start space-x-4">
        {/* Aperçu du template */}
        <div className="w-20 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform">
          {template.thumbnailUrl ? (
            <img 
              src={template.thumbnailUrl} 
              alt={template.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center">
              <HiOutlineTemplate className="w-6 h-6 text-gray-400 mx-auto" />
              <div className="text-xs text-gray-400 mt-1">Preview</div>
            </div>
          )}
          
          {/* Overlay avec actions */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPreview();
              }}
              className="opacity-0 group-hover:opacity-100 p-1 bg-white rounded-full shadow-lg transition-all"
            >
              <HiOutlineEye className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Informations */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-gray-900 truncate">{template.name}</h4>
            <div className="flex items-center space-x-1">
              {template.isPremium && (
                <HiOutlineStar className="w-4 h-4 text-yellow-500" />
              )}
              {template.isPopular && (
                <HiOutlineHeart className="w-4 h-4 text-red-500" />
              )}
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {template.description}
          </p>

          {/* Caractéristiques */}
          <div className="flex flex-wrap gap-1 mb-3">
            {template.features?.split(',').slice(0, 3).map((feature, index) => (
              <span key={index} className="px-2 py-1 bg-gray-100 text-xs text-gray-600 rounded">
                {feature.trim()}
              </span>
            )) || (
              <>
                <span className="px-2 py-1 bg-gray-100 text-xs text-gray-600 rounded">Responsive</span>
                <span className="px-2 py-1 bg-gray-100 text-xs text-gray-600 rounded">SEO</span>
                <span className="px-2 py-1 bg-gray-100 text-xs text-gray-600 rounded">Moderne</span>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <button
              onClick={onSelect}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
              }`}
            >
              {isSelected ? 'Sélectionné' : 'Choisir'}
            </button>
            
            <div className="text-xs text-gray-400">
              {template.category || 'Académique'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;