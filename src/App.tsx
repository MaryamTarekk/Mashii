import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ThemeProvider } from './context/ThemeContext';
import { HomePage } from './pages/HomePage';
import { PropertiesListPage } from './pages/PropertiesListPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { NeighborhoodsPage } from './pages/NeighborhoodsPage';
import { BlogListPage } from './pages/BlogListPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ContactPage } from './pages/ContactPage';
import { InfoPage } from './pages/InfoPages';
import { SitemapPage } from './pages/SitemapPage';
import { DeleteAccountPage, LoginPage, RegisterPage } from './pages/AuthPages';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <FavoritesProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/properties-list" element={<PropertiesListPage />} />
              <Route path="/properties/:slug" element={<PropertyDetailPage />} />
              <Route path="/neighborhoods" element={<NeighborhoodsPage />} />
              <Route path="/blog" element={<BlogListPage />} />
              <Route path="/en/blog" element={<BlogListPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/en/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/p/:slug" element={<InfoPage />} />
              <Route path="/sitemap" element={<SitemapPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/delete-account" element={<DeleteAccountPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </FavoritesProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
