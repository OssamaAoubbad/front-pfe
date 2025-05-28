// src/routes/index.js
import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import GuestOnlyRoute from '../components/auth/GuestOnlyRoute';

// Layouts
import AcademicLayout from '../components/layout/AcademicLayout';
import PublicLayout from '../components/layout/PublicLayout';

// Spinner pour le lazy loading
const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-screen bg-gray-50 dark:bg-gray-900">
    <div className="flex flex-col items-center space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      <p className="text-gray-600 dark:text-gray-400 text-sm">Chargement...</p>
    </div>
  </div>
);

// ==================== PAGES LAZY LOADING ====================

// Pages publiques
const HomePage = React.lazy(() => import('../pages/public/HomePage'));
const LoginPage = React.lazy(() => import('../pages/auth/LoginPage'));
const Signup = React.lazy(() => import('../pages/auth/Signup'));
const Confirm = React.lazy(() => import('../pages/auth/ConfirmAccount'));

const ForgotPasswordPage = React.lazy(() => import('../pages/auth/ForgotPasswordPage'));

// Pages protégées
const DashboardPage = React.lazy(() => import('../pages/dashboard'));
const PublicationsList = React.lazy(() => import('../pages/publications/PublicationsList'));
const PublicationDetail = React.lazy(() => import('../pages/publications/PublicationDetail'));
const PublicationEdit = React.lazy(() => import('../pages/publications/PublicationEdit'));
const PublicationCreate = React.lazy(() => import('../pages/publications/PublicationCreate'));
const ImportPublication = React.lazy(() => import('../pages/publications/PublicationImport'));

// Cours
const CoursePage = React.lazy(() => import('../pages/Course/CoursePage'));
const CreateCourse = React.lazy(() => import('../pages/Course/CreateCourse'));
const CourseDetailPage = React.lazy(() => import('../pages/Course/CourseDetailPage'));

// Profil et CV
const ProfileCv = React.lazy(() => import('../pages/Cv/ProfileCv'));
//const ProfilePage = React.lazy(() => import('../pages/profile/ProfilePage'));

// Site Builder
const SiteBuilderApp = React.lazy(() => import('../pages/site/SiteBuilders'));

// Pages d'erreur
const UnauthorizedPage = React.lazy(() => import('../pages/error/UnauthorizedPage'));
const NotFoundPage = React.lazy(() => import('../pages/error/NotFoundPage'));

// ==================== COMPOSANT PRINCIPAL DES ROUTES ====================

const AppRoutes = () => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        
        {/* ==================== ROUTES PUBLIQUES ==================== */}
        <Route element={<PublicLayout />}>
          {/* Page d'accueil */}
          <Route 
            path="/home" 
            element={
              <GuestOnlyRoute>
                <HomePage />
              </GuestOnlyRoute>
            } 
          />
          
          {/* Authentification */}
          <Route 
            path="/login" 
            element={
              <GuestOnlyRoute>
                <LoginPage />
              </GuestOnlyRoute>
            } 
          />
          
          <Route 
            path="/register" 
            element={
              <GuestOnlyRoute>
                <Signup />
              </GuestOnlyRoute>
            } 
          />

           <Route 
            path="/confirm" 
            element={
              <GuestOnlyRoute>
                <Confirm />
              </GuestOnlyRoute>
            } 
          />
          
          <Route 
            path="/forgot-password" 
            element={
              <GuestOnlyRoute>
                <ForgotPasswordPage />
              </GuestOnlyRoute>
            } 
          />

          {/* Pages légales/info (accessibles même connecté) */}
          <Route path="/about" element={<div>À propos</div>} />
          <Route path="/contact" element={<div>Contact</div>} />
          <Route path="/privacy" element={<div>Politique de confidentialité</div>} />
          <Route path="/terms" element={<div>Conditions d'utilisation</div>} />
          <Route path="/help" element={<div>Aide</div>} />
        </Route>

        {/* ==================== ROUTES PROTÉGÉES ==================== */}
        <Route 
          element={
            <ProtectedRoute>
              <AcademicLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard */}
          <Route path="/dashboard" element={<DashboardPage />} />
          
          {/* Publications */}
          <Route path="/publications" element={<PublicationsList />} />
          <Route path="/publications/new" element={<PublicationCreate />} />
          <Route path="/publications/import" element={<ImportPublication />} />
          <Route path="/publications/:id" element={<PublicationDetail />} />
          <Route path="/publications/edit/:id" element={<PublicationEdit />} />
          
          {/* Cours */}
          <Route path="/courses" element={<CoursePage />} />
          <Route path="/courses/new" element={<CreateCourse />} />
          <Route path="/courses/:id" element={<CourseDetailPage />} />
          
          {/* Profil et CV */}
{/*           <Route path="/profile" element={<ProfilePage />} />
 */}          <Route path="/cv" element={<ProfileCv />} />
          
          {/* Site Builder */}
          <Route path="/website" element={<SiteBuilderApp />} />
        </Route>

        {/* ==================== ROUTES ADMIN SEULEMENT ==================== */}
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <div>Zone Admin</div>
            </ProtectedRoute>
          } 
        />

        {/* ==================== PAGES D'ERREUR ==================== */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/404" element={<NotFoundPage />} />

        {/* ==================== REDIRECTIONS ==================== */}
        {/* Redirection racine */}
        <Route 
          path="/" 
          element={<Navigate to="/home" replace />} 
        />


        {/* 404 pour toutes les autres routes */}
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;