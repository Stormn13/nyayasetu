import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import HomeLanding from './pages/home-landing';
import LegalDraftGenerator from './pages/legal-draft-generator';
import UserDashboard from './pages/user-dashboard';
import CasePredictionResults from './pages/case-prediction-results';
import LawyerDirectory from './pages/lawyer-directory';
import LegalIntakeChatbot from './pages/legal-intake-chatbot';
import DocumentAnalysis from './pages/document-analysis';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<HomeLanding />} />
        <Route path="/home-landing" element={<HomeLanding />} />
        <Route path="/legal-draft-generator" element={<LegalDraftGenerator />} />
  <Route path="/document-analysis" element={<DocumentAnalysis />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/case-prediction-results" element={<CasePredictionResults />} />
        <Route path="/lawyer-directory" element={<LawyerDirectory />} />
        <Route path="/legal-intake-chatbot" element={<LegalIntakeChatbot />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
