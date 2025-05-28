// src/services/api/courseApi.js
import axiosInstance from './axios';

const courseApi = {
  // Récupérer tous les cours
  getAllCourses: async () => {
    try {
      const response = await axiosInstance.get('/courses');
      console.log(response);
      return { success: true, data: response.data };

    } catch (error) {
      console.error('Erreur lors de la récupération des cours:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Récupérer un cours par ID
  getCourseById: async (id) => {
    try {
      const response = await axiosInstance.get(`/courses/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error(`Erreur lors de la récupération du cours ${id}:`, error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Créer un nouveau cours
  createCourse: async (courseData) => {
    try {
      const response = await axiosInstance.post('/courses', courseData);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la création du cours:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Mettre à jour un cours
  updateCourse: async (id, courseData) => {
    try {
      const response = await axiosInstance.put(`/courses/${id}`, courseData);
      return { success: true, data: response.data };
    } catch (error) {
      console.error(`Erreur lors de la mise à jour du cours ${id}:`, error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Supprimer un cours
  deleteCourse: async (id) => {
    try {
      await axiosInstance.delete(`/courses/${id}`);
      return { success: true };
    } catch (error) {
      console.error(`Erreur lors de la suppression du cours ${id}:`, error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Générer un résumé IA pour un cours
  generateSummary: async (id) => {
    try {
      const response = await axiosInstance.post(`/courses/${id}/generate-summary`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error(`Erreur lors de la génération du résumé pour le cours ${id}:`, error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Publier un cours
  publishCourse: async (id) => {
    try {
      const response = await axiosInstance.post(`/courses/${id}/publish`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error(`Erreur lors de la publication du cours ${id}:`, error);
      return { success: false, error: error.response?.data || error.message };
    }
  }
};

export default courseApi;
