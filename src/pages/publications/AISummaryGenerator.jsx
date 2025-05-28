// src/components/publications/AISummaryGenerator.js
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import publicationApi from '@/services/api/publications.service';

const AISummaryGenerator = ({ publicationId, initialSummary, onSummaryUpdate }) => {
  const [summary, setSummary] = useState(initialSummary || '');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Générer un résumé avec l'IA
  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    setError(null);
    setSuccessMessage(null);
    
    try {
      const response = await publicationApi.generateSummary(publicationId);
      
      if (response.success) {
        setSummary(response.data.summary);
        setSuccessMessage('Résumé généré avec succès');
        
        // Notifier le composant parent
        if (onSummaryUpdate) {
          onSummaryUpdate(response.data.summary);
        }
      } else {
        setError(response.error || 'Erreur lors de la génération du résumé');
      }
    } catch (err) {
      setError('Erreur lors de la communication avec le serveur');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Activer le mode d'édition
  const handleEdit = () => {
    setIsEditing(true);
    setSuccessMessage(null);
  };

  // Annuler l'édition
  const handleCancel = () => {
    setIsEditing(false);
    setSummary(initialSummary || '');
  };

  // Sauvegarder le résumé modifié
  const handleSave = async () => {
    setIsSaving(true);
    setError(null);
    setSuccessMessage(null);
    
    try {
      const response = await publicationApi.saveSummary(publicationId, summary);
      
      if (response.success) {
        setIsEditing(false);
        setSuccessMessage('Résumé sauvegardé avec succès');
        
        // Notifier le composant parent
        if (onSummaryUpdate) {
          onSummaryUpdate(summary);
        }
      } else {
        setError(response.error || 'Erreur lors de la sauvegarde du résumé');
      }
    } catch (err) {
      setError('Erreur lors de la communication avec le serveur');
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="ai-summary-generator">
      <div className="summary-header">
        <h3>Résumé Généré par IA</h3>
        <div className="ai-badge">
          <i className="icon-ai"></i>
          IA
        </div>
      </div>
      
      {error && (
        <div className="alert alert-danger">
          <p>{error}</p>
        </div>
      )}
      
      {successMessage && (
        <div className="alert alert-success">
          <p>{successMessage}</p>
        </div>
      )}
      
      <div className="summary-content">
        {isEditing ? (
          <textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="summary-editor"
            rows={8}
            placeholder="Modifiez le résumé ici..."
          />
        ) : (
          <div className="summary-display">
            {summary ? (
              <p>{summary}</p>
            ) : (
              <p className="empty-summary">
                Aucun résumé généré. Cliquez sur "Générer un résumé" pour créer un résumé avec l'IA.
              </p>
            )}
          </div>
        )}
      </div>
      
      <div className="summary-actions">
        {!isEditing ? (
          <>
            <button
              onClick={handleGenerateSummary}
              className="btn btn-primary"
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <i className="icon-spinner spin"></i>
                  Génération en cours...
                </>
              ) : (
                <>
                  <i className="icon-wand"></i>
                  {summary ? 'Régénérer le résumé' : 'Générer un résumé'}
                </>
              )}
            </button>
            
            {summary && (
              <button
                onClick={handleEdit}
                className="btn btn-secondary"
              >
                <i className="icon-edit"></i>
                Modifier
              </button>
            )}
          </>
        ) : (
          <>
            <button
              onClick={handleSave}
              className="btn btn-success"
              disabled={isSaving}
            >
              {isSaving ? (
                <>
                  <i className="icon-spinner spin"></i>
                  Sauvegarde...
                </>
              ) : (
                <>
                  <i className="icon-save"></i>
                  Sauvegarder
                </>
              )}
            </button>
            
            <button
              onClick={handleCancel}
              className="btn btn-outline"
              disabled={isSaving}
            >
              Annuler
            </button>
          </>
        )}
      </div>
    </div>
  );
};

AISummaryGenerator.propTypes = {
  publicationId: PropTypes.number.isRequired,
  initialSummary: PropTypes.string,
  onSummaryUpdate: PropTypes.func
};

export default AISummaryGenerator;