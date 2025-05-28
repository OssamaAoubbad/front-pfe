// src/components/common/Alert.js
import React from 'react';
import PropTypes from 'prop-types';
import './Alert.css'; // Vous pouvez créer ce fichier CSS pour les styles

const Alert = ({ type, message, onClose }) => {
  // Définir les classes CSS en fonction du type d'alerte
  const getAlertClass = () => {
    switch (type) {
      case 'success':
        return 'alert-success';
      case 'warning':
        return 'alert-warning';
      case 'error':
        return 'alert-error';
      case 'info':
      default:
        return 'alert-info';
    }
  };

  return (
    <div className={`alert ${getAlertClass()}`} role="alert">
      <div className="alert-content">
        <span className="alert-message">{message}</span>
      </div>
      {onClose && (
        <button 
          type="button" 
          className="alert-close" 
          onClick={onClose}
          aria-label="Fermer"
        >
          &times;
        </button>
      )}
    </div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf(['success', 'error', 'warning', 'info']),
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func
};

Alert.defaultProps = {
  type: 'info',
  onClose: null
};

export default Alert;